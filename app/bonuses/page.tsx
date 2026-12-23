import { YEAR } from '@/lib/site'
import { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/lib/data'
import { BonusesClient } from './BonusesClient'

export const metadata: Metadata = {
  alternates: { canonical: '/bonuses' },
  title: `Лучшие бонусы казино ${YEAR}`,
  description: 'Все актуальные бонусы онлайн-казино: бонусы на депозит, фриспины, кэшбек, бездепозитные бонусы. Сравните и выберите лучшее предложение.',
}

export default function BonusesPage() {
  const allBonuses = [...services].sort((a, b) => b.rating - a.rating).flatMap(s => s.bonuses.map(b => ({ ...b, service: s })))

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="flex items-center gap-2 text-sm text-muted mb-4">
          <Link href="/" className="hover:text-ink">Главная</Link>
          <span>/</span>
          <span className="text-ink-2">Бонусы</span>
        </div>
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Лучшие бонусы {YEAR}</h1>
        <p className="text-muted text-lg max-w-2xl">Все актуальные бонусные предложения от проверенных казино. Обновляется ежедневно.</p>
      </div>

      <BonusesClient allBonuses={allBonuses} />
    </div>
  )
}
