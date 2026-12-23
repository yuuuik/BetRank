import { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { promoCodes } from '@/lib/promos'
import { services } from '@/lib/data'
import { RATING_UPDATED_AT, formatRuDate, YEAR } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/promo' },
  title: `Промокоды казино ${YEAR}: рабочие коды и бонусы без кода`,
  description: 'Проверили промокоды онлайн-казино: рабочих публичных кодов сейчас нет. Какие бонусы доступны без промокода — размер, вейджер и минимальный депозит.',
}

export default function PromoIndexPage() {
  const list = services
    .filter(s => promoCodes.some(p => p.serviceSlug === s.slug))
    .sort((a, b) => b.rating - a.rating)

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Промокоды', path: '/promo' }]} />
      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">Промокоды</span>
      </nav>

      <h1 className="text-2xl md:text-[2rem] mb-2">Промокоды казино {YEAR}</h1>
      <p className="text-muted max-w-3xl mb-2">
        Мы проверили промокоды казино из рейтинга: действующих публичных кодов сейчас нет. Это не страшно —
        приветственные бонусы у этих казино начисляются без промокода. Ниже — что можно получить при регистрации.
      </p>
      <p className="text-xs text-subtle mb-6">Проверено {formatRuDate(RATING_UPDATED_AT)}</p>

      <div className="bg-surface border border-line rounded-lg overflow-hidden">
        {list.map(s => {
          const wager = s.bonuses.find(b => b.type === 'deposit' || b.type === 'registration')?.wagering
          return (
            <div key={s.slug} className="flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-2 px-4 py-3.5 border-b border-line last:border-b-0">
              <BrandLogo website={s.website} name={s.name} logo={s.logo} logoUrl={s.logoUrl} accentColor={s.accentColor} size="sm" />
              <div className="flex-1 min-w-[12rem]">
                <Link href={`/promo/${s.slug}`} className="font-600 text-ink hover:text-accent">Промокод {s.name}</Link>
                <p className="text-sm text-ink-2">{s.mainBonus}</p>
                <p className="text-xs text-subtle">{wager ? `вейджер ${wager} · ` : ''}депозит от {s.minDeposit} ₽</p>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a href={`/go/${s.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                  className="btn-neon flex-1 sm:flex-none justify-center text-sm px-4 py-2">Перейти</a>
                <Link href={`/promo/${s.slug}`} className="text-sm text-accent hover:underline shrink-0">Подробнее</Link>
              </div>
            </div>
          )
        })}
      </div>

      <section className="info-prose mt-10 max-w-3xl">
        <h2>Почему мы не публикуем промокоды</h2>
        <p>
          Большинство «промокодов» на сайтах-агрегаторах — выдуманные или давно истёкшие. Мы показываем код,
          только если сами убедились, что он работает. Сейчас таких кодов нет, поэтому на страницах казино
          указаны стандартные бонусы, которые доступны всем новым игрокам.
        </p>
        <p>
          Перед активацией любого бонуса читайте правила казино: вейджер, срок отыгрыша, максимальную ставку
          и лимит вывода.
        </p>
      </section>
    </div>
  )
}
