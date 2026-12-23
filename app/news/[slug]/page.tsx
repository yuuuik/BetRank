import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { news, getNews, formatNewsDate } from '@/lib/news'
import { SITE_URL } from '@/lib/site'

interface Props { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return news.map(n => ({ slug: n.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getNews(params.slug)
  if (!item) return {}
  return {
    title: item.metaTitle ?? item.title,
    description: item.summary,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: 'article', locale: 'ru_RU', siteName: 'BetRank', url: './',
      title: item.title, description: item.summary,
      publishedTime: item.date,
      images: [{ url: '/og.jpg', width: 1200, height: 630 }],
    },
  }
}

export default function NewsItemPage({ params }: Props) {
  const item = getNews(params.slug)
  if (!item) notFound()
  const more = news.filter(n => n.slug !== item.slug).slice(0, 4)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Новости', path: '/news' }, { name: item.title, path: `/news/${item.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: item.title,
        description: item.summary,
        datePublished: item.date,
        dateModified: item.date,
        inLanguage: 'ru-RU',
        mainEntityOfPage: `${SITE_URL}/news/${item.slug}`,
        image: [`${SITE_URL}/og.jpg`],
        author: { '@type': 'Organization', name: 'BetRank', url: SITE_URL },
        publisher: { '@type': 'Organization', name: 'BetRank', logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
        citation: item.sources.map(s => s.url),
      }) }} />

      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <Link href="/news" className="hover:text-ink">Новости</Link>
      </nav>

      <article>
        <p className="text-xs text-subtle mb-2">
          {item.category} · <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
        </p>
        <h1 className="text-2xl md:text-[2rem] mb-4">{item.title}</h1>
        <p className="text-lg text-muted mb-6">{item.summary}</p>
        <div className="info-prose">
          {item.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <div className="mt-6 pt-4 border-t border-line text-sm">
          <p className="text-subtle mb-1">{item.sources.length > 1 ? 'Источники' : 'Источник'}:</p>
          <ul className="space-y-1">
            {item.sources.map(s => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className="text-accent hover:underline">{s.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {item.related && item.related.length > 0 && (
          <div className="mt-6 text-sm">
            <p className="text-subtle mb-1">По теме на BetRank:</p>
            <ul className="space-y-1">
              {item.related.map(r => (
                <li key={r.href}><Link href={r.href} className="text-accent hover:underline">{r.label}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <section className="mt-10">
        <h2 className="text-lg mb-3">Другие новости</h2>
        <ul className="bg-surface border border-line rounded-lg divide-y divide-line">
          {more.map(n => (
            <li key={n.slug}>
              <Link href={`/news/${n.slug}`} className="block px-4 py-3 hover:bg-paper group">
                <span className="block text-xs text-subtle">{formatNewsDate(n.date)}</span>
                <span className="block text-sm text-ink-2 group-hover:text-accent">{n.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
