import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { Service } from '@/types'
import { BrandLogo } from '@/components/ui/BrandLogo'

interface PaymentHighlight {
  icon: string
  name: string
  speed: string
  commission: string
}

interface ServiceCardProps {
  service: Service
  rank?: number
  paymentHighlight?: PaymentHighlight
}

export function ServiceCard({ service, rank, paymentHighlight }: ServiceCardProps) {
  const features = [
    service.hasFastWithdrawal && 'быстрые выплаты',
    service.hasMobileApp && 'приложение',
    service.hasFreeSpins && 'фриспины',
    service.hasCashback && 'кэшбек',
    service.hasLiveBetting && 'ставки live',
  ].filter(Boolean) as string[]

  return (
    <article className="service-card p-5 flex flex-col">
      <div className="flex items-start gap-4">
        {rank && (
          <span className="font-display text-3xl leading-none text-subtle tabular-nums w-6 shrink-0 pt-1">{rank}</span>
        )}
        <BrandLogo
          website={service.website}
          name={service.name}
          logo={service.logo} logoUrl={service.logoUrl}
          accentColor={service.accentColor}
          size="md"
        />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl leading-tight">
              <Link href={`/review/${service.slug}`} className="hover:text-accent">{service.name}</Link>
            </h3>
            {service.badge && <span className="badge badge-featured">{service.badge}</span>}
          </div>
          <p className="text-sm text-muted mt-1">
            <span className="font-display text-base text-ink font-700 tabular-nums">{service.rating.toFixed(1)}</span>
            <span className="text-subtle"> / 5</span>
            <span className="mx-1.5 text-line-strong">·</span>
            {service.reviewCount.toLocaleString('ru-RU')} отзывов
          </p>
        </div>
      </div>

      <p className="text-sm text-muted leading-relaxed mt-4 line-clamp-2">{service.description}</p>

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t border-line pt-4">
        <div className="col-span-2">
          <dt className="text-xs text-subtle">Бонус</dt>
          <dd className="font-600 text-ink">{service.mainBonus}</dd>
        </div>
        <div>
          <dt className="text-xs text-subtle">Депозит от</dt>
          <dd className="text-ink-2">{service.minDeposit} ₽</dd>
        </div>
        <div>
          <dt className="text-xs text-subtle">Лицензия</dt>
          <dd className="text-ink-2 truncate">{service.license}</dd>
        </div>
        {paymentHighlight && (
          <div className="col-span-2">
            <dt className="text-xs text-subtle">{paymentHighlight.name}</dt>
            <dd className="text-ink-2">
              {paymentHighlight.speed}
              {paymentHighlight.commission === '0%' && ' · без комиссии'}
            </dd>
          </div>
        )}
      </dl>

      {features.length > 0 && (
        <p className="text-xs text-muted mt-3">{features.join(' · ')}</p>
      )}

      <div className="flex gap-2 mt-auto pt-5">
        <a href={service.refUrl || service.website} target="_blank" rel="nofollow sponsored noopener noreferrer"
          className="btn-neon flex-1 justify-center text-sm py-2.5">
          Получить бонус <ExternalLink size={14} />
        </a>
        <Link href={`/review/${service.slug}`} className="btn-ghost text-sm py-2.5 px-4">
          Обзор
        </Link>
      </div>
    </article>
  )
}
