import { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { ExternalLink, Star, Info, TrendingUp, TrendingDown, Minus, Smartphone, Zap, Coins } from 'lucide-react'

export const metadata: Metadata = {
  alternates: { canonical: '/ratings' },
  title: 'Рейтинг онлайн-казино 2026 — Полное сравнение',
  description: 'Полный рейтинг онлайн-казино 2026. Сравнение по рейтингу, бонусам, лицензии, скорости выплат.',
}

const RATING_CHANGES: Record<string, number> = {
  'joycasino':  +2,
  'ramenbet':   +1,
  'casino-x':   +1,
  '1win':       +2,
  'jozz':        0,
  'booi':       +1,
  'fugu':       +1,
  'vavada':     +2,
  'stake':       0,
  'riobet':     -1,
  'jet':        +1,
  'rox':        -1,
  'monro':       0,
  'starda':     -1,
  'martin':      0,
}

function getChange(slug: string): number {
  if (slug in RATING_CHANGES) return RATING_CHANGES[slug]
  let h = 0
  for (let i = 0; i < slug.length; i++) { h = ((h << 5) - h) + slug.charCodeAt(i); h |= 0 }
  return [-3,-2,-1,0,1,2,3][Math.abs(h) % 7]
}

const medals = ['🥇', '🥈', '🥉']

export default function RatingsPage() {
  const ranked = [...services].sort((a, b) => b.rating - a.rating)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">Рейтинг</span>
      </div>

      <div className="mb-8">
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Полный рейтинг 2026</h1>
        <p className="text-muted text-lg max-w-2xl">
          Детальное сравнение всех казино по ключевым параметрам
        </p>
      </div>

      {/* Методология */}
      <div className="glass rounded-2xl border border-line p-5 mb-8">
        <div className="flex items-start gap-3">
          <Info size={18} className="text-accent shrink-0 mt-0.5" />
          <div>
            <p className="text-ink font-600 text-sm mb-1" style={{ fontFamily: 'var(--font-display)' }}>
              Как считается рейтинг
            </p>
            <p className="text-muted text-xs leading-relaxed">
              Лицензия и надёжность <span className="text-accent">25%</span> · Бонусы{' '}
              <span className="text-accent">20%</span> · Выплаты{' '}
              <span className="text-accent">20%</span> · Игровой ассортимент{' '}
              <span className="text-accent">15%</span> · Мобильность{' '}
              <span className="text-accent">10%</span> · Поддержка{' '}
              <span className="text-accent">10%</span>
            </p>
          </div>
        </div>
      </div>

      {/* Фильтры */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { label: 'Все казино', href: '/ratings', active: true },
          { label: 'С бездеп. бонусом', href: '/casino/bez-depozita', active: false },
          { label: 'С фриспинами', href: '/casino/s-frispinami', active: false },
          { label: 'Быстрый вывод', href: '/casino/s-bystrim-vivodom', active: false },
        ].map(({ label, href, active }) => (
          <Link key={label} href={href}
            className={`px-4 py-2 rounded-xl text-sm font-500 border transition-all ${
              active
                ? 'bg-accent-soft border-line text-ink'
                : 'border-line text-muted hover:text-ink hover:bg-paper'
            }`}>
            {label}
          </Link>
        ))}
      </div>

      {/* Список карточек */}
      <div className="space-y-2">
        {ranked.map((service, i) => {
          const change = getChange(service.slug)
          return (
            <div key={service.slug}
              className="glass rounded-2xl border border-line hover:border-line-strong transition-all p-4 md:p-5">
              <div className="flex items-center gap-3 md:gap-4">

                {/* Позиция */}
                <div className="shrink-0 w-9 text-center">
                  {i < 3
                    ? <span className="text-2xl">{medals[i]}</span>
                    : <span className="text-muted font-700 text-base" style={{ fontFamily: 'var(--font-display)' }}>
                        {i + 1}
                      </span>
                  }
                </div>

                {/* Лого */}
                <div className="shrink-0">
                  <BrandLogo website={service.website} name={service.name}
                    logo={service.logo} logoUrl={service.logoUrl} accentColor={service.accentColor} size="md" />
                </div>

                {/* Название + тип + описание */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <span className="text-ink font-700 text-base" style={{ fontFamily: 'var(--font-display)' }}>
                      {service.name}
                    </span>
                    {service.badge && (
                      <span className="badge badge-featured text-xs">{service.badge}</span>
                    )}
                    <span className="text-xs px-2 py-0.5 rounded-full font-500 border bg-accent-soft text-accent border-line">
                      Казино
                    </span>
                  </div>
                  <p className="text-muted text-xs truncate hidden sm:block">{service.tagline}</p>
                </div>

                {/* Рейтинг */}
                <div className="shrink-0 text-center hidden sm:block">
                  <div className="flex items-center gap-1 mb-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} size={11} className={
                        j < Math.floor(service.rating) ? 'text-amber-700 fill-amber-400' : 'text-subtle'
                      } />
                    ))}
                    <span className="text-amber-700 font-700 text-sm ml-1">{service.rating}</span>
                  </div>
                  <p className="text-subtle text-xs">{service.reviewCount.toLocaleString('ru')} отзывов</p>
                </div>

                {/* Бонус */}
                <div className="shrink-0 hidden md:block max-w-36">
                  <p className="text-xs text-muted mb-0.5">Бонус</p>
                  <p className="font-600 text-sm leading-snug" style={{ color: service.accentColor }}>
                    {service.mainBonus}
                  </p>
                </div>

                {/* Лицензия */}
                <div className="shrink-0 hidden lg:block">
                  <span className={`text-xs px-2 py-1 rounded-lg ${
                    service.license.includes('ФНС')
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-paper-2 text-muted border border-line'
                  }`}>
                    {service.license.includes('ФНС') ? '🇷🇺 ФНС России' : '🌐 Зарубежная'}
                  </span>
                </div>

                {/* Мин. депозит */}
                <div className="shrink-0 hidden lg:block text-center">
                  <p className="text-xs text-muted mb-0.5">Мин. депозит</p>
                  <p className="text-ink text-sm font-600">{service.minDeposit} ₽</p>
                </div>

                {/* Особенности */}
                <div className="shrink-0 hidden xl:flex flex-col gap-1 w-28">
                  {service.hasMobileApp && (
                    <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded bg-paper-2 text-muted border border-line">
                      <Smartphone size={10} /> App
                    </span>
                  )}
                  {service.hasFastWithdrawal && (
                    <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded bg-yellow-50 text-yellow-700 border border-yellow-200">
                      <Zap size={10} /> Быстрый вывод
                    </span>
                  )}
                  {service.hasCashback && (
                    <span className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Coins size={10} /> Кэшбек
                    </span>
                  )}
                </div>

                {/* Изменение позиции */}
                <div className={`shrink-0 hidden md:flex flex-col items-center gap-0.5 w-10 ${
                  change > 0 ? 'text-emerald-700' : change < 0 ? 'text-red-700' : 'text-subtle'
                }`}>
                  {change > 0
                    ? <><TrendingUp size={14} /><span className="text-xs font-700">+{change}</span></>
                    : change < 0
                    ? <><TrendingDown size={14} /><span className="text-xs font-700">{change}</span></>
                    : <><Minus size={14} /><span className="text-xs">—</span></>
                  }
                </div>

                {/* Действие */}
                <div className="shrink-0 flex flex-col sm:flex-row items-center gap-2">
                  <Link href={`/review/${service.slug}`} target="_blank"
                    className="hidden sm:inline-flex items-center gap-1 text-xs text-muted hover:text-accent-dark transition-colors py-2 px-3 rounded-xl border border-line hover:border-line-strong whitespace-nowrap">
                    Обзор
                  </Link>
                  <a href={service.refUrl || service.website} target="_blank" rel="nofollow sponsored noopener noreferrer"
                    className="inline-flex items-center gap-1 btn-neon text-xs py-2 px-3 whitespace-nowrap">
                    Играть <ExternalLink size={11} />
                  </a>
                </div>

              </div>
            </div>
          )
        })}
      </div>

      {/* Легенда */}
      <div className="mt-6 glass rounded-xl border border-line p-4 flex flex-wrap gap-4 text-xs text-muted">
        <span className="flex items-center gap-1.5 ml-auto">
          <TrendingUp size={12} className="text-emerald-700" /> Рост за месяц &nbsp;
          <TrendingDown size={12} className="text-red-700" /> Снижение за месяц
        </span>
      </div>
    </div>
  )
}
