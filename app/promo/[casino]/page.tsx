import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ExternalLink } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { promoCodes } from '@/lib/promos'
import { services, getBySlug } from '@/lib/data'
import { RATING_UPDATED_AT, YEAR, formatRuDate } from '@/lib/site'

// Страница «Промокод <казино>». Рабочих промокодов сейчас нет, поэтому страница честно
// это говорит и показывает бонусы казино, которые доступны без кода (данные из lib/data.ts).

interface Props { params: { casino: string } }

const bonusTypeLabel: Record<string, string> = {
  deposit: 'На депозит', freespins: 'Фриспины', cashback: 'Кэшбек', registration: 'За регистрацию', reload: 'Релоад',
}

export async function generateStaticParams() {
  return promoCodes.map(p => ({ casino: p.serviceSlug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const svc = getBySlug(params.casino)
  if (!svc) return {}
  const wager = svc.bonuses[0]?.wagering
  return {
    title: `Промокод ${svc.name} ${YEAR} — есть ли рабочий код`,
    description: `Есть ли рабочий промокод ${svc.name}? Какие бонусы доступны без кода: ${svc.mainBonus}${wager ? `, вейджер ${wager}` : ''}. Как получить бонус.`,
    alternates: { canonical: `/promo/${params.casino}` },
  }
}

export default function PromoPage({ params }: Props) {
  const svc = getBySlug(params.casino)
  if (!svc || !promoCodes.some(p => p.serviceSlug === params.casino)) notFound()

  const faq = [
    {
      q: `Есть ли рабочий промокод ${svc.name}?`,
      a: `На ${formatRuDate(RATING_UPDATED_AT)} действующих публичных промокодов ${svc.name} мы не нашли. Приветственный бонус (${svc.mainBonus}) доступен без кода — при регистрации и первом депозите.`,
    },
    {
      q: `Можно ли верить промокодам ${svc.name} на других сайтах?`,
      a: 'Многие сайты публикуют выдуманные или давно истёкшие коды. Проверяйте условия бонуса в разделе «Бонусы» или «Акции» на официальном сайте казино и не передавайте никому данные аккаунта.',
    },
  ]

  const others = services
    .filter(s => s.slug !== svc.slug && promoCodes.some(p => p.serviceSlug === s.slug))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Промокоды', path: '/promo' }, { name: `Промокод ${svc.name}`, path: `/promo/${svc.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />

      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <Link href="/promo" className="hover:text-ink">Промокоды</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">{svc.name}</span>
      </nav>

      <div className="flex items-start gap-4 mb-6">
        <BrandLogo website={svc.website} name={svc.name} logo={svc.logo} logoUrl={svc.logoUrl} accentColor={svc.accentColor} size="lg" />
        <div>
          <h1 className="text-2xl md:text-[2rem] mb-2">Промокод {svc.name} {YEAR}</h1>
          <p className="text-xs text-subtle">Проверено {formatRuDate(RATING_UPDATED_AT)}</p>
        </div>
      </div>

      <div className="bg-surface border border-line rounded-lg p-5 mb-8">
        <p className="text-ink font-600 mb-1">Рабочего промокода сейчас нет</p>
        <p className="text-sm text-muted mb-4">
          Действующих публичных кодов {svc.name} мы не нашли. Бонусы ниже доступны без промокода —
          достаточно зарегистрироваться и выполнить условия.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <a href={`/go/${svc.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
            className="btn-neon justify-center">
            Перейти в {svc.name} <ExternalLink size={15} />
          </a>
          <Link href={`/review/${svc.slug}`} className="text-sm text-accent hover:underline">Читать обзор {svc.name}</Link>
        </div>
      </div>

      <h2 className="text-xl mb-3">Бонусы {svc.name} без промокода</h2>
      <div className="bg-surface border border-line rounded-lg overflow-x-auto mb-8">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-subtle border-b border-line">
              <th className="px-4 py-2.5 font-500">Бонус</th>
              <th className="px-4 py-2.5 font-500">Размер</th>
              <th className="px-4 py-2.5 font-500">Вейджер</th>
              <th className="px-4 py-2.5 font-500">Срок</th>
            </tr>
          </thead>
          <tbody>
            {svc.bonuses.map(b => (
              <tr key={b.title} className="border-b border-line last:border-b-0 align-top">
                <td className="px-4 py-3">
                  <span className="text-ink font-600">{b.title}</span>
                  <span className="block text-xs text-subtle">{bonusTypeLabel[b.type] ?? b.type}</span>
                </td>
                <td className="px-4 py-3 text-ink-2">{b.amount}</td>
                <td className="px-4 py-3 text-ink-2 tabular-nums">{b.wagering}</td>
                <td className="px-4 py-3 text-ink-2 tabular-nums">{b.validDays} дн.</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl mb-3">Как получить бонус</h2>
      <ol className="list-decimal pl-5 space-y-1.5 text-ink-2 mb-8">
        <li>Перейдите на сайт {svc.name} и зарегистрируйтесь — поле «Промокод» можно оставить пустым.</li>
        <li>Проверьте, что в личном кабинете в разделе «Бонусы» выбран приветственный бонус.</li>
        <li>Пополните счёт на сумму не меньше минимальной для бонуса (от {svc.minDeposit} ₽).</li>
        <li>Отыграйте бонус с указанным вейджером до окончания срока — только после этого бонусные деньги можно вывести.</li>
      </ol>

      <h2 className="text-xl mb-3">Вопросы</h2>
      <div className="space-y-4 mb-10">
        {faq.map(f => (
          <div key={f.q}>
            <h3 className="text-base mb-1">{f.q}</h3>
            <p className="text-sm text-muted">{f.a}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl mb-3">Бонусы других казино</h2>
      <ul className="grid sm:grid-cols-2 gap-x-6">
        {others.map(o => (
          <li key={o.slug} className="border-b border-line">
            <Link href={`/promo/${o.slug}`} className="flex items-center justify-between gap-3 py-2.5 group">
              <span className="text-ink group-hover:text-accent">Промокод {o.name}</span>
              <span className="text-xs text-subtle truncate">{o.mainBonus}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
