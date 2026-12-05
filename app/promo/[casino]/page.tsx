import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { promoCodes } from '@/lib/promos'
import { PromoInteractive } from './PromoInteractive'

interface Props { params: { casino: string } }

export async function generateStaticParams() {
  return promoCodes.map(p => ({ casino: p.serviceSlug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const promo = promoCodes.find(p => p.serviceSlug === params.casino)
  if (!promo) return {}
  return {
    title: `Промокод ${promo.serviceName} 2026 — ${promo.title}`,
    description: `Промокод ${promo.serviceName} ${promo.code}: ${promo.title}. Вейджер ${promo.wagering}, как активировать при регистрации и условия отыгрыша.`,
    alternates: { canonical: `/promo/${params.casino}` },
  }
}

export default function PromoPage({ params }: Props) {
  const promo = promoCodes.find(p => p.serviceSlug === params.casino)
  if (!promo) notFound()

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Промокоды', path: '/promo' }, { name: `Промокод ${promo.serviceName}`, path: `/promo/${promo.serviceSlug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Offer',
        name: `Промокод ${promo.serviceName} — ${promo.title}`,
        description: promo.description,
        url: `https://betrank.vercel.app/promo/${params.casino}`,
        validThrough: promo.validUntil,
        category: promo.type,
      }) }} />
      <PromoInteractive casino={params.casino} />
    </>
  )
}
