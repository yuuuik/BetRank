'use client'
import { useState } from 'react'

const num = (s: string) => {
  const n = parseFloat(s.replace(/\s/g, '').replace(',', '.'))
  return Number.isFinite(n) && n > 0 ? n : 0
}
const fmt = (n: number) => Math.round(n).toLocaleString('ru-RU')

export function WagerCalculator() {
  const [bonus, setBonus] = useState('5000')
  const [deposit, setDeposit] = useState('5000')
  const [wager, setWager] = useState('40')
  const [bet, setBet] = useState('50')
  const [rtp, setRtp] = useState('96')
  const [withDeposit, setWithDeposit] = useState(false)

  const turnover = (num(bonus) + (withDeposit ? num(deposit) : 0)) * num(wager)
  const spins = num(bet) ? Math.ceil(turnover / num(bet)) : 0
  const loss = turnover * Math.max(0, 100 - num(rtp)) / 100

  const field = (id: string, label: string, value: string, set: (v: string) => void) => (
    <div>
      <label htmlFor={id} className="block text-sm text-ink-2 mb-1.5">{label}</label>
      <input id={id} inputMode="decimal" value={value} onChange={e => set(e.target.value)}
        className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base text-ink tabular-nums focus:outline-none focus:ring-2 focus:ring-accent" />
    </div>
  )

  return (
    <section className="service-card p-6 md:p-8 mb-8" aria-labelledby="wager-calc">
      <h2 id="wager-calc" className="section-title text-2xl text-ink mb-4">Калькулятор вейджера</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field('wc-bonus', 'Бонус или выигрыш с фриспинов, ₽', bonus, setBonus)}
        {field('wc-wager', 'Вейджер, x', wager, setWager)}
        {field('wc-bet', 'Ставка за спин, ₽', bet, setBet)}
        {field('wc-rtp', 'RTP слота, %', rtp, setRtp)}
        {withDeposit && field('wc-deposit', 'Депозит, ₽', deposit, setDeposit)}
      </div>
      <label className="flex items-center gap-2 text-sm text-ink-2 mt-4 min-h-[44px] cursor-pointer">
        <input type="checkbox" checked={withDeposit} onChange={e => setWithDeposit(e.target.checked)} className="w-4 h-4" />
        Вейджер начисляется на бонус и депозит
      </label>
      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-5 border-t border-line" aria-live="polite">
        <div><dt className="text-xs text-muted mb-1">Нужно сделать ставок</dt><dd className="text-xl font-700 text-ink tabular-nums">{fmt(turnover)} ₽</dd></div>
        <div><dt className="text-xs text-muted mb-1">Количество спинов</dt><dd className="text-xl font-700 text-ink tabular-nums">{fmt(spins)}</dd></div>
        <div><dt className="text-xs text-muted mb-1">Средние потери за отыгрыш</dt><dd className="text-xl font-700 text-ink tabular-nums">{fmt(loss)} ₽</dd></div>
      </dl>
      <p className="text-xs text-subtle mt-4">Средние потери — сумма ставок × (100% − RTP). Реальный результат одной сессии может сильно отличаться.</p>
    </section>
  )
}
