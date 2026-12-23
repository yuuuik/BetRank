import { services } from '@/lib/data'

// Страницы сравнения генерируются только для топовых пар (иначе — сотни тонких дублей).
// Ссылки на сравнения строим только через этот helper, чтобы не было 404.
const TOP = services.slice(0, 8).map(s => s.slug)

export const comparePairs: string[] = (() => {
  const out: string[] = []
  for (let i = 0; i < TOP.length; i++)
    for (let j = i + 1; j < TOP.length; j++) out.push(`${TOP[i]}-vs-${TOP[j]}`)
  return out
})()

const PAIRS = new Set(comparePairs)

/** Все сравнения с участием казино */
export const compareWith = (slug: string): string[] =>
  comparePairs.filter(p => p.split('-vs-').includes(slug))

/** Путь к странице сравнения, если она существует (порядок слагов не важен), иначе null */
export function comparePath(a: string, b: string): string | null {
  if (PAIRS.has(`${a}-vs-${b}`)) return `/compare/${a}-vs-${b}`
  if (PAIRS.has(`${b}-vs-${a}`)) return `/compare/${b}-vs-${a}`
  return null
}
