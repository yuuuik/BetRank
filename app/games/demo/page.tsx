import { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { GameLogo } from '@/components/ui/ProviderLogo'
import { demoGames, demoUrl, FACTS_CHECKED_AT } from '@/lib/demos'
import type { Game } from '@/lib/games'
import { YEAR, formatRuDate } from '@/lib/site'

const title = `Демо слоты ${YEAR}: играть бесплатно без регистрации`
const description = `${demoGames.length} демо-игр по прямым ссылкам на сайты провайдеров: The Dog House, Sugar Rush, Gates of Olympus, Sweet Bonanza, Aviator. Без регистрации и депозита.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/games/demo' },
  openGraph: { type: 'website', locale: 'ru_RU', siteName: 'BetRank', url: './', title, description, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Демо слоты' }] },
}

const POPULAR = [
  'the-dog-house', 'the-dog-house-megaways', 'sugar-rush', 'sugar-rush-1000', 'gates-of-olympus', 'gates-of-olympus-1000',
  'gates-of-olympus-super-scatter', 'sweet-bonanza', 'sweet-bonanza-1000', 'big-bass-bonanza', 'razor-shark', 'aviator',
]

const faqs = [
  { q: 'Что такое демо-слот?', a: 'Бесплатная версия игры с виртуальным балансом. Правила, символы и бонусы те же, но ставки и выигрыши ненастоящие, поэтому вывести их нельзя.' },
  { q: 'Нужна ли регистрация для игры в демо?', a: 'Нет. На сайте провайдера игра открывается в браузере, нужно только подтвердить возраст 18+.' },
  { q: 'Можно ли играть в демо в рублях?', a: 'На сайтах провайдеров баланс обычно показан в евро, долларах или условных кредитах. Рубли бывают в демо-режиме казино. На механику и RTP валюта не влияет.' },
  { q: 'Отличается ли демо от игры на деньги?', a: 'Механика одинаковая, но RTP может отличаться: провайдеры выпускают слот в нескольких версиях, и казино выбирает одну из них. Значение указано в правилах игры, сравните его перед ставкой.' },
  { q: 'Что делать, если демо не открывается?', a: 'Провайдер может ограничивать доступ из отдельных стран. Попробуйте тот же слот в лобби казино: наведите на игру и выберите «Демо».' },
]

function Card({ game }: { game: Game }) {
  return (
    <div className="service-card p-3 flex flex-col">
      <Link href={`/games/${game.slug}`} className="group block">
        <GameLogo slug={game.slug} providerSlug={game.providerSlug} name={game.name} color={game.color} variant="cover" className="mb-2" />
        <p className="text-ink text-sm font-600 group-hover:text-accent transition-colors leading-snug">{game.name}</p>
        <p className="text-muted text-xs mt-0.5">{game.rtp ? `RTP ${game.rtp}` : game.provider}</p>
      </Link>
      <a href={demoUrl(game.slug)} target="_blank" rel="nofollow noopener noreferrer" aria-label={`Играть в демо ${game.name}`}
        className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-600 text-accent hover:text-accent-dark min-h-[44px]">
        Играть в демо <ExternalLink size={13} />
      </a>
    </div>
  )
}

export default function DemoSlotsPage() {
  const popular = POPULAR.map(s => demoGames.find(g => g.slug === s)).filter((g): g is Game => !!g)
  const groups = new Map<string, Game[]>()
  for (const g of demoGames) groups.set(g.provider, [...(groups.get(g.provider) ?? []), g])
  const byProvider = Array.from(groups.entries()).sort((a, b) => b[1].length - a[1].length)
  const big = byProvider.filter(([, list]) => list.length >= 4)
  const small = byProvider.filter(([, list]) => list.length < 4).flatMap(([, list]) => list)
  const grid = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12'

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Игры', path: '/games' }, { name: 'Демо слоты', path: '/games/demo' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6 flex-wrap">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <Link href="/games" className="hover:text-ink">Игры</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">Демо слоты</span>
      </div>

      <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Демо слоты: играть бесплатно без регистрации</h1>
      <p className="text-muted text-lg max-w-3xl mb-4">
        {demoGames.length} игр, у которых есть официальное демо. Кнопка ведёт сразу на сайт разработчика: там слот запускается в браузере на виртуальные кредиты, без аккаунта и депозита.
      </p>
      <p className="text-xs text-subtle mb-10">Ссылки проверены {formatRuDate(FACTS_CHECKED_AT)} года. 18+</p>

      <h2 className="section-title text-2xl text-ink mb-5">Популярные демо</h2>
      <div className={grid}>{popular.map(g => <Card key={g.slug} game={g} />)}</div>

      {big.map(([name, list]) => (
        <section key={name}>
          <h2 className="section-title text-2xl text-ink mb-5">Демо {name} ({list.length})</h2>
          <div className={grid}>{list.map(g => <Card key={g.slug} game={g} />)}</div>
        </section>
      ))}
      {small.length > 0 && (
        <section>
          <h2 className="section-title text-2xl text-ink mb-5">Другие провайдеры ({small.length})</h2>
          <div className={grid}>{small.map(g => <Card key={g.slug} game={g} />)}</div>
        </section>
      )}

      <div className="max-w-3xl space-y-8 mb-12">
        <section>
          <h2 className="section-title text-2xl text-ink mb-3">Зачем играть в демо</h2>
          <p className="text-muted leading-relaxed">Демо показывает то, чего не видно в описании: как часто приходит бонус, насколько резко меняется баланс и понятны ли правила. Поставьте в демо ту же сумму, что планируете ставить на деньги, и сделайте 100–200 вращений. Так видно, надолго ли хватит вашего бюджета при такой волатильности.</p>
        </section>
        <section>
          <h2 className="section-title text-2xl text-ink mb-3">Чего демо не покажет</h2>
          <p className="text-muted leading-relaxed">Удачная серия в демо не означает, что слот «даёт»: каждый спин случаен и не связан с предыдущими. RTP рассчитан на миллионы вращений, поэтому по одной сессии его не проверить. На виртуальные кредиты обычно играют смелее, чем на свои деньги, учитывайте это при выборе ставки.</p>
        </section>
        <section>
          <h2 className="section-title text-2xl text-ink mb-3">Почему ссылки ведут на провайдера</h2>
          <p className="text-muted leading-relaxed">Копии слотов на сторонних сайтах могут работать с другими настройками, и проверить это нельзя. На странице разработчика вы запускаете оригинал и видите официальный RTP, если провайдер его публикует.</p>
        </section>
      </div>

      <section className="max-w-3xl mb-12">
        <h2 className="section-title text-2xl text-ink mb-5">Частые вопросы</h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <div key={f.q} className="glass rounded-xl border border-line p-5">
              <h3 className="text-ink font-600 mb-2">{f.q}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-muted">
        Дальше: <Link href="/bonuses/frispiny" className="text-accent hover:underline">фриспины в казино</Link>, <Link href="/guides/bonus-wagering-guide" className="text-accent hover:underline">калькулятор вейджера</Link>, <Link href="/games" className="text-accent hover:underline">все игры с RTP</Link>.
      </p>
    </div>
  )
}
