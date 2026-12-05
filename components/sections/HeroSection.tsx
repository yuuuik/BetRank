import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { RATING_UPDATED_AT, formatRuDate } from '@/lib/site'

export function HeroSection() {
  const top = [...services].sort((a, b) => b.rating - a.rating).slice(0, 5)
  const year = RATING_UPDATED_AT.slice(0, 4)

  return (
    <section className="border-b border-line bg-surface">
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-14 [&>*]:min-w-0">
        <div>
          <p className="kicker mb-4">Рейтинг · {services.length} проверенных казино</p>
          <h1 className="text-[2rem] md:text-[2.6rem] lg:text-[2.9rem] leading-[1.1] text-ink mb-5">
            Рейтинг онлайн-казино {year}: где честно платят и какие бонусы реально отыграть
          </h1>
          <p className="text-lg text-muted leading-relaxed max-w-xl mb-6">
            Сравниваем казино по одним и тем же критериям: скорость выплат, реальный вейджер бонусов,
            способы оплаты (СБП, МИР, крипта), лицензия и работа поддержки.
          </p>
          <p className="text-sm text-subtle mb-8">
            Редакция BetRank · Обновлено {formatRuDate(RATING_UPDATED_AT)} ·{' '}
            <Link href="/faq" className="underline underline-offset-2 hover:text-ink">Как мы оцениваем</Link>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/ratings" className="btn-neon">
              Полный рейтинг <ArrowRight size={16} />
            </Link>
            <Link href="/bonuses" className="btn-ghost">
              Бонусы месяца
            </Link>
          </div>
        </div>

        <aside aria-label="Топ-5 казино" className="border border-line rounded-md">
          <div className="flex items-baseline justify-between px-5 py-3 border-b border-line">
            <h2 className="text-lg">Топ-5 этого месяца</h2>
            <span className="text-xs text-subtle">оценка из 5</span>
          </div>
          <ol>
            {top.map((s, i) => (
              <li key={s.slug} className="flex items-center gap-4 px-5 py-3 border-b border-line last:border-b-0">
                <span className="w-5 text-right font-display text-xl text-subtle tabular-nums">{i + 1}</span>
                <BrandLogo website={s.website} name={s.name} logo={s.logo} logoUrl={s.logoUrl} accentColor={s.accentColor} size="sm" />
                <div className="flex-1 min-w-0">
                  <Link href={`/review/${s.slug}`} className="font-600 text-ink hover:text-accent">{s.name}</Link>
                  <p className="text-xs text-muted truncate">{s.mainBonus}</p>
                </div>
                <span className="font-display text-lg text-ink tabular-nums">{s.rating.toFixed(1)}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  )
}
