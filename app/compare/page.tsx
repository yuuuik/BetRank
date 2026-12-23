'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { services } from '@/lib/data'
import { comparePairs } from '@/lib/compare'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Search, ArrowLeftRight, X, ChevronRight, Star, Check, Minus } from 'lucide-react'

// Все поля для сравнения
function CompareTable({ a, b }: { a: typeof services[0]; b: typeof services[0] }) {
  const rows = [
    { label: 'Рейтинг BetRank', va: `${a.rating} / 5`, vb: `${b.rating} / 5`, better: a.rating > b.rating ? 'a' : b.rating > a.rating ? 'b' : 'eq' },
    { label: 'Год основания', va: String(a.founded), vb: String(b.founded), better: a.founded < b.founded ? 'a' : b.founded < a.founded ? 'b' : 'eq' },
    { label: 'Лицензия', va: a.license, vb: b.license, better: 'eq' },
    { label: 'Мин. депозит', va: `${a.minDeposit} ₽`, vb: `${b.minDeposit} ₽`, better: a.minDeposit < b.minDeposit ? 'a' : b.minDeposit < a.minDeposit ? 'b' : 'eq' },
    { label: 'Главный бонус', va: a.mainBonus, vb: b.mainBonus, better: 'eq' },
    { label: 'Мобильное приложение', va: a.hasMobileApp, vb: b.hasMobileApp, bool: true, better: (a.hasMobileApp && !b.hasMobileApp) ? 'a' : (!a.hasMobileApp && b.hasMobileApp) ? 'b' : 'eq' },
    { label: 'Быстрый вывод', va: a.hasFastWithdrawal, vb: b.hasFastWithdrawal, bool: true, better: (a.hasFastWithdrawal && !b.hasFastWithdrawal) ? 'a' : (!a.hasFastWithdrawal && b.hasFastWithdrawal) ? 'b' : 'eq' },
    { label: 'Фриспины', va: a.hasFreeSpins, vb: b.hasFreeSpins, bool: true, better: (a.hasFreeSpins && !b.hasFreeSpins) ? 'a' : (!a.hasFreeSpins && b.hasFreeSpins) ? 'b' : 'eq' },
    { label: 'Кэшбек', va: a.hasCashback, vb: b.hasCashback, bool: true, better: (a.hasCashback && !b.hasCashback) ? 'a' : (!a.hasCashback && b.hasCashback) ? 'b' : 'eq' },
    { label: 'Бонус без депозита', va: a.hasRegistrationBonus, vb: b.hasRegistrationBonus, bool: true, better: (a.hasRegistrationBonus && !b.hasRegistrationBonus) ? 'a' : (!a.hasRegistrationBonus && b.hasRegistrationBonus) ? 'b' : 'eq' },
  ]

  const scoreA = rows.filter(r => r.better === 'a').length
  const scoreB = rows.filter(r => r.better === 'b').length

  return (
    <div>
      {/* Счёт */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="glass rounded-2xl border p-4 text-center" style={{ borderColor: a.accentColor + '40' }}>
          <p className="text-3xl font-800 mb-1" style={{ color: a.accentColor, fontFamily: 'var(--font-display)' }}>{scoreA}</p>
          <p className="text-muted text-xs">преимуществ</p>
          <p className="text-ink text-sm font-600 mt-1">{a.name}</p>
        </div>
        <div className="glass rounded-2xl border border-line p-4 text-center flex flex-col items-center justify-center">
          <ArrowLeftRight size={20} className="text-muted mb-1" />
          <p className="text-muted text-xs">vs</p>
        </div>
        <div className="glass rounded-2xl border p-4 text-center" style={{ borderColor: b.accentColor + '40' }}>
          <p className="text-3xl font-800 mb-1" style={{ color: b.accentColor, fontFamily: 'var(--font-display)' }}>{scoreB}</p>
          <p className="text-muted text-xs">преимуществ</p>
          <p className="text-ink text-sm font-600 mt-1">{b.name}</p>
        </div>
      </div>

      {/* Таблица */}
      <div className="glass rounded-2xl border border-line overflow-hidden">
        <div className="grid grid-cols-3 border-b border-line">
          <div className="p-3 border-r border-line" />
          <div className="p-3 flex items-center justify-center border-r border-line">
            <BrandLogo website={a.website} name={a.name} logo={a.logo} logoUrl={a.logoUrl} accentColor={a.accentColor} size="sm" />
            <span className="text-ink text-sm font-700 ml-2 hidden sm:inline" style={{ fontFamily: 'var(--font-display)' }}>{a.name}</span>
          </div>
          <div className="p-3 flex items-center justify-center">
            <BrandLogo website={b.website} name={b.name} logo={b.logo} logoUrl={b.logoUrl} accentColor={b.accentColor} size="sm" />
            <span className="text-ink text-sm font-700 ml-2 hidden sm:inline" style={{ fontFamily: 'var(--font-display)' }}>{b.name}</span>
          </div>
        </div>
        {rows.map((row, i) => (
          <div key={i} className={`grid grid-cols-3 border-b border-line last:border-0 ${i % 2 === 0 ? '' : 'bg-white/[0.01]'}`}>
            <div className="p-3 border-r border-line flex items-center">
              <span className="text-muted text-xs">{row.label}</span>
            </div>
            <div className={`p-3 border-r border-line flex items-center justify-center ${row.better === 'a' ? 'bg-green-50' : ''}`}>
              {row.bool !== undefined ? (
                row.va ? <Check size={16} className="text-green-700" /> : <Minus size={16} className="text-subtle" />
              ) : (
                <span className={`text-xs text-center leading-snug ${row.better === 'a' ? 'text-green-700 font-600' : 'text-muted'}`}>
                  {row.va as string}
                </span>
              )}
            </div>
            <div className={`p-3 flex items-center justify-center ${row.better === 'b' ? 'bg-green-50' : ''}`}>
              {row.bool !== undefined ? (
                row.vb ? <Check size={16} className="text-green-700" /> : <Minus size={16} className="text-subtle" />
              ) : (
                <span className={`text-xs text-center leading-snug ${row.better === 'b' ? 'text-green-700 font-600' : 'text-muted'}`}>
                  {row.vb as string}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Вывод */}
      <div className="mt-4 glass rounded-2xl border border-line p-5">
        <p className="text-ink font-700 text-base mb-2" style={{ fontFamily: 'var(--font-display)' }}>
          {scoreA > scoreB ? `${a.name} выигрывает по ${scoreA} из ${rows.length} критериев` :
           scoreB > scoreA ? `${b.name} выигрывает по ${scoreB} из ${rows.length} критериев` :
           'Ничья — оба сервиса равны по основным критериям'}
        </p>
        <p className="text-muted text-sm">
          {scoreA > scoreB
            ? `${a.name} предпочтительнее по рейтингу и условиям. ${b.name} может быть лучше для конкретных задач.`
            : scoreB > scoreA
            ? `${b.name} предпочтительнее по рейтингу и условиям. ${a.name} может быть лучше для конкретных задач.`
            : `Оба сервиса примерно одинаковы. Рекомендуем прочитать полные обзоры.`}
        </p>
        <div className="flex gap-3 mt-4">
          <Link href={`/review/${a.slug}`} target="_blank"
            className="flex-1 btn-neon text-xs py-2 justify-center">
            Обзор {a.name}
          </Link>
          <Link href={`/review/${b.slug}`} target="_blank"
            className="flex-1 btn-neon text-xs py-2 justify-center">
            Обзор {b.name}
          </Link>
        </div>
      </div>
    </div>
  )
}

function ServicePicker({
  label,
  selected,
  onSelect,
  exclude,
  accentColor,
}: {
  label: string
  selected: typeof services[0] | null
  onSelect: (s: typeof services[0]) => void
  exclude?: string
  accentColor: string
}) {
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return [...services]
      .sort((a, b) => b.rating - a.rating)
      .filter(s => s.slug !== exclude)
      .filter(s => !q || s.name.toLowerCase().includes(q) || s.slug.includes(q))
      .slice(0, 20)
  }, [search, exclude])

  return (
    <div className="flex-1 min-w-0">
      <p className="text-muted text-xs mb-2 font-500">{label}</p>
      {selected ? (
        <div className="glass rounded-2xl border p-4 flex items-center gap-3 relative"
          style={{ borderColor: selected.accentColor + '50' }}>
          <BrandLogo key={selected.slug} website={selected.website} name={selected.name} logo={selected.logo} logoUrl={selected.logoUrl} accentColor={selected.accentColor} size="md" />
          <div className="flex-1 min-w-0">
            <p className="text-ink font-700 text-sm truncate" style={{ fontFamily: 'var(--font-display)' }}>{selected.name}</p>
            <p className="text-muted text-xs truncate">{selected.mainBonus}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Star size={10} className="text-amber-700 fill-amber-400" />
              <span className="text-amber-700 text-xs">{selected.rating}</span>
            </div>
          </div>
          <button onClick={() => onSelect(selected)}
            className="absolute top-2 right-2 p-1 text-muted hover:text-ink rounded-lg hover:bg-paper transition-all">
            <X size={14} />
          </button>
          <button onClick={() => { setOpen(true); setSearch('') }}
            className="text-accent text-xs hover:text-accent-dark transition-colors shrink-0">
            Изменить
          </button>
        </div>
      ) : (
        <button onClick={() => setOpen(true)}
          className="w-full glass rounded-2xl border-2 border-dashed border-line hover:border-line-strong p-6 text-center transition-all group">
          <div className="w-10 h-10 rounded-xl border-2 border-dashed border-line group-hover:border-line-strong flex items-center justify-center mx-auto mb-2 transition-all">
            <span className="text-xl">+</span>
          </div>
          <p className="text-muted text-sm group-hover:text-ink transition-colors">Выбрать {label.toLowerCase()}</p>
        </button>
      )}

      {/* Поиск и список */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="glass rounded-2xl border border-line w-full max-w-md shadow-2xl shadow-ink/5 overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b border-line">
              <Search size={16} className="text-muted shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Поиск казино..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-ink text-sm outline-none placeholder:text-subtle"
              />
              <button onClick={() => setOpen(false)} className="text-muted hover:text-ink transition-colors">
                <X size={16} />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-line">
              {filtered.map(s => (
                <button key={s.slug} onClick={() => { onSelect(s); setOpen(false); setSearch('') }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-paper transition-colors text-left group">
                  <BrandLogo website={s.website} name={s.name} logo={s.logo} logoUrl={s.logoUrl} accentColor={s.accentColor} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-ink text-sm font-600 truncate group-hover:text-accent transition-colors">
                      {s.name}
                    </p>
                    <p className="text-muted text-xs truncate">{s.mainBonus}</p>
                  </div>
                  <div className="flex flex-col items-end gap-0.5 shrink-0">
                    <span className="text-amber-700 text-xs font-600"></span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      s.type === 'casino' ? 'text-accent bg-accent-soft'
                      : s.type === 'betting' ? 'text-blue-700 bg-blue-50'
                      : 'text-green-700 bg-green-50'
                    }`}>
                      {s.type === 'casino' ? 'Казино' : s.type === 'betting' ? 'БК' : 'Казино+БК'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ComparePage() {
  const [serviceA, setServiceA] = useState<typeof services[0] | null>(null)
  const [serviceB, setServiceB] = useState<typeof services[0] | null>(null)

  const handleSelectA = (s: typeof services[0]) => {
    if (serviceA?.slug === s.slug) { setServiceA(null); return }
    setServiceA(s)
  }
  const handleSelectB = (s: typeof services[0]) => {
    if (serviceB?.slug === s.slug) { setServiceB(null); return }
    setServiceB(s)
  }

  // Популярные пары для быстрого старта
  const quickPairs = [
    ['1win', 'vavada'], ['jozz', 'joycasino'], ['stake', 'rox'],
    ['playfortuna', 'booi'], ['starda', 'monro'],
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center gap-1.5 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <ChevronRight size={13} />
        <span className="text-ink-2">Сравнение</span>
      </div>

      <div className="mb-8">
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">
          Сравнение онлайн-казино
        </h1>
        <p className="text-muted text-lg">
          Выберите два казино, чтобы сравнить бонусы, вейджер, кассу и лимиты
        </p>
      </div>

      {/* Быстрые пары */}
      {!serviceA && !serviceB && (
        <div className="mb-8">
          <p className="text-muted text-sm mb-3">Популярные сравнения:</p>
          <div className="flex flex-wrap gap-2">
            {quickPairs.map(([slugA, slugB]) => {
              const a = services.find(s => s.slug === slugA)
              const b = services.find(s => s.slug === slugB)
              if (!a || !b) return null
              return (
                <button key={`${slugA}-${slugB}`}
                  onClick={() => { setServiceA(a); setServiceB(b) }}
                  className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-line hover:border-line-strong text-sm text-ink-2 hover:text-ink transition-all">
                  <img src={a.logoUrl} alt="" width={20} height={20} className="rounded" />
                  <span className="text-muted text-xs">{a.name}</span>
                  <ArrowLeftRight size={12} className="text-subtle" />
                  <span className="text-muted text-xs">{b.name}</span>
                  <img src={b.logoUrl} alt="" width={20} height={20} className="rounded" />
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Пикеры */}
      <div className="flex gap-4 items-start mb-8">
        <ServicePicker
          label="Первый сервис"
          selected={serviceA}
          onSelect={handleSelectA}
          exclude={serviceB?.slug}
          accentColor="#a855f7"
        />
        <div className="flex items-center justify-center mt-8 shrink-0">
          <div className="w-10 h-10 rounded-full glass border border-line flex items-center justify-center">
            <ArrowLeftRight size={16} className="text-muted" />
          </div>
        </div>
        <ServicePicker
          label="Второй сервис"
          selected={serviceB}
          onSelect={handleSelectB}
          exclude={serviceA?.slug}
          accentColor="#38bdf8"
        />
      </div>

      {/* Таблица сравнения */}
      {serviceA && serviceB ? (
        <CompareTable a={serviceA} b={serviceB} />
      ) : (
        <div className="glass rounded-2xl border border-line p-10 text-center">
          <p className="text-ink font-700 text-xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Выберите два сервиса для сравнения
          </p>
          <p className="text-muted text-sm">
            Нажмите на карточки выше чтобы выбрать казино
          </p>
        </div>
      )}

      {/* Готовые сравнения: ссылки на отдельные страницы */}
      <section className="mt-10">
        <h2 className="section-title text-xl text-ink mb-4">Подробные сравнения казино</h2>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {comparePairs.map(pair => (
            <li key={pair}>
              <Link href={`/compare/${pair}`} className="text-accent hover:underline">
                {pair.split('-vs-').map(slug => services.find(s => s.slug === slug)!.name).join(' или ')}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
