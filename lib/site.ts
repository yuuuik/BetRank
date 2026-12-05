// Общие настройки сайта. Домен и дату обновления меняем здесь, а не по всему коду.
export const SITE_URL = 'https://betrank.vercel.app'
export const SITE_NAME = 'BetRank'

// Дата последней ручной проверки рейтинга (YYYY-MM-DD). Обновляйте при пересмотре данных.
export const RATING_UPDATED_AT = '2026-12-06'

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
