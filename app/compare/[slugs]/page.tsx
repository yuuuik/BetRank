import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBySlug, PAYMENTS_CHECKED_AT } from '@/lib/data'
import { comparePairs, compareWith } from '@/lib/compare'
import { buildCompareContent } from '@/lib/compareContent'
import { YEAR, formatRuDate } from '@/lib/site'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { ChevronRight, Check, X, Star, ExternalLink } from 'lucide-react'

interface Props { params: { slugs: string } }

// Генерируем страницы сравнения для топовых пар
export async function generateStaticParams() {
  return comparePairs.map(slugs => ({ slugs }))
}

// Только заранее сгенерированные пары — иначе любые случайные slug-комбинации
// рендерились бы и индексировались как тонкие дубли
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [slugA, slugB] = params.slugs.split('-vs-')
  const a = getBySlug(slugA), b = getBySlug(slugB)
  if (!a || !b) return {}
  return {
    title: `${a.name} или ${b.name}: что лучше в ${YEAR}`,
    description: `Сравнение ${a.name} и ${b.name}: бонус, вейджер, минимальный депозит, лимиты и скорость вывода. В чём сильнее каждое казино и какое выбрать.`,
    alternates: { canonical: `/compare/${params.slugs}` },
  }
}

export default function ComparePage({ params }: Props) {
  const parts = params.slugs.split('-vs-')
  if (parts.length !== 2) notFound()
  const [slugA, slugB] = parts
  const a = getBySlug(slugA), b = getBySlug(slugB)
  if (!a || !b) notFound()

  const rows: { label: string; aVal: string | boolean; bVal: string | boolean; type: 'text' | 'bool' | 'rating' }[] = [
    { label: 'Рейтинг BetRank', aVal: String(a.rating), bVal: String(b.rating), type: 'rating' },
    { label: 'Основной бонус', aVal: a.mainBonus, bVal: b.mainBonus, type: 'text' },
    { label: 'Мин. депозит', aVal: `${a.minDeposit} ₽`, bVal: `${b.minDeposit} ₽`, type: 'text' },
    { label: 'Лицензия', aVal: a.license, bVal: b.license, type: 'text' },
    { label: 'Год основания', aVal: String(a.founded), bVal: String(b.founded), type: 'text' },
    { label: 'Мобильное приложение', aVal: a.hasMobileApp, bVal: b.hasMobileApp, type: 'bool' },
    { label: 'Быстрый вывод', aVal: a.hasFastWithdrawal, bVal: b.hasFastWithdrawal, type: 'bool' },
    { label: 'Фриспины', aVal: a.hasFreeSpins, bVal: b.hasFreeSpins, type: 'bool' },
    { label: 'Кэшбек', aVal: a.hasCashback, bVal: b.hasCashback, type: 'bool' },
    { label: 'Бездепозитный бонус', aVal: a.hasRegistrationBonus, bVal: b.hasRegistrationBonus, type: 'bool' },
  ]

  const content = buildCompareContent(a, b)
  const others = Array.from(new Set([...compareWith(slugA), ...compareWith(slugB)])).filter(p => p !== params.slugs)
  const winner = a.rating > b.rating ? a : b.rating > a.rating ? b : null

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Сравнение', path: '/compare' }, { name: `${a.name} vs ${b.name}`, path: `/compare/${params.slugs}` }]} />
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6 flex-wrap">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <Link href="/ratings" className="hover:text-ink">Рейтинг</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">{a.name} vs {b.name}</span>
      </div>

      <h1 className="section-title text-3xl md:text-4xl text-ink mb-2 text-center">
        {a.name} <span className="text-muted">или</span> {b.name}: что лучше
      </h1>
      <p className="text-muted text-center mb-10">Бонусы, вейджер, касса и лимиты вывода бок о бок</p>

      {/* Шапка сравнения */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="glass rounded-2xl border border-line p-5 text-center col-start-1">
          <div className="flex justify-center"><BrandLogo website={a.website} name={a.name} logo={a.logo} logoUrl={a.logoUrl} accentColor={a.accentColor} size="lg" /></div>
          <p className="text-ink font-700 text-lg mt-3" style={{ fontFamily: 'var(--font-display)' }}>{a.name}</p>
          {a.badge && <span className="badge badge-featured text-xs mt-1 inline-block">{a.badge}</span>}
          <div className="flex justify-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(a.rating) ? 'text-amber-700 fill-amber-400' : 'text-subtle'} />
            ))}
          </div>
          <p className="text-amber-700 font-700 mt-1">{a.rating}</p>
          <a href={`/go/${a.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
            className="btn-neon text-xs py-2 px-4 mt-3 w-full justify-center">
            Играть <ExternalLink size={11} />
          </a>
        </div>

        <div className="flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl font-800 text-subtle" style={{ fontFamily: 'var(--font-display)' }}>VS</p>
            {winner && (
              <p className="text-xs text-accent mt-2">
                Победитель: <span className="text-ink font-600">{winner.name}</span>
              </p>
            )}
          </div>
        </div>

        <div className="glass rounded-2xl border border-line p-5 text-center">
          <div className="flex justify-center"><BrandLogo website={b.website} name={b.name} logo={b.logo} logoUrl={b.logoUrl} accentColor={b.accentColor} size="lg" /></div>
          <p className="text-ink font-700 text-lg mt-3" style={{ fontFamily: 'var(--font-display)' }}>{b.name}</p>
          {b.badge && <span className="badge badge-featured text-xs mt-1 inline-block">{b.badge}</span>}
          <div className="flex justify-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(b.rating) ? 'text-amber-700 fill-amber-400' : 'text-subtle'} />
            ))}
          </div>
          <p className="text-amber-700 font-700 mt-1">{b.rating}</p>
          <a href={`/go/${b.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
            className="btn-neon text-xs py-2 px-4 mt-3 w-full justify-center">
            Играть <ExternalLink size={11} />
          </a>
        </div>
      </div>

      {/* Таблица сравнения */}
      <div className="glass rounded-2xl border border-line overflow-hidden mb-10">
        {rows.map((row, i) => (
          <div key={i} className={`grid grid-cols-3 border-b border-line last:border-0 ${i % 2 === 0 ? 'bg-paper-2' : ''}`}>
            <div className="px-2 sm:px-5 py-3.5 flex items-center">
              {row.type === 'bool' ? (
                <div className={`flex items-center justify-center ${row.aVal ? 'text-emerald-700' : 'text-red-700'}`}>
                  {row.aVal ? <Check size={16} /> : <X size={16} />}
                </div>
              ) : row.type === 'rating' ? (
                <span className="text-amber-700 font-700 text-base sm:text-lg" style={{ fontFamily: 'var(--font-display)' }}>{row.aVal}</span>
              ) : (
                <span className="text-ink-2 text-xs sm:text-sm">
                  {row.aVal as string}
                </span>
              )}
            </div>
            <div className="px-1 sm:px-5 py-3.5 flex items-center justify-center border-x border-line">
              <span className="text-muted text-[10px] sm:text-xs text-center">{row.label}</span>
            </div>
            <div className="px-2 sm:px-5 py-3.5 flex items-center justify-end">
              {row.type === 'bool' ? (
                <div className={`flex items-center justify-center ${row.bVal ? 'text-emerald-700' : 'text-red-700'}`}>
                  {row.bVal ? <Check size={16} /> : <X size={16} />}
                </div>
              ) : row.type === 'rating' ? (
                <span className="text-amber-700 font-700 text-base sm:text-lg" style={{ fontFamily: 'var(--font-display)' }}>{row.bVal}</span>
              ) : (
                <span className="text-ink-2 text-xs sm:text-sm text-right">{row.bVal as string}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Разбор */}
      <div className="space-y-6 mb-10">
        <section className="service-card p-6">
          <h2 className="section-title text-xl text-ink mb-4">Коротко</h2>
          {content.summary.map((p, i) => <p key={i} className="text-muted leading-relaxed mb-4 last:mb-0">{p}</p>)}
          <div className="grid sm:grid-cols-2 gap-6 mt-5">
            {[{ s: a, list: content.chooseA }, { s: b, list: content.chooseB }].map(({ s, list }) => (
              <div key={s.slug}>
                <h3 className="text-ink font-600 mb-2">В чём сильнее {s.name}</h3>
                <ul className="space-y-2 text-sm text-ink-2">
                  {(list.length ? list : ['по условиям бонуса и кассы отдельных преимуществ нет']).map(item => (
                    <li key={item} className="flex items-start gap-2"><Check size={14} className="text-green-700 mt-0.5 shrink-0" /> {item}</li>
                  ))}
                </ul>
                <Link href={`/review/${s.slug}`} className="inline-block mt-3 text-sm text-accent hover:underline">Обзор {s.name}</Link>
              </div>
            ))}
          </div>
        </section>

        <section className="service-card p-6">
          <h2 className="section-title text-xl text-ink mb-4">Бонусы и вейджер</h2>
          {content.bonus.map((p, i) => <p key={i} className="text-muted leading-relaxed mb-4 last:mb-0">{p}</p>)}
        </section>

        <section className="service-card p-6">
          <h2 className="section-title text-xl text-ink mb-4">Пополнение и вывод</h2>
          {content.cashierText.map((p, i) => <p key={i} className="text-muted leading-relaxed mb-4">{p}</p>)}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-muted">
                  <th className="pb-3 pr-4 font-500">Метод</th>
                  <th className="pb-3 pr-4 font-500">{a.name}</th>
                  <th className="pb-3 font-500">{b.name}</th>
                </tr>
              </thead>
              <tbody>
                {content.cashier.map(r => (
                  <tr key={r.method} className="border-b border-line last:border-0">
                    <td className="py-3 pr-4 text-ink">{r.method}</td>
                    <td className="py-3 pr-4 text-ink-2">{r.a}</td>
                    <td className="py-3 text-ink-2">{r.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-subtle mt-3">По данным обзоров и отзывов игроков на {formatRuDate(PAYMENTS_CHECKED_AT)}. Перед депозитом проверьте условия в кассе.</p>
        </section>

        <section className="service-card p-6">
          <h2 className="section-title text-xl text-ink mb-5">Частые вопросы</h2>
          <div className="space-y-4">
            {content.faq.map(f => (
              <div key={f.question} className="border-b border-line pb-4 last:border-0 last:pb-0">
                <h3 className="text-ink font-600 text-sm mb-2">{f.question}</h3>
                <p className="text-muted text-sm leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faq.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      }) }} />

      {/* Вывод */}
      {winner && (
        <div className="glass rounded-2xl border p-6 mb-10 text-center"
          style={{ borderColor: `${winner.accentColor}30`, background: `${winner.accentColor}08` }}>
          <p className="text-muted text-sm mb-2">Наш выбор</p>
          <p className="text-ink font-700 text-xl mb-1" style={{ fontFamily: 'var(--font-display)' }}>
            {winner.name}
          </p>
          <p className="text-muted text-sm max-w-md mx-auto">{winner.tagline}</p>
          <Link href={`/review/${winner.slug}`} target="_blank" className="btn-neon text-sm mt-4 inline-flex">
            Читать полный обзор
          </Link>
        </div>
      )}

      {/* Другие сравнения */}
      <div>
        <h2 className="section-title text-xl text-ink mb-4">Другие сравнения</h2>
        <div className="flex flex-wrap gap-2">
          {others.map(pair => (
            <Link key={pair} href={`/compare/${pair}`}
              className="px-3 py-2 rounded-xl text-sm border border-line text-muted hover:text-ink hover:border-line-strong transition-all">
              {pair.split('-vs-').map(x => getBySlug(x)!.name).join(' или ')}
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
