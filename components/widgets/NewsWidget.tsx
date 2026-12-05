import Link from 'next/link'
import { news, formatNewsDate } from '@/lib/news'

export function NewsWidget() {
  const recent = news.slice(0, 3)
  return (
    <div className="bg-surface border border-line rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-line flex items-center justify-between">
        <h3 className="text-base">Новости</h3>
        <Link href="/news" className="text-accent text-xs hover:underline">все</Link>
      </div>
      <ul className="divide-y divide-line">
        {recent.map(item => (
          <li key={item.slug}>
            <Link href={`/news/${item.slug}`} className="block px-4 py-3 hover:bg-paper group">
              <span className="block text-xs text-subtle mb-0.5">{item.category} · {formatNewsDate(item.date)}</span>
              <span className="block text-sm text-ink-2 group-hover:text-accent leading-snug">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
