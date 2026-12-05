import Link from 'next/link'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { RATING_UPDATED_AT, formatRuDate } from '@/lib/site'

// Общий каркас для служебных страниц: о проекте, методика, политика и т.п.
export function InfoPage({ title, path, lead, children }: {
  title: string
  path: string
  lead?: string
  children: React.ReactNode
}) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: title, path }]} />
      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">{title}</span>
      </nav>
      <h1 className="text-2xl md:text-[2rem] mb-3">{title}</h1>
      {lead && <p className="text-muted mb-2 max-w-2xl">{lead}</p>}
      <p className="text-xs text-subtle mb-8">Обновлено {formatRuDate(RATING_UPDATED_AT)}</p>
      <div className="info-prose">{children}</div>
    </div>
  )
}
