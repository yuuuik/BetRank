import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { games, getGameBySlug } from '@/lib/games'
import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { GameLogo, ProviderLogo } from '@/components/ui/ProviderLogo'
import { ChevronRight, HelpCircle, ExternalLink, Star, Zap, TrendingUp } from 'lucide-react'
import { providers } from '@/lib/providers'
import { buildGameSections } from '@/lib/gameContent'
import { YEAR, withYear } from '@/lib/site'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return games.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = getGameBySlug(params.slug)
  if (!game) return {}
  const metaDesc = withYear(game.metaDesc)
  const description = metaDesc.length < 110
    ? `${metaDesc} Правила, демо-режим и казино, где играть на деньги.`
    : metaDesc
  return {
    // если у разных провайдеров игра с одинаковым названием — добавляем провайдера в title
    title: games.filter(g => g.name === game.name).length > 1
      ? `${game.name} (${game.provider}) — играть онлайн ${YEAR}`
      : `${game.name} — играть онлайн ${YEAR}`,
    description,
    alternates: { canonical: `/games/${params.slug}` },
    openGraph: {
      type: 'article', locale: 'ru_RU', siteName: 'BetRank', url: './',
      title: `${game.name} — играть онлайн`, description,
      images: [{ url: `/img/games/${game.slug}.webp`, width: 400, height: 225, alt: game.name }],
    },
  }
}

const typeLabel: Record<string, string> = { slot: 'Слот', crash: 'Краш-игра', live: 'Live казино', card: 'Карточная', instant: 'Мгновенная' }
const volLabel: Record<string, string> = { low: 'Низкая', medium: 'Средняя', high: 'Высокая', 'very-high': 'Очень высокая' }
const volColor: Record<string, string> = { low: '#4ade80', medium: '#f59e0b', high: '#f97316', 'very-high': '#ef4444' }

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

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Игры', path: '/games' }, { name: game.name, path: `/games/${game.slug}` }]} />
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
              <h1 className="section-title text-3xl md:text-4xl text-ink">{game.name}</h1>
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
          </div>

          {/* Статы */}
          <div className="glass rounded-xl p-4 border border-line shrink-0 grid grid-cols-2 gap-3 min-w-48">
            <div className="text-center">
              <p className="text-muted text-xs mb-1">RTP</p>
              <p className="text-ink font-800 text-xl" style={{ fontFamily: 'var(--font-display)' }}>{game.rtp}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Макс. выигрыш</p>
              <p className="font-700 text-base" style={{ color: game.color, fontFamily: 'var(--font-display)' }}>{game.maxWin}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Волатильность</p>
              <p className="text-xs font-600" style={{ color: volColor[game.volatility] }}>{volLabel[game.volatility]}</p>
            </div>
            <div className="text-center">
              <p className="text-muted text-xs mb-1">Мин. ставка</p>
              <p className="text-ink-2 text-sm font-600">{game.minBet}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Основной контент */}
        <div className="lg:col-span-2 space-y-8">
          {/* Описание */}
          <div className="glass rounded-2xl border border-line p-6">
            <h2 className="section-title text-xl text-ink mb-4">Об игре {game.name}</h2>
            <p className="text-muted text-sm leading-relaxed whitespace-pre-line">{game.longDesc}</p>
          </div>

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
                {casinosForGame.map((casino, i) => (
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
          {game.faqs.length > 0 && (
            <div>
              <h2 className="section-title text-2xl text-ink mb-5 flex items-center gap-2">
                <HelpCircle size={20} className="text-accent" /> Частые вопросы
              </h2>
              <div className="space-y-3">
                {game.faqs.map((faq, i) => (
                  <div key={i} className="glass rounded-xl border border-line p-5">
                    <p className="text-ink font-600 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{faq.q}</p>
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
                      <p className="text-subtle text-xs">RTP {g.rtp}</p>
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
                    <p className="text-subtle text-xs">{g.provider} · {g.rtp}</p>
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
