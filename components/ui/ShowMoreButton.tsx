'use client'

interface ShowMoreButtonProps {
  targetId: string
  total: number
  initial: number
}

export function ShowMoreButton({ targetId, total, initial }: ShowMoreButtonProps) {
  const rest = total - initial

  function toggle() {
    const el = document.getElementById(targetId)
    if (!el) return
    const isHidden = el.classList.contains('hidden')
    el.classList.toggle('hidden', !isHidden)
    const btn = el.previousElementSibling?.querySelector('[data-show-more]') as HTMLButtonElement | null
    if (btn) btn.textContent = isHidden ? 'Свернуть ↑' : `Показать ещё ${rest} ↓`
  }

  return (
    <div className="flex justify-center mb-12">
      <button
        data-show-more
        onClick={toggle}
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-600 text-accent border border-line hover:border-line-strong hover:text-accent-dark hover:bg-paper transition-all"
      >
        Показать ещё {rest} ↓
      </button>
    </div>
  )
}
