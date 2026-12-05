import Link from 'next/link'
import { Service } from '@/types'
import { BrandLogo } from '@/components/ui/BrandLogo'

// Самый быстрый способ вывода из списка методов оплаты казино
function fastestPayout(s: Service) {
  const sbp = s.paymentMethods.find(m => m.name.includes('СБП'))
  return (sbp ?? s.paymentMethods[0])?.time ?? '—'
}

function mainWager(s: Service) {
  return s.bonuses.find(b => b.type === 'deposit' || b.type === 'registration')?.wagering
}

export function RatingList({ items }: { items: Service[] }) {
  return (
    <div className="bg-surface border border-line rounded-lg overflow-hidden">
      {/* Заголовки колонок — только на десктопе */}
      <div className="hidden lg:grid grid-cols-[28px_minmax(220px,1.2fr)_52px_1fr_80px_150px] gap-4 px-4 py-2.5 border-b border-line text-xs text-subtle bg-paper">
        <span>#</span>
        <span>Казино</span>
        <span>Оценка</span>
        <span>Бонус</span>
        <span>Вывод</span>
        <span />
      </div>

      <ol>
        {items.map((s, i) => {
          const wager = mainWager(s)
          return (
            <li key={s.slug}
              className="grid grid-cols-[28px_1fr_auto] lg:grid-cols-[28px_minmax(220px,1.2fr)_52px_1fr_80px_150px] gap-x-4 gap-y-3 items-center px-4 py-4 border-b border-line last:border-b-0">
              <span className="text-lg font-700 text-subtle tabular-nums">{i + 1}</span>

              <div className="flex items-center gap-3 min-w-0">
                <BrandLogo website={s.website} name={s.name} logo={s.logo} logoUrl={s.logoUrl} accentColor={s.accentColor} size="sm" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <Link href={`/review/${s.slug}`} className="font-700 text-ink hover:text-accent">{s.name}</Link>
                    {s.badge && <span className="badge badge-featured">{s.badge}</span>}
                  </div>
                  <p className="text-xs text-subtle truncate">{s.license} · с {s.founded} г. · депозит от {s.minDeposit} ₽</p>
                </div>
              </div>

              <div className="text-right lg:text-left">
                <span className={`score ${s.rating < 4.3 ? 'score-mid' : ''}`}>{s.rating.toFixed(1)}</span>
              </div>

              <div className="col-span-3 lg:col-span-1 min-w-0">
                <p className="text-sm font-600 text-ink leading-snug">{s.mainBonus}</p>
                {wager && <p className="text-xs text-subtle">вейджер {wager}</p>}
              </div>

              <p className="hidden lg:block text-sm text-ink-2">{fastestPayout(s)}</p>

              <div className="col-span-3 lg:col-span-1 flex items-center gap-3">
                <a href={s.refUrl || s.website} target="_blank" rel="nofollow sponsored noopener noreferrer"
                  className="btn-neon flex-1 justify-center text-sm px-3 py-2">
                  Перейти
                </a>
                <Link href={`/review/${s.slug}`} className="text-sm text-accent hover:underline shrink-0">Обзор</Link>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
