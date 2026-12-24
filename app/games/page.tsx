import { YEAR } from '@/lib/site'
import { GameLogo } from '@/components/ui/ProviderLogo'
import { Metadata } from 'next'
import Link from 'next/link'
import { games } from '@/lib/games'
import { Zap, Flame, Sparkles } from 'lucide-react'

export const metadata: Metadata = {
  alternates: { canonical: '/games' },
  title: `Игры казино ${YEAR}: слоты, краш-игры и live с RTP и демо`,
  description: `Каталог из ${games.length} игр казино: слоты, краш-игры и live-шоу. RTP, волатильность, максимальный выигрыш и ссылки на официальные демо.`,
}

const typeColor: Record<string, string> = {
  slot: '#a855f7', crash: '#ef4444', live: '#4ade80', card: '#f59e0b', instant: '#38bdf8',
}

const typeName: Record<string, string> = { slot: 'слот', crash: 'краш', live: 'live', card: 'карты', instant: 'быстрая' }

const TOP_RU_SLUGS = [
  'the-dog-house', 'sugar-rush', 'sugar-rush-1000', 'gates-of-olympus', 'sweet-bonanza',
  'aviator', 'mines', 'plinko', 'crazy-time', 'book-of-ra',
]

const INITIAL = 6

function dedup<T extends { slug: string }>(arr: T[]): T[] {
  const seen = new Set<string>()
  return arr.filter(g => seen.has(g.slug) ? false : (seen.add(g.slug), true))
}

function GameCard({ game }: { game: typeof games[0] }) {
  const color = typeColor[game.type] || '#a855f7'
  return (
    <Link href={`/games/${game.slug}`}
      className="service-card p-4 text-center hover:scale-105 transition-transform group relative">
      {game.isNew && (
        <span className="absolute top-1.5 right-1.5 text-xs px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 leading-none">
          NEW
        </span>
      )}
      <GameLogo slug={game.slug} providerSlug={game.providerSlug} name={game.name} color={game.color} variant="cover" className="mb-2" />
      <p className="text-ink text-xs font-600 group-hover:text-accent transition-colors truncate">{game.name}</p>
      <p className="text-muted text-xs mt-0.5 truncate">{game.provider}</p>
      <div className="flex items-center justify-center gap-1 mt-2">
        <span className="text-xs px-1.5 py-0.5 rounded"
          style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}>
          {game.rtp || typeName[game.type]}
        </span>
      </div>
    </Link>
  )
}

function GameSection({ items, initial = INITIAL }: { items: typeof games; initial?: number }) {
  const unique = dedup(items)
  const first = unique.slice(0, initial)
  const rest  = unique.slice(initial)
  return (
    <div className="mb-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {first.map(g => <GameCard key={g.slug} game={g} />)}
      </div>
      {rest.length > 0 && (
        <details className="mt-0">
          <summary className="flex justify-center mt-4 mb-4 cursor-pointer list-none">
            <span className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-accent border border-line hover:border-line-strong hover:text-accent-dark hover:bg-paper transition-all select-none">
              Показать ещё {rest.length} ↓
            </span>
          </summary>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {rest.map(g => <GameCard key={g.slug} game={g} />)}
          </div>
        </details>
      )}
    </div>
  )
}

export default function GamesPage() {
  const popular  = dedup(TOP_RU_SLUGS.map(slug => games.find(g => g.slug === slug)).filter(Boolean) as typeof games)
  const newGames = dedup(games.filter(g => g.isNew))
  const excluded = new Set([...TOP_RU_SLUGS, ...newGames.map(g => g.slug)])
  const byType = {
    crash: games.filter(g => (g.type === 'crash' || g.type === 'instant') && !excluded.has(g.slug)),
    slot:  games.filter(g => g.type === 'slot' && !excluded.has(g.slug)),
    live:  games.filter(g => g.type === 'live' && !excluded.has(g.slug)),
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">Игры</span>
      </div>

      <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Популярные игры казино</h1>
      <p className="text-muted text-lg mb-10">Слоты, краш-игры, live казино — обзоры и где играть. Хотите попробовать бесплатно? Откройте <Link href="/games/demo" className="text-accent hover:underline">бесплатные слоты без регистрации</Link>.</p>

      <div className="flex items-center gap-2 mb-5">
        <Flame size={18} className="text-orange-700" />
        <h2 className="section-title text-2xl text-ink">Топ игры</h2>
      </div>
      <GameSection items={popular} initial={10} />

      {newGames.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={18} className="text-accent" />
            <h2 className="section-title text-2xl text-ink">Новинки</h2>
          </div>
          <GameSection items={newGames} />
        </>
      )}

      <div className="flex items-center gap-2 mb-5">
        <Zap size={18} className="text-red-700" />
        <h2 className="section-title text-2xl text-ink">Краш-игры и мгновенные</h2>
      </div>
      <GameSection items={byType.crash} />

      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg"></span>
        <h2 className="section-title text-2xl text-ink">Слоты</h2>
      </div>
      <GameSection items={byType.slot} />

      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg"></span>
        <h2 className="section-title text-2xl text-ink">Live казино</h2>
      </div>
      <GameSection items={byType.live} />

      <div className="glass rounded-2xl border border-line p-6 text-center">
        <p className="text-muted mb-3">Ищете игры конкретного провайдера?</p>
        <Link href="/providers" className="btn-neon text-sm inline-flex">
          Смотреть всех провайдеров →
        </Link>
      </div>
    </div>
  )
}
