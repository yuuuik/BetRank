// Общие настройки сайта. Домен и дату обновления меняем здесь, а не по всему коду.
export const SITE_URL = 'https://www.betrank.win'
export const SITE_NAME = 'BetRank'

// Дата последней ручной проверки рейтинга (YYYY-MM-DD). Обновляйте при пересмотре данных.
export const RATING_UPDATED_AT = '2026-12-06'

// Год в заголовках и описаниях. Берётся из даты проверки рейтинга: обновили её в январе — год сменился на всём сайте.
export const YEAR = RATING_UPDATED_AT.slice(0, 4)

/** Подставляет текущий год в SEO-тексты из данных (там он записан как 2026) */
export const withYear = (text: string) => text.replace(/\b2026\b/g, YEAR)

// Когда в последний раз менялись тексты по типам страниц — для lastmod в sitemap.
export const CONTENT_UPDATED_AT = {
  reviews: '2026-12-24',
  compare: '2026-12-24',
  guides: '2026-12-24',
  faq: '2026-12-24',
  categories: '2026-12-24',
  games: '2026-12-24',
  providers: '2026-12-24',
  payments: '2026-12-24',
}

export function formatRuDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '')
}

export function formatRuMonthYear(iso: string) {
  const months = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь']
  const d = new Date(iso + 'T12:00:00Z')
  return `${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`
}

// Почта для связи (страница /contacts). Пустая строка — блок с почтой не показывается.
export const CONTACT_EMAIL = ''
