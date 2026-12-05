import { services } from '@/lib/data'
import { BrandLogo } from '@/components/ui/BrandLogo'
import Link from 'next/link'

export function TopWeekWidget() {
  const topServices = [...services]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)
  return (
    <div className="glass rounded-2xl border border-line overflow-hidden">
      <div className="px-5 py-4 border-b border-line">
        <h3 className="text-ink font-700 text-base" style={{ fontFamily: 'var(--font-display)' }}>
          Топ рейтинга
        </h3>
        <p className="text-muted text-xs mt-0.5">По оценке редакции BetRank</p>
      </div>
      <div className="divide-y divide-line">
        {topServices.map((service, i) => (
          <Link key={service.slug} href={`/review/${service.slug}`} target="_blank"
            className="flex items-center gap-3 px-5 py-3 hover:bg-paper transition-colors group">
            <span className="text-base w-6 text-center shrink-0">{i + 1}</span>
            <BrandLogo website={service.website} name={service.name} logo={service.logo} logoUrl={service.logoUrl}
              accentColor={service.accentColor} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-ink text-sm font-600 truncate group-hover:text-accent transition-colors">{service.name}</p>
              <p className="text-xs truncate" style={{ color: service.accentColor }}>{service.mainBonus}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
