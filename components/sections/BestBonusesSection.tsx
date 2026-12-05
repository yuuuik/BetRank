import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function BestBonusesSection() {
  const topServices = [...services].sort((a, b) => b.rating - a.rating).slice(0, 4)

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-6 border-b border-ink pb-3">
          <h2 className="section-title text-2xl md:text-3xl">Бонусы, которые стоит взять</h2>
          <Link href="/bonuses" className="hidden sm:flex items-center gap-1 text-sm text-accent hover:text-accent-dark">
            Все бонусы <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-md overflow-hidden">
          {topServices.map(service => {
            const wager = service.bonuses.find(b => b.type === 'deposit' || b.type === 'registration')?.wagering
            return (
              <div key={service.slug} className="bg-surface p-5 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <BrandLogo website={service.website} name={service.name} logo={service.logo} logoUrl={service.logoUrl} accentColor={service.accentColor} size="sm" />
                  <div>
                    <Link href={`/review/${service.slug}`} className="font-600 text-ink hover:text-accent">{service.name}</Link>
                    <p className="text-xs text-subtle tabular-nums">{service.rating.toFixed(1)} / 5</p>
                  </div>
                </div>
                <p className="font-display text-lg leading-snug text-ink mb-1">{service.mainBonus}</p>
                {wager && <p className="text-xs text-muted mb-4">Вейджер {wager}</p>}
                <a href={service.refUrl || service.website} target="_blank" rel="nofollow sponsored noopener noreferrer"
                  className="btn-ghost w-full justify-center text-sm py-2 mt-auto">
                  Получить бонус
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
