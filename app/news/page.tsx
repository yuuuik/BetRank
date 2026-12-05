import { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { news, formatNewsDate } from '@/lib/news'

export const metadata: Metadata = {
  title: 'Новости онлайн-казино и слотов',
  description: 'Новости индустрии онлайн-казино: новые слоты провайдеров, законы и платежи в России, судебные споры. Каждая заметка — со ссылкой на источник.',
  alternates: { canonical: '/news' },
}

export default function NewsPage() {
  const [featured, ...rest] = news

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Новости', path: '/news' }]} />
      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">Новости</span>
      </nav>

      <h1 className="text-2xl md:text-[2rem] mb-2">Новости</h1>
      <p className="text-muted mb-8 max-w-2xl">
        Новые слоты, изменения в законах и платежах, события у провайдеров. Пишем коротко и всегда указываем источник.
      </p>

      {featured && (
        <Link href={`/news/${featured.slug}`} className="block bg-surface border border-line rounded-lg p-5 md:p-6 mb-6 hover:border-line-strong group">
          <p className="text-xs text-subtle mb-2">{featured.category} · {formatNewsDate(featured.date)}</p>
          <h2 className="text-xl md:text-2xl mb-2 group-hover:text-accent">{featured.title}</h2>
          <p className="text-muted">{featured.summary}</p>
        </Link>
      )}

      <ul className="bg-surface border border-line rounded-lg divide-y divide-line">
        {rest.map(item => (
          <li key={item.slug}>
            <Link href={`/news/${item.slug}`} className="block px-5 py-4 hover:bg-paper group">
              <p className="text-xs text-subtle mb-1">{item.category} · {formatNewsDate(item.date)}</p>
              <h2 className="text-base md:text-lg mb-1 group-hover:text-accent">{item.title}</h2>
              <p className="text-sm text-muted">{item.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
