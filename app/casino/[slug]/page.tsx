import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { RATING_UPDATED_AT, formatRuDate, withYear } from '@/lib/site'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { casinoCategories } from '@/lib/categories'
import { casinoCategoryContent } from '@/lib/categoryContent'
import { services } from '@/lib/data'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { ChevronRight, HelpCircle } from 'lucide-react'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return casinoCategories.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = casinoCategories.find(c => c.slug === params.slug)
  if (!cat) return {}
  return { title: withYear(cat.title), description: withYear(cat.metaDesc), alternates: { canonical: `/casino/${params.slug}` } }
}

export default function CasinoCategoryPage({ params }: Props) {
  const cat = casinoCategories.find(c => c.slug === params.slug)
  if (!cat) notFound()

  const filtered = services.filter(cat.filter).sort((a, b) => b.rating - a.rating)
  const extra = casinoCategoryContent[cat.slug]
  const faqs = [...cat.faqs, ...(extra?.faqs ?? [])]

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Казино', path: '/casino' }, { name: cat.h1, path: `/casino/${cat.slug}` }]} />
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({
            '@type': 'Question', name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }) }} />
      )}

      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6 flex-wrap">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <Link href="/casino" className="hover:text-ink">Казино</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">{cat.h1}</span>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl p-8 mb-10 border"
        style={{ background: `linear-gradient(135deg, ${cat.color}12, ${cat.color}04)`, borderColor: `${cat.color}25` }}>
        <div className="relative">
          <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">{cat.h1}</h1>
          <p className="text-muted text-lg max-w-2xl">{cat.description}</p>
          <div className="flex items-center gap-3 mt-4">
            <span className="px-3 py-1 rounded-full text-sm font-500 border"
              style={{ background: `${cat.color}15`, borderColor: `${cat.color}30`, color: cat.color }}>
              {filtered.length} казино в рейтинге
            </span>
            <span className="text-muted text-sm">Обновлено {formatRuDate(RATING_UPDATED_AT)}</span>
          </div>
        </div>
      </div>

      {/* SEO текст */}
      <div className="glass rounded-2xl border border-line p-6 mb-10">
        <p className="text-muted text-sm leading-relaxed whitespace-pre-line">{cat.seoText}</p>
      </div>

      {/* Список */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
          {filtered.map((service, i) => (
            <ServiceCard key={service.slug} service={service} rank={i + 1} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted">
          <p>Казино по данному критерию не найдены</p>
          <Link href="/casino" className="text-accent hover:text-accent-dark text-sm mt-2 inline-block">
            Смотреть все казино →
          </Link>
        </div>
      )}

      {/* Развёрнутый текст */}
      {extra?.sections.map(sec => (
        <section key={sec.h} className="mb-8 max-w-3xl">
          <h2 className="section-title text-2xl text-ink mb-3">{sec.h}</h2>
          <p className="text-muted leading-relaxed">{sec.text}</p>
        </section>
      ))}

      {/* FAQ */}
      {faqs.length > 0 && (
        <div className="mb-12">
          <h2 className="section-title text-2xl text-ink mb-6 flex items-center gap-2">
            <HelpCircle size={22} className="text-accent" /> Частые вопросы
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="glass rounded-xl border border-line p-5">
                <p className="text-ink font-600 mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                  {faq.q}
                </p>
                <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Другие категории */}
      <div className="mb-10">
        <h2 className="section-title text-xl text-ink mb-4">Другие категории казино</h2>
        <div className="flex flex-wrap gap-2">
          {casinoCategories.filter(c => c.slug !== params.slug).map(c => (
            <Link key={c.slug} href={`/casino/${c.slug}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm border border-line text-muted hover:text-ink hover:border-line-strong transition-all">
              {c.h1}
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
