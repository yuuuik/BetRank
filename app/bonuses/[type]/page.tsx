import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { bonusCategories } from '@/lib/categories'
import { bonusCategoryContent } from '@/lib/categoryContent'
import { wagerNumber } from '@/lib/reviewContent'
import { services } from '@/lib/data'
import { withYear } from '@/lib/site'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { ChevronRight, ExternalLink } from 'lucide-react'

interface Props { params: { type: string } }

export async function generateStaticParams() {
  return bonusCategories.map(c => ({ type: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = bonusCategories.find(c => c.slug === params.type)
  if (!cat) return {}
  return { title: withYear(cat.title), description: withYear(cat.metaDesc), alternates: { canonical: `/bonuses/${params.type}` } }
}

export default function BonusTypePage({ params }: Props) {
  const cat = bonusCategories.find(c => c.slug === params.type)
  if (!cat) notFound()

  const bonuses = [...services].sort((a, b) => b.rating - a.rating).flatMap(s =>
    s.bonuses
      // фриспины за регистрацию хранятся как бездепозитный бонус, но ищут их и на странице фриспинов
      .filter(b => b.type === cat.type || (cat.type === 'freespins' && b.type === 'registration' && /фриспин/i.test(b.amount)))
      .map(b => ({ ...b, service: s }))
  )

  const extra = bonusCategoryContent[cat.slug]
  const faqs = extra?.faqs ?? []
  const withWager = bonuses.map(b => ({ b, w: wagerNumber(b.wagering) })).filter((x): x is { b: typeof bonuses[number]; w: number } => x.w !== null)
  const best = [...withWager].sort((x, y) => x.w - y.w)[0]
  const avgW = withWager.length ? Math.round(withWager.reduce((a, x) => a + x.w, 0) / withWager.length) : null
  const summary = bonuses.length > 0 && best && avgW
    ? `Сейчас в рейтинге ${bonuses.length} таких предложений от ${new Set(bonuses.map(b => b.service.slug)).size} казино. Средний вейджер — x${avgW}. Самые мягкие условия отыгрыша у ${best.b.service.name}: ${best.b.amount}, вейджер ${best.b.wagering}, срок ${best.b.validDays} дн.`
    : ''

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }) }} />
      )}
      <BreadcrumbJsonLd items={[{ name: 'Бонусы', path: '/bonuses' }, { name: cat.h1, path: `/bonuses/${cat.slug}` }]} />
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6 flex-wrap">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <Link href="/bonuses" className="hover:text-ink">Бонусы</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">{cat.h1}</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl p-8 mb-10 border"
        style={{ background: `linear-gradient(135deg, ${cat.color}12, ${cat.color}04)`, borderColor: `${cat.color}25` }}>
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">{cat.h1}</h1>
        <p className="text-muted text-lg max-w-2xl">{cat.description}</p>
        <span className="inline-block mt-4 px-3 py-1 rounded-full text-sm font-500 border"
          style={{ background: `${cat.color}15`, borderColor: `${cat.color}30`, color: cat.color }}>
          {bonuses.length} предложений
        </span>
      </div>

      <div className="glass rounded-2xl border border-line p-6 mb-10">
        <p className="text-muted text-sm leading-relaxed">{cat.seoText}</p>
        {summary && <p className="text-ink-2 text-sm leading-relaxed mt-3">{summary}</p>}
      </div>

      <div className="space-y-3 mb-12">
        {bonuses.map((bonus, i) => (
          <div key={i} className="service-card p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-3 sm:w-44 shrink-0">
              <BrandLogo website={bonus.service.website} name={bonus.service.name}
                logo={bonus.service.logo} logoUrl={bonus.service.logoUrl} accentColor={bonus.service.accentColor} size="sm" />
              <div>
                <p className="text-ink font-600 text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                  {bonus.service.name}
                </p>
                <p className="text-xs text-muted"></p>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-ink font-600 text-sm mb-1">{bonus.title}</p>
              <p className="text-muted text-sm">{bonus.description}</p>
              <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted">
                <span>Вейджер: {bonus.wagering}</span>
                <span>Срок: {bonus.validDays} дн.</span>
              </div>
            </div>
            <div className="flex items-center gap-3 sm:flex-col sm:items-end shrink-0">
              <p className="font-800 text-lg" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: bonus.service.accentColor }}>
                {bonus.amount}
              </p>
              <a href={`/go/${bonus.service.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                className="btn-neon text-xs py-2 px-4">
                Получить <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Развёрнутый текст */}
      {extra?.sections.map(sec => (
        <section key={sec.h} className="mb-8 max-w-3xl">
          <h2 className="section-title text-2xl text-ink mb-3">{sec.h}</h2>
          <p className="text-muted leading-relaxed">{sec.text}</p>
        </section>
      ))}

      {faqs.length > 0 && (
        <div className="mb-12 max-w-3xl">
          <h2 className="section-title text-2xl text-ink mb-5">Частые вопросы</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="glass rounded-xl border border-line p-5">
                <h3 className="text-ink font-600 mb-2">{f.q}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {cat.type !== 'cashback' && (
        <p className="text-muted mb-10 max-w-3xl">
          Посчитать, сколько ставок потребует бонус, можно в <Link href="/guides/bonus-wagering-guide" className="text-accent hover:underline">калькуляторе вейджера</Link>.
          {cat.type === 'freespins' || cat.type === 'registration' ? <> Попробовать слот до регистрации — в <Link href="/games/demo" className="text-accent hover:underline">каталоге демо</Link>.</> : null}
        </p>
      )}

      {/* Другие типы бонусов */}
      <div className="mb-10">
        <h2 className="section-title text-xl text-ink mb-4">Другие виды бонусов</h2>
        <div className="flex flex-wrap gap-2">
          {bonusCategories.filter(c => c.slug !== params.type).map(c => (
            <Link key={c.slug} href={`/bonuses/${c.slug}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm border border-line text-muted hover:text-ink hover:border-line-strong transition-all">
              {c.h1}
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
