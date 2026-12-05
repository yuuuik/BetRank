import { MetadataRoute } from 'next'
import { services } from '@/lib/data'
import { casinoCategories, bonusCategories, paymentMethods } from '@/lib/categories'
import { games } from '@/lib/games'
import { providers } from '@/lib/providers'
import { promoCodes } from '@/lib/promos'
import { guides } from '@/app/guides/[slug]/page'
import { SITE_URL, RATING_UPDATED_AT } from '@/lib/site'
import { comparePairs } from '@/lib/compare'
import { news } from '@/lib/news'

type Freq = MetadataRoute.Sitemap[number]['changeFrequency']

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL
  // Реальная дата пересмотра контента, а не «сейчас» при каждой сборке:
  // поисковики перестают доверять lastmod, который меняется всегда.
  const updated = new Date(RATING_UPDATED_AT + 'T00:00:00Z')
  const url = (path: string, changeFrequency: Freq, priority: number) =>
    ({ url: `${base}${path}`, lastModified: updated, changeFrequency, priority })

  return [
    url('', 'daily', 1),
    url('/casino', 'daily', 0.9),
    url('/bonuses', 'daily', 0.9),
    url('/ratings', 'weekly', 0.8),
    url('/promo', 'weekly', 0.8),
    url('/payment', 'weekly', 0.75),
    url('/games', 'weekly', 0.7),
    url('/providers', 'weekly', 0.6),
    url('/reviews', 'weekly', 0.7),
    url('/guides', 'weekly', 0.6),
    { url: `${base}/news`, lastModified: new Date(news[0].date + 'T00:00:00Z'), changeFrequency: 'weekly' as const, priority: 0.6 },
    ...news.map(n => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.date + 'T00:00:00Z'), changeFrequency: 'monthly' as const, priority: 0.5 })),
    url('/faq', 'monthly', 0.5),
    url('/compare', 'monthly', 0.5),
    url('/sitemap', 'monthly', 0.3),
    url('/about', 'monthly', 0.5),
    url('/methodology', 'monthly', 0.6),
    url('/contacts', 'yearly', 0.3),
    url('/disclosure', 'yearly', 0.3),
    url('/responsible-gaming', 'yearly', 0.4),
    url('/privacy', 'yearly', 0.2),
    ...services.map(s => url(`/review/${s.slug}`, 'weekly', 0.8)),
    ...promoCodes.map(p => url(`/promo/${p.serviceSlug}`, 'weekly', 0.75)),
    ...casinoCategories.map(c => url(`/casino/${c.slug}`, 'weekly', 0.75)),
    ...bonusCategories.map(c => url(`/bonuses/${c.slug}`, 'weekly', 0.7)),
    ...paymentMethods.map(m => url(`/payment/${m.slug}`, 'monthly', 0.7)),
    ...guides.map(g => url(`/guides/${g.slug}`, 'monthly', 0.6)),
    ...games.map(g => url(`/games/${g.slug}`, 'monthly', 0.6)),
    ...providers.map(p => url(`/providers/${p.slug}`, 'monthly', 0.5)),
    ...comparePairs.map(p => url(`/compare/${p}`, 'monthly', 0.4)),
  ]
}
