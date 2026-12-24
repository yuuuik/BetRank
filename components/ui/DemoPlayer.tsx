'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize, Play, RotateCw, X } from 'lucide-react'
import { GameLogo } from '@/components/ui/ProviderLogo'
import type { DemoEmbed } from '@/lib/demos'

interface Props {
  slug: string
  name: string
  provider: string
  providerSlug: string
  color: string
  embed: DemoEmbed
}

const PHONE = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)'

// Без allow-top-navigation и allow-popups: игра не может увести посетителя на другой сайт.
const SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-pointer-lock'

export function DemoPlayer({ slug, name, provider, providerSlug, color, embed }: Props) {
  // null — игра не запущена; phone — открыта на весь экран
  const [mode, setMode] = useState<'desktop' | 'phone' | null>(null)
  const [run, setRun] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const section = useRef<HTMLElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const playButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  const start = useCallback(() => {
    setLoaded(false)
    setMode(window.matchMedia(PHONE).matches ? 'phone' : 'desktop')
  }, [])

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setMode(null)
    // иначе повторный клик по «Играть в демо» не поменяет адрес
    if (window.location.hash === '#demo') window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
    setTimeout(() => playButton.current?.focus({ preventScroll: true }), 0)
  }, [])

  // Кнопки «Играть в демо» — обычные ссылки на #demo: работают из каталога и с этой же страницы
  useEffect(() => {
    const check = () => { if (window.location.hash === '#demo') start() }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [start])

  // Окно игры выше заставки, поэтому прокручиваем к нему после запуска
  useEffect(() => {
    if (mode === 'desktop') section.current?.scrollIntoView({ block: 'start' })
  }, [mode])

  useEffect(() => {
    if (mode !== 'phone') return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mode, close])

  const restart = () => { setLoaded(false); setRun(r => r + 1) }
  const tool = 'inline-flex items-center justify-center gap-1.5 min-w-[44px] min-h-[44px] px-2 text-sm text-white/80 hover:text-white'
  const phone = mode === 'phone'

  return (
    <section ref={section} id="demo" className="scroll-mt-20 mb-10" aria-label={`Демо ${name}`}>
      {!mode ? (
        <button ref={playButton} type="button" onClick={start}
          className="group relative block w-full overflow-hidden rounded-2xl border border-line text-left h-72 sm:h-96 bg-neutral-900">
          <span className="absolute inset-0 scale-110 blur-xl opacity-60" aria-hidden="true">
            <GameLogo slug={slug} providerSlug={providerSlug} name={name} color={color} variant="cover" className="h-full !aspect-auto" />
          </span>
          <span className="absolute inset-0 bg-black/45" />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center">
            <span className="block w-48 sm:w-72"><GameLogo slug={slug} providerSlug={providerSlug} name={name} color={color} variant="cover" /></span>
            <span className="btn-neon text-base inline-flex"><Play size={16} /> Запустить демо</span>
            <span className="text-white/85 text-sm">{name}: бесплатно, без регистрации. 18+</span>
          </span>
        </button>
      ) : (
        <div ref={box} role={phone ? 'dialog' : undefined} aria-modal={phone || undefined} aria-label={phone ? `Демо ${name}` : undefined}
          className={phone ? 'fixed inset-0 z-[100] flex flex-col bg-black' : 'flex flex-col overflow-hidden rounded-2xl bg-black'}
          style={phone ? { height: '100dvh' } : undefined}>
          <div className="flex items-center shrink-0 bg-neutral-900 pl-4 pr-1">
            <p className="flex-1 min-w-0 truncate text-sm font-600 text-white">{name} — демо</p>
            <button type="button" onClick={restart} className={tool} aria-label="Перезапустить демо" title="Перезапустить"><RotateCw size={16} /></button>
            {!phone && (
              <button type="button" onClick={() => box.current?.requestFullscreen?.().catch(() => {})} className={tool} aria-label="Открыть на весь экран" title="На весь экран"><Maximize size={16} /></button>
            )}
            <button ref={closeButton} type="button" onClick={close} className={tool} aria-label="Закрыть демо" title="Закрыть"><X size={18} /></button>
          </div>
          <div className={`relative ${phone ? 'flex-1 min-h-0' : 'w-full flex-1 min-h-[420px] h-[min(70vh,680px)]'}`}>
            {!loaded && <p className="absolute inset-0 flex items-center justify-center text-sm text-white/70" role="status">Загружаем игру…</p>}
            <iframe key={run} src={phone ? embed.mobile : embed.desktop} title={`${name} — демо от ${provider}`}
              onLoad={() => setLoaded(true)} sandbox={SANDBOX} allow="autoplay; fullscreen" allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 w-full h-full border-0" />
          </div>
        </div>
      )}
      <p className="text-xs text-muted mt-2">Игру загружает {provider}. Ставки и выигрыши в демо ненастоящие. Если игра не открылась, нажмите «Перезапустить» или попробуйте позже.</p>
    </section>
  )
}
