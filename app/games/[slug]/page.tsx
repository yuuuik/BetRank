import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { games, getGameBySlug } from '@/lib/games'
import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { GameLogo, ProviderLogo } from '@/components/ui/ProviderLogo'
import { ChevronRight, HelpCircle, ExternalLink, Play, Star, Zap } from 'lucide-react'
import { providers } from '@/lib/providers'
import { buildGameSections } from '@/lib/gameContent'
import { YEAR, withYear, formatRuDate } from '@/lib/site'
import { GAME_IMAGES } from '@/lib/images'
import { DemoPlayer } from '@/components/ui/DemoPlayer'
import { demoEmbed, rtpFromProvider, seriesOf, FACTS_CHECKED_AT } from '@/lib/demos'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return games.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGameBySlug(params.slug)
  if (!game) return {}
  const demo = demoEmbed(game.slug)
  const metaDesc = withYear(game.metaDesc)
  const description = metaDesc.length < 110
    ? `${metaDesc} ${demo ? 'Демо без регистрации прямо на странице, правила' : 'Правила, волатильность'} и казино, где играть на деньги.`
    : metaDesc
  // если у разных провайдеров игра с одинаковым названием — добавляем провайдера в title
  const label = games.filter(g => g.name === game.name).length > 1 ? `${game.name} (${game.provider})` : game.name
  const long = label.length > 24
  const title = demo
    ? (long ? `${label}${label.includes(':') ? ' —' : ':'} демо и обзор ${YEAR}` : `${label} — играть в демо онлайн, RTP и обзор`)
    : `${label} — играть онлайн ${YEAR}`
  return {
    title,
    description,
    alternates: { canonical: `/games/${params.slug}` },
    openGraph: {
      type: 'article', locale: 'ru_RU', siteName: 'BetRank', url: './',
      title, description,
      images: GAME_IMAGES.has(game.slug)
        ? [{ url: `/img/games/${game.slug}.webp`, width: 400, height: 225, alt: game.name }]
        : [{ url: '/og.jpg', width: 1200, height: 630, alt: game.name }],
    },
  }
}

const typeLabel: Record<string, string> = { slot: 'Слот', crash: 'Краш-игра', live: 'Live казино', card: 'Карточная', instant: 'Мгновенная' }
const volLabel: Record<string, string> = { low: 'Низкая', medium: 'Средняя', 'medium-high': 'Выше средней', high: 'Высокая', 'very-high': 'Очень высокая' }
const volColor: Record<string, string> = { low: '#4ade80', medium: '#f59e0b', 'medium-high': '#fb923c', high: '#f97316', 'very-high': '#ef4444' }

export default function GamePage({ params }: Props) {
  const game = getGameBySlug(params.slug)
  if (!game) notFound()

  // Казино где доступна эта игра
  const casinosForGame = services.filter(s => game.casinoSlugs.includes(s.slug)).sort((a, b) => b.rating - a.rating)

  // Другие игры того же провайдера
  const sameProvider = games.filter(g => g.providerSlug === game.providerSlug && g.slug !== game.slug)
  const otherGames = games.filter(g => g.slug !== game.slug && g.providerSlug !== game.providerSlug).slice(0, 6)

  const provider = providers.find(p => p.slug === game.providerSlug)
  const sections = buildGameSections(game)
  const demo = demoEmbed(game.slug)
  const series = seriesOf(game)
  const faqs = [
    ...game.faqs,
    ...(demo ? [{
      q: `Можно ли играть в ${game.name} бесплатно?`,
      a: `Да. Демо запускается прямо на этой странице, без регистрации и депозита. Ставки идут на виртуальные кредиты, поэтому выигрыш в демо вывести нельзя.`,
    }] : []),
    ...(game.rtp ? [{
      q: `Какой RTP у ${game.name}?`,
      a: `${game.rtp}. Казино может подключить версию с другим значением, поэтому проверьте RTP в правилах игры перед ставкой.`,
    }] : []),
  ].filter((f, i, arr) => arr.findIndex(x => /RTP у/.test(x.q) && /RTP у/.test(f.q) || x.q === f.q) === i)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Игры', path: '/games' }, { name: game.name, path: `/games/${game.slug}` }]} />
      {faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }) }} />
      )}
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6 flex-wrap">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <Link href="/games" className="hover:text-ink">Игры</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">{game.name}</span>
      </div>

      {/* Hero игры */}
      <div className="relative overflow-hidden rounded-2xl p-6 md:p-8 mb-10 border"
        style={{ background: `linear-gradient(135deg, ${game.color}15, ${game.color}05)`, borderColor: `${game.color}30` }}>
        <div className="relative flex flex-col md:flex-row items-start gap-6">
          {/* Иконка */}
          <div className="w-full md:w-72 shrink-0">
            <GameLogo
              eager
              slug={game.slug}
              providerSlug={game.providerSlug}
              name={game.name}
              color={game.color}
              variant="cover"
            />
          </div>

          {/* Название */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h1 className="section-title text-3xl md:text-4xl text-ink">{game.name}{demo ? ' — демо и обзор' : ''}</h1>
              {game.isNew && (
                <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">🆕 Новинка</span>
              )}
              <span className="badge text-xs px-2.5 py-1"
                style={{ background: `${game.color}20`, color: game.color, border: `1px solid ${game.color}30` }}>
                {typeLabel[game.type]}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              {provider ? (
                <Link href={`/providers/${provider.slug}`}
                  className="text-sm text-muted hover:text-accent-dark transition-colors">
                  {provider.name}
                </Link>
              ) : (
                <span className="text-sm text-muted">{game.provider}</span>
              )}
            </div>
            <p className="text-muted text-lg mb-4 max-w-2xl">{game.description}</p>

            {/* Характеристики */}
            <div className="flex flex-wrap gap-2">
              {game.features.map(f => (
                <span key={f} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg"
                  style={{ background: `${game.color}15`, border: `1px solid ${game.color}25`, color: game.color }}>
                  <Zap size={10} /> {f}
                </span>
              ))}
            </div>
            {demo && (
              <div className="mt-5">
                <a href="#demo" className="btn-neon text-sm inline-flex">
                  <Play size={13} /> Играть в демо
                </a>
                <p className="text-xs text-muted mt-2">Запустится на этой странице. Без регистрации и депозита, 18+.</p>
              </div>
            )}
          </div>

          {/* Статы */}
          <div className="glass rounded-xl p-4 border border-line shrink-0 grid grid-cols-2 gap-3 min-w-48">
            <div className="text-center">
              <p className="text-muted text-xs mb-1">RTP</p>
              <p className="text-ink font-800 text-xl" style={{ fontFamily: 'var(--font-display)' }}>{game.rtp || '—'}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Макс. выигрыш</p>
              <p className="font-700 text-base" style={{ color: game.color, fontFamily: 'var(--font-display)' }}>{game.maxWin || '—'}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Волатильность</p>
              <p className="text-xs font-600" style={{ color: game.volatility && volColor[game.volatility] }}>{game.volatility ? volLabel[game.volatility] : '—'}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Демо</p>
              <p className="text-ink-2 text-sm font-600">{demo ? 'есть' : game.type === 'live' ? 'нет' : 'в казино'}</p>
            </div>
          </div>
        </div>
      </div>

      {demo && (
        <DemoPlayer slug={game.slug} name={game.name} provider={game.provider} providerSlug={game.providerSlug} color={game.color} embed={demo} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Основной контент */}
        <div className="lg:col-span-2 space-y-8">
          {/* Описание */}
          <div className="glass rounded-2xl border border-line p-6">
            <h2 className="section-title text-xl text-ink mb-4">Об игре {game.name}</h2>
            <p className="text-muted text-sm leading-relaxed whitespace-pre-line">{game.longDesc}</p>
            {game.rtp && rtpFromProvider(game.slug) && (
              <p className="text-xs text-subtle mt-4">RTP {game.rtp} сверили со страницей игры на сайте {game.provider} {formatRuDate(FACTS_CHECKED_AT)} года.</p>
            )}
          </div>

          {demo && (
            <section className="glass rounded-2xl border border-line p-6">
              <h2 className="section-title text-xl text-ink mb-4">Как играть в {game.name} demo бесплатно</h2>
              <ol className="list-decimal pl-5 space-y-2 text-muted text-sm leading-relaxed mb-4">
                <li>Нажмите <a href="#demo" className="text-accent hover:underline">«Запустить демо»</a> вверху страницы. Регистрация, депозит и установка не нужны.</li>
                <li>На телефоне игра откроется на весь экран, на компьютере — в окне, которое можно развернуть. Закрыть её можно крестиком в верхней панели.</li>
                <li>Баланс в демо виртуальный, обычно в условной валюте или евро. Рубли чаще встречаются в демо-режиме казино. На правила и RTP валюта не влияет.</li>
              </ol>
              <p className="text-muted text-sm leading-relaxed">
                Демо загружается с сервера {game.provider}, это не копия игры. Провайдер может ограничить доступ из отдельных стран. Если игра не открывается, бесплатный режим обычно есть в лобби казино. Другие игры с бесплатным режимом собраны в <Link href="/games/demo" className="text-accent hover:underline">каталоге демо-слотов</Link>.
              </p>
            </section>
          )}

          {series && (
            <section className="glass rounded-2xl border border-line p-6">
              <h2 className="section-title text-xl text-ink mb-4">Все версии {series.name}: сравнение</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[440px]">
                  <thead>
                    <tr className="text-left text-xs text-subtle border-b border-line">
                      <th className="py-2 pr-3 font-500">Версия</th>
                      <th className="py-2 pr-3 font-500">RTP</th>
                      <th className="py-2 pr-3 font-500">Макс. выигрыш</th>
                      <th className="py-2 font-500">Демо</th>
                    </tr>
                  </thead>
                  <tbody>
                    {series.items.map(g => (
                      <tr key={g.slug} className="border-b border-line last:border-b-0">
                        <td className="py-2.5 pr-3">
                          {g.slug === game.slug
                            ? <span className="text-ink font-600">{g.name}</span>
                            : <Link href={`/games/${g.slug}`} className="text-accent hover:underline">{g.name}</Link>}
                        </td>
                        <td className="py-2.5 pr-3 text-ink-2 tabular-nums">{g.rtp || '—'}</td>
                        <td className="py-2.5 pr-3 text-ink-2 tabular-nums">{g.maxWin || '—'}</td>
                        <td className="py-2.5 text-ink-2">{demoEmbed(g.slug) ? 'есть' : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-subtle mt-3">«—» — провайдер не публикует значение или мы не смогли его подтвердить.</p>
            </section>
          )}

          {sections.map(sec => (
            <section key={sec.h} className="glass rounded-2xl border border-line p-6">
              <h2 className="section-title text-xl text-ink mb-4">{sec.h}</h2>
              {sec.paragraphs.map((t, i) => <p key={i} className="text-muted text-sm leading-relaxed mb-3 last:mb-0">{t}</p>)}
            </section>
          ))}

          {/* Казино где доступна */}
          <div>
            <h2 className="section-title text-2xl text-ink mb-5">
              Где играть в {game.name}
            </h2>
            {casinosForGame.length > 0 ? (
              <div className="space-y-3">
                {casinosForGame.slice(0, 8).map((casino, i) => (
                  <div key={casino.slug} className="service-card p-4 flex items-center gap-4">
                    <span className="text-subtle font-700 text-sm w-6 text-center shrink-0">{i + 1}</span>
                    <BrandLogo website={casino.website} name={casino.name}
                      logo={casino.logo} logoUrl={casino.logoUrl} accentColor={casino.accentColor} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-ink font-700 text-sm" style={{ fontFamily: 'var(--font-display)' }}>{casino.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} size={10} className={j < Math.floor(casino.rating) ? 'text-amber-700 fill-amber-400' : 'text-subtle'} />
                        ))}
                        <span className="text-amber-700 text-xs font-600">{casino.rating}</span>
                      </div>
                    </div>
                    <div className="hidden sm:block shrink-0 text-right">
                      <p className="text-xs text-muted mb-0.5">Бонус</p>
                      <p className="text-sm font-600" style={{ color: casino.accentColor }}>{casino.mainBonus}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link href={`/review/${casino.slug}`} target="_blank"
                        className="text-xs py-2 px-3 rounded-xl border border-line text-muted hover:text-ink hover:border-line-strong transition-all hidden sm:block">
                        Обзор
                      </Link>
                      <a href={`/go/${casino.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                        className="btn-neon text-xs py-2 px-3">
                        Играть <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                ))}
                {casinosForGame.length > 8 && (
                  <Link href={`/providers/${game.providerSlug}`} className="inline-block text-accent hover:underline text-sm pt-1">
                    Все {casinosForGame.length} казино с играми {game.provider}
                  </Link>
                )}
              </div>
            ) : (
              <div className="glass rounded-2xl border border-line p-8 text-center">
                <p className="text-muted mb-3">Казино с этой игрой скоро появятся</p>
                <Link href="/casino" className="text-accent hover:text-accent-dark text-sm transition-colors">
                  Смотреть все казино →
                </Link>
              </div>
            )}
          </div>

          {/* FAQ */}
          {faqs.length > 0 && (
            <div>
              <h2 className="section-title text-2xl text-ink mb-5 flex items-center gap-2">
                <HelpCircle size={20} className="text-accent" /> Частые вопросы
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="glass rounded-xl border border-line p-5">
                    <h3 className="text-ink font-600 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{faq.q}</h3>
                    <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Сайдбар */}
        <div className="space-y-6">
          {/* Провайдер */}
          {provider && (
            <div className="glass rounded-2xl border border-line p-5">
              <p className="text-muted text-xs mb-3">Провайдер</p>
              <Link href={`/providers/${provider.slug}`}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <ProviderLogo slug={provider.slug} name={provider.name} fallbackIcon={provider.logo} color={provider.color} size="md" />
                <div>
                  <p className="text-ink font-700 text-sm">{provider.name}</p>
                  <p className="text-muted text-xs mt-0.5">{provider.gameCount}+ игр</p>
                </div>
              </Link>
              <div className="mt-3 flex flex-wrap gap-1">
                {provider.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded bg-paper-2 text-muted border border-line">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Другие игры провайдера */}
          {sameProvider.length > 0 && (
            <div className="glass rounded-2xl border border-line overflow-hidden">
              <div className="px-4 py-3 border-b border-line">
                <p className="text-ink font-600 text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                  Другие игры {game.provider}
                </p>
              </div>
              <div className="divide-y divide-line">
                {sameProvider.slice(0, 4).map(g => (
                  <Link key={g.slug} href={`/games/${g.slug}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-paper transition-colors group">
                    <GameLogo slug={g.slug} providerSlug={g.providerSlug} name={g.name} fallbackIcon={g.icon} color={g.color} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="text-ink-2 text-sm group-hover:text-ink transition-colors truncate">{g.name}</p>
                      <p className="text-subtle text-xs">{g.rtp ? `RTP ${g.rtp}` : g.provider}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Другие популярные игры */}
          <div className="glass rounded-2xl border border-line overflow-hidden">
            <div className="px-4 py-3 border-b border-line flex justify-between items-center">
              <p className="text-ink font-600 text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                Популярные игры
              </p>
              <Link href="/games" className="text-accent text-xs hover:text-accent-dark">Все →</Link>
            </div>
            <div className="divide-y divide-line">
              {otherGames.slice(0, 5).map(g => (
                <Link key={g.slug} href={`/games/${g.slug}`}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-paper transition-colors group">
                  <GameLogo slug={g.slug} providerSlug={g.providerSlug} name={g.name} fallbackIcon={g.icon} color={g.color} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-ink-2 text-sm group-hover:text-ink transition-colors truncate">{g.name}</p>
                    <p className="text-subtle text-xs">{[g.provider, g.rtp].filter(Boolean).join(' · ')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
