import { plural } from '@/lib/reviewContent'
import { YEAR } from '@/lib/site'
import { Metadata } from 'next'
import Link from 'next/link'
import { providers } from '@/lib/providers'
import { games } from '@/lib/games'
import { ProviderLogo, GameLogo } from '@/components/ui/ProviderLogo'

export const metadata: Metadata = {
  alternates: { canonical: '/providers' },
  title: `Провайдеры казино ${YEAR}: Pragmatic Play, Evolution, Spribe`,
  description: 'Все провайдеры казино-игр: Pragmatic Play, Evolution Gaming, Spribe, NetEnt. Игры провайдеров и казино где играть.',
}

export default function ProvidersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">Провайдеры</span>
      </div>

      <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Провайдеры игр</h1>
      <p className="text-muted text-lg mb-10">
        {providers.length} {plural(providers.length, 'провайдер', 'провайдера', 'провайдеров')} · {games.length} {plural(games.length, 'игра', 'игры', 'игр')} в каталоге
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {providers.map(provider => {
          const provGames = games.filter(g => g.providerSlug === provider.slug)
          return (
            <Link key={provider.slug} href={`/providers/${provider.slug}`}
              className="service-card p-5 hover:scale-[1.02] transition-transform group">
              {/* Лого */}
              <div className="flex items-center gap-3 mb-4">
                <ProviderLogo
                  slug={provider.slug}
                  name={provider.name}
                  fallbackIcon={provider.logo}
                  color={provider.color}
                  size="md"
                />
                <div>
                  <h2 className="text-ink font-700 text-base group-hover:text-accent transition-colors"
                    style={{ fontFamily: 'var(--font-display)' }}>
                    {provider.name}
                  </h2>
                  <p className="text-muted text-xs mt-0.5">{provider.country} · {provider.founded}</p>
                </div>
              </div>

              <p className="text-muted text-sm leading-snug mb-4 line-clamp-2">{provider.description}</p>

              {/* Теги */}
              <div className="flex flex-wrap gap-1 mb-4">
                {provider.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded bg-paper-2 text-muted border border-line">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Игры превью */}
              {provGames.length > 0 && (
                <div className="flex items-center gap-1.5 mt-2 pt-3 border-t border-line">
                  {provGames.slice(0, 4).map(g => (
                    <GameLogo key={g.slug} slug={g.slug} providerSlug={g.providerSlug} name={g.name} color={g.color} size="sm" />
                  ))}
                  {provGames.length > 4 && (
                    <span className="text-xs text-muted ml-1">+{provGames.length - 4}</span>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-subtle">{provider.gameCount}+ игр</span>
                <span className="text-accent text-xs group-hover:text-accent">Смотреть →</span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
