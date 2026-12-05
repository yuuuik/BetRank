import { Metadata } from 'next'
import Link from 'next/link'
import { RatingList } from '@/components/sections/RatingList'
import { services } from '@/lib/data'
import { games as allGames } from '@/lib/games'
import { paymentMethods } from '@/lib/categories'
import { promoCodes } from '@/lib/promos'
import { SITE_URL, RATING_UPDATED_AT, formatRuDate } from '@/lib/site'

const year = RATING_UPDATED_AT.slice(0, 4)

export const metadata: Metadata = {
  title: { absolute: `Рейтинг онлайн-казино ${year} — топ казино с быстрыми выплатами | BetRank` },
  description: `Рейтинг лучших онлайн-казино ${year}: сравнение бонусов, вейджеров и скорости выплат. Казино с СБП и картой МИР, бонусы без депозита, обзоры ${services.length} площадок.`,
  alternates: { canonical: '/' },
}

const filters = [
  { href: '/casino', label: 'Все казино' },
  { href: '/casino/bez-depozita', label: 'Без депозита' },
  { href: '/casino/s-bystrim-vivodom', label: 'Быстрый вывод' },
  { href: '/payment/sbp', label: 'С СБП' },
  { href: '/casino/s-frispinami', label: 'С фриспинами' },
  { href: '/casino/s-kriptovaliutoi', label: 'Крипта' },
  { href: '/casino/bez-verifikacii', label: 'Без верификации' },
]

function SideBlock({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="bg-surface border border-line rounded-lg">
      <div className="flex items-center justify-between px-4 py-3 border-b border-line">
        <h2 className="text-base">{title}</h2>
        <Link href={href} className="text-xs text-accent hover:underline">все</Link>
      </div>
      {children}
    </section>
  )
}

export default function HomePage() {
  const ranked = [...services].sort((a, b) => b.rating - a.rating)
  const promos = [...promoCodes]
    .sort((a, b) => (ranked.findIndex(s => s.slug === a.serviceSlug)) - (ranked.findIndex(s => s.slug === b.serviceSlug)))
    .slice(0, 6)
  const popularGames = allGames.filter(g => g.popular).slice(0, 8)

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

      <div className="max-w-7xl mx-auto px-4 py-6 lg:py-8 grid lg:grid-cols-[1fr_300px] gap-6 items-start">
        <div className="min-w-0">
          <h1 className="text-2xl md:text-[1.9rem] mb-2">Рейтинг онлайн-казино {year}</h1>
          <p className="text-sm text-muted mb-4 max-w-3xl">
            {ranked.length} казино, которые принимают игроков из России. Сравниваем бонусы с учётом вейджера,
            скорость вывода и способы оплаты. Обновлено {formatRuDate(RATING_UPDATED_AT)}.
          </p>

          <nav aria-label="Фильтры рейтинга" className="flex gap-2 overflow-x-auto pb-1 mb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {filters.map((f, i) => (
              <Link key={f.href} href={f.href}
                className={`filter-checkbox shrink-0 ${i === 0 ? 'active' : ''}`}>
                {f.label}
              </Link>
            ))}
          </nav>

          <RatingList items={ranked} />

          {/* SEO-текст */}
          <article className="prose-editorial mt-10 text-ink-2 max-w-3xl">
            <h2 className="text-xl mb-3">Как выбрать онлайн-казино</h2>
            <p>
              Большой приветственный бонус сам по себе ничего не говорит. Сначала смотрите на вейджер:
              бонус 100% с отыгрышем x35 обычно выгоднее, чем 500% с отыгрышем x50 и лимитом на вывод.
              Отдельно проверьте максимальную ставку при отыгрыше и срок действия бонуса — именно на этих
              условиях чаще всего аннулируют выигрыш.
            </p>
            <p>
              Второй критерий — вывод денег. Для игроков из России самые удобные варианты сейчас — СБП
              и карта МИР; Visa и Mastercard российских банков в большинстве казино не работают. Если важна
              скорость, выбирайте казино, где вывод через СБП занимает часы, а не дни, и заранее пройдите
              верификацию, чтобы не ждать её при первой выплате.
            </p>
            <h2 className="text-xl mb-3 mt-6">Чем отличаются позиции в рейтинге</h2>
            <p>
              Оценка складывается из скорости и стабильности выплат, реальной стоимости бонусов, набора способов
              оплаты, лицензии и работы поддержки. Если казино меняет условия бонуса или начинает задерживать
              выплаты, его позиция меняется при следующем пересмотре. Подробнее — на странице{' '}
              <Link href="/methodology">«Как мы оцениваем казино»</Link>.
            </p>
          </article>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20">
          <SideBlock title="Промокоды" href="/promo">
            <ul>
              {promos.map(p => (
                <li key={p.slug} className="border-b border-line last:border-b-0">
                  <Link href={`/promo/${p.serviceSlug}`} className="block px-4 py-2.5 hover:bg-paper">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-600 text-ink">{p.serviceName}</span>
                      <code className="text-xs px-1.5 py-0.5 rounded bg-paper-2 text-ink-2">{p.code}</code>
                    </span>
                    <span className="block text-xs text-muted truncate">{p.amount}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </SideBlock>

          <SideBlock title="Казино по способу оплаты" href="/payment">
            <ul className="px-4 py-2">
              {paymentMethods.map(m => (
                <li key={m.slug}>
                  <Link href={`/payment/${m.slug}`} className="block py-1.5 text-sm text-accent hover:underline">{m.name.charAt(0).toUpperCase() + m.name.slice(1)}</Link>
                </li>
              ))}
            </ul>
          </SideBlock>

          <SideBlock title="Популярные игры" href="/games">
            <ul className="px-4 py-2">
              {popularGames.map(g => (
                <li key={g.slug} className="flex items-center justify-between py-1.5">
                  <Link href={`/games/${g.slug}`} className="text-sm text-accent hover:underline truncate">{g.name}</Link>
                  <span className="text-xs text-subtle tabular-nums shrink-0 ml-2">RTP {g.rtp}</span>
                </li>
              ))}
            </ul>
          </SideBlock>
        </aside>
      </div>
    </>
  )
}
