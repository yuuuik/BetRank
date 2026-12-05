import { SITE_URL } from '@/lib/site'

// Разметка хлебных крошек (schema.org BreadcrumbList) для Google и Яндекса.
// Первый пункт «Главная» добавляется автоматически.
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: 'Главная', path: '/' }, ...items]
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: SITE_URL + (it.path === '/' ? '' : it.path),
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
