import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HeroSection } from '@/components/sections/HeroSection'
import { BestBonusesSection } from '@/components/sections/BestBonusesSection'
import { ServiceCard } from '@/components/cards/ServiceCard'
import { GameLogo, ProviderLogo } from '@/components/ui/ProviderLogo'
import { services } from '@/lib/data'
import { games as allGames } from '@/lib/games'
import { providers } from '@/lib/providers'
import { paymentMethods } from '@/lib/categories'
import { SITE_URL, RATING_UPDATED_AT } from '@/lib/site'

const year = RATING_UPDATED_AT.slice(0, 4)

export const metadata: Metadata = {
  title: { absolute: `Рейтинг онлайн-казино ${year} — топ казино с быстрыми выплатами | BetRank` },
  description: `Рейтинг лучших онлайн-казино ${year}: сравнение бонусов, вейджеров и скорости выплат. Казино с СБП и картой МИР, бонусы без депозита, обзоры ${services.length} площадок.`,
  alternates: { canonical: '/' },
}

const sections = [
  { href: '/casino', title: 'Онлайн-казино', desc: 'Каталог с фильтрами по оплате и бонусам' },
  { href: '/bonuses', title: 'Бонусы', desc: 'Фриспины, бездепы, кэшбек' },
  { href: '/promo', title: 'Промокоды', desc: 'Актуальные коды по казино' },
  { href: '/payment', title: 'Способы оплаты', desc: 'СБП, МИР, ЮMoney, крипта' },
  { href: '/games', title: 'Игры', desc: 'Слоты, краш-игры, live' },
  { href: '/guides', title: 'Гайды', desc: 'Как выбрать казино и отыграть бонус' },
]

const criteria = [
  { title: 'Выплаты', desc: 'Сроки вывода на карту, через СБП и в крипте, лимиты и требования верификации.' },
  { title: 'Бонусы', desc: 'Не размер, а реальность отыгрыша: вейджер, срок, максимальная ставка и лимит вывода.' },
  { title: 'Оплата', desc: 'Работает ли пополнение и вывод для игроков из России: СБП, МИР, ЮMoney, USDT.' },
  { title: 'Надёжность', desc: 'Лицензия, возраст проекта, жалобы игроков и то, как площадка их решает.' },
]

function SectionHead({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6 border-b border-ink pb-3">
      <h2 className="section-title text-2xl md:text-3xl">{title}</h2>
      <Link href={href} className="hidden sm:flex items-center gap-1 text-sm text-accent hover:text-accent-dark shrink-0">
        {linkLabel} <ArrowRight size={14} />
      </Link>
    </div>
  )
}

export default function HomePage() {
  const ranked = [...services].sort((a, b) => b.rating - a.rating)
  const topCasinos = ranked.slice(0, 6)
  const popularGames = allGames.filter(g => g.popular || g.isNew).slice(0, 8)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Рейтинг онлайн-казино ${year}`,
        numberOfItems: ranked.length,
        itemListElement: ranked.map((s, i) => ({
          '@type': 'ListItem', position: i + 1, name: s.name,
          url: `${SITE_URL}/review/${s.slug}`,
        })),
      }) }} />

      <HeroSection />

      {/* Рубрики */}
      <nav aria-label="Разделы сайта" className="border-b border-line bg-surface">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4">
          {sections.map(s => (
            <Link key={s.href} href={s.href} className="py-4 border-b lg:border-b-0 border-line group">
              <span className="block font-600 text-ink group-hover:text-accent">{s.title}</span>
              <span className="block text-xs text-muted mt-0.5">{s.desc}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Топ казино */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHead title="Лучшие казино по оценке редакции" href="/ratings" linkLabel="Весь рейтинг" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topCasinos.map((service, i) => (
              <ServiceCard key={service.slug} service={service} rank={i + 1} />
            ))}
          </div>
        </div>
      </section>

      <BestBonusesSection />

      {/* Методика */}
      <section className="py-12 bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-14">
          <div>
            <p className="kicker mb-3">Методика</p>
            <h2 className="section-title text-2xl md:text-3xl mb-4">Как мы составляем рейтинг</h2>
            <p className="text-muted leading-relaxed">
              Оценка складывается из четырёх групп критериев. Рейтинг пересматривается ежемесячно:
              если казино меняет условия, меняется и его позиция.
            </p>
          </div>
          <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {criteria.map((c, i) => (
              <li key={c.title} className="border-t border-ink pt-3">
                <p className="font-display text-sm text-subtle mb-1 tabular-nums">0{i + 1}</p>
                <h3 className="text-lg mb-1.5">{c.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{c.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Оплата */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHead title="Казино по способу оплаты" href="/payment" linkLabel="Все способы" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
            {paymentMethods.slice(0, 8).map(m => (
              <li key={m.slug} className="border-b border-line">
                <Link href={`/payment/${m.slug}`} className="flex items-center justify-between py-3 group">
                  <span className="text-ink group-hover:text-accent">{m.name}</span>
                  <ArrowRight size={14} className="text-subtle group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Игры и провайдеры */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <div>
            <SectionHead title="Популярные игры" href="/games" linkLabel="Все игры" />
            <ul className="grid sm:grid-cols-2 gap-x-6">
              {popularGames.map(game => (
                <li key={game.slug} className="border-b border-line">
                  <Link href={`/games/${game.slug}`} className="flex items-center gap-3 py-2.5 group">
                    <GameLogo slug={game.slug} providerSlug={game.providerSlug} name={game.name} fallbackIcon={game.icon} color={game.color} size="xs" />
                    <span className="flex-1 min-w-0 text-sm text-ink truncate group-hover:text-accent">{game.name}</span>
                    <span className="text-xs text-subtle tabular-nums">RTP {game.rtp}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead title="Провайдеры" href="/providers" linkLabel="Все провайдеры" />
            <ul className="grid sm:grid-cols-2 gap-x-6">
              {providers.slice(0, 8).map(prov => (
                <li key={prov.slug} className="border-b border-line">
                  <Link href={`/providers/${prov.slug}`} className="flex items-center gap-3 py-2.5 group">
                    <ProviderLogo slug={prov.slug} name={prov.name} fallbackIcon={prov.logo} color={prov.color} size="xs" />
                    <span className="flex-1 min-w-0 text-sm text-ink truncate group-hover:text-accent">{prov.name}</span>
                    <span className="text-xs text-subtle">{prov.gameCount}+ игр</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Telegram */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between border border-line bg-surface rounded-md p-6">
            <div>
              <h2 className="text-xl mb-1">Telegram-канал BetRank</h2>
              <p className="text-sm text-muted">Новые промокоды и изменения в рейтинге — коротко, без спама.</p>
            </div>
            <a href="https://t.me/TOP_10_KASINO" target="_blank" rel="noopener noreferrer" className="btn-ghost shrink-0">
              Подписаться <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
