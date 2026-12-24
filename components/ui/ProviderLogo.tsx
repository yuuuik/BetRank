import { GAME_IMAGES, PROVIDER_IMAGES } from '@/lib/images'

type Size = 'xs' | 'sm' | 'md' | 'lg'

// Картинки лежат в public/img/* (WebP), список — в lib/images.ts.
// Если картинки нет, показываем инициалы, а не эмодзи.
function initials(name: string) {
  return name.replace(/[^A-Za-zА-Яа-я0-9 ]/g, ' ').trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

// ─── ProviderLogo ───────────────────────────────────────────────────────────
interface ProviderLogoProps {
  slug: string
  name: string
  fallbackIcon?: string
  color: string
  size?: Size
  icon?: string
}

const PROVIDER_PX: Record<Size, number> = { xs: 28, sm: 36, md: 48, lg: 64 }

export function ProviderLogo({ slug, name, color, size = 'md' }: ProviderLogoProps) {
  const px = PROVIDER_PX[size]
  const hasImg = PROVIDER_IMAGES.has(slug)
  return (
    <span
      className="inline-flex items-center justify-center shrink-0 overflow-hidden bg-white border border-line"
      style={{ width: px, height: px, minWidth: px, borderRadius: size === 'xs' ? 4 : 6 }}
    >
      {hasImg ? (
        <img src={`/img/providers/${slug}.webp`} alt={`${name} логотип`} width={px} height={px}
          loading="lazy" decoding="async" className="w-full h-full object-contain" />
      ) : (
        <span style={{ color, fontSize: px * 0.36, fontWeight: 700 }}>{initials(name)}</span>
      )}
    </span>
  )
}

// ─── GameLogo ───────────────────────────────────────────────────────────────
interface GameLogoProps {
  slug: string
  providerSlug: string
  name: string
  fallbackIcon?: string
  color: string
  size?: Size
  /** cover — прямоугольная обложка 16:9 вместо квадратной иконки */
  variant?: 'square' | 'cover'
  /** eager — для картинки на первом экране, остальные грузятся по мере прокрутки */
  eager?: boolean
  className?: string
}

const GAME_PX: Record<Size, number> = { xs: 28, sm: 40, md: 56, lg: 80 }

export function GameLogo({ slug, name, color, size = 'md', variant = 'square', eager = false, className = '' }: GameLogoProps) {
  const hasImg = GAME_IMAGES.has(slug)
  const src = `/img/games/${slug}.webp`

  if (variant === 'cover') {
    return (
      <span className={`block relative w-full aspect-[16/9] overflow-hidden rounded-md bg-paper-2 ${className}`} style={{ containerType: 'inline-size' }}>
        {hasImg ? (
          <img src={src} alt={`${name} — слот`} width={400} height={225} loading={eager ? 'eager' : 'lazy'} decoding="async"
            className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <span className="absolute inset-0 flex items-center text-left text-white font-700 leading-tight"
            style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${color} 70%, #000), color-mix(in srgb, ${color} 35%, #000))`, fontSize: '10cqw', padding: '0 7cqw' }}>{name}</span>
        )}
      </span>
    )
  }

  const px = GAME_PX[size]
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-paper-2 ${className}`}
      style={{ width: px, height: px, minWidth: px, borderRadius: size === 'xs' ? 4 : 6 }}
    >
      {hasImg ? (
        <img src={src} alt={`${name} — слот`} width={px} height={px} loading={eager ? 'eager' : 'lazy'} decoding="async"
          className="w-full h-full object-cover" />
      ) : (
        <span className="w-full h-full flex items-center justify-center text-white"
          style={{ background: `color-mix(in srgb, ${color} 60%, #000)`, fontSize: px * 0.34, fontWeight: 700 }}>{initials(name)}</span>
      )}
    </span>
  )
}
