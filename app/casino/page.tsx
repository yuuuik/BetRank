import { YEAR } from '@/lib/site'
import { Metadata } from 'next'
import Link from 'next/link'
import { FilteredCatalog } from '@/components/filters/FilteredCatalog'
import { getCasinos } from '@/lib/data'

export const metadata: Metadata = {
  alternates: { canonical: '/casino' },
  title: `Лучшие онлайн-казино ${YEAR} — Рейтинг и обзоры`,
  description: 'Топ онлайн-казино с лицензией: обзоры, бонусы, отзывы. Сравните казино по бонусам, выплатам и надёжности. Только проверенные платформы.',
}

const criteria = [
  { title: 'Лицензия', desc: 'есть ли действующая лицензия и кто её выдал.' },
  { title: 'Бонусы', desc: 'размер бонуса, вейджер и реальные условия отыгрыша.' },
  { title: 'Выплаты', desc: 'скорость и лимиты вывода, требования к верификации.' },
  { title: 'Платежи', desc: 'СБП, карта МИР, ЮMoney, криптовалюта.' },
  { title: 'Мобильная версия', desc: 'приложение или удобный адаптивный сайт.' },
  { title: 'Поддержка', desc: 'live-чат на русском, скорость и качество ответов.' },
]

export default function CasinoPage() {
  const casinos = getCasinos()
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 lg:py-8">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">Казино</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl md:text-[1.9rem] mb-2">Лучшие онлайн-казино {YEAR}</h1>
        <p className="text-muted text-sm max-w-3xl">{casinos.length} казино с лицензией, которые принимают игроков из России. Используйте поиск и фильтры, чтобы подобрать казино по бонусу и способу оплаты.</p>
      </div>

      <FilteredCatalog services={casinos} showRanks hideTypeFilter />

      <section className="prose-editorial mt-12 max-w-3xl text-ink-2">
        <h2 className="text-xl mb-3">По каким критериям мы оцениваем казино</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          {criteria.map(c => (
            <li key={c.title}><strong className="text-ink">{c.title}</strong> — {c.desc}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
