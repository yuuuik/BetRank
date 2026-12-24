import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { paymentMethods, getPaymentMethod, casinosFor, methodOf, paymentStats } from '@/lib/payments'
import { paymentTexts, paymentPicks, paymentFaqs, paymentMetaDescription, relatedLinks } from '@/lib/paymentContent'
import { formatRuDate } from '@/lib/site'
import { PAYMENTS_CHECKED_AT } from '@/lib/data'

interface Props { params: { method: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return paymentMethods.map(m => ({ method: m.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const m = getPaymentMethod(params.method)
  if (!m) return {}
  return {
    title: paymentTexts[m.slug].title,
    description: paymentMetaDescription(m),
    alternates: { canonical: `/payment/${m.slug}` },
  }
}

export default function PaymentMethodPage({ params }: Props) {
  const m = getPaymentMethod(params.method)
  if (!m) notFound()
  const casinos = casinosFor(m)
  const stats = paymentStats(m)
  const text = paymentTexts[m.slug]
  const picks = paymentPicks(m)
  const faqs = [...paymentFaqs(m), ...m.faqs]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Способы оплаты', path: '/payment' }, { name: m.name, path: `/payment/${m.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />

      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <Link href="/payment" className="hover:text-ink">Способы оплаты</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">{m.name}</span>
      </nav>

      <h1 className="text-2xl md:text-[2rem] mb-2">{text.h1}</h1>
      <p className="text-muted max-w-3xl mb-5">{m.description}</p>

      <dl className="bg-surface border border-line rounded-lg grid grid-cols-3 text-sm mb-8">
        <div className="px-4 py-3 border-r border-line">
          <dt className="text-xs text-subtle">Казино в рейтинге</dt>
          <dd className="text-ink font-600">{stats.count}</dd>
        </div>
        <div className="px-4 py-3 border-r border-line">
          <dt className="text-xs text-subtle">Депозит от</dt>
          <dd className="text-ink font-600">{stats.minDeposit} ₽</dd>
        </div>
        <div className="px-4 py-3">
          <dt className="text-xs text-subtle">Срок вывода</dt>
          <dd className="text-ink font-600">{stats.payout}</dd>
        </div>
      </dl>

      <h2 className="text-xl mb-3">Казино с {m.withName}: лимиты и сроки</h2>
      <div className="bg-surface border border-line rounded-lg overflow-x-auto mb-3">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-xs text-subtle border-b border-line">
              <th className="px-4 py-2.5 font-500">Казино</th>
              <th className="px-4 py-2.5 font-500">Депозит от</th>
              <th className="px-4 py-2.5 font-500">Вывод до (сутки)</th>
              <th className="px-4 py-2.5 font-500">Срок вывода</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {casinos.map(s => {
              const p = methodOf(s, m)!
              return (
                <tr key={s.slug} className="border-b border-line last:border-b-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <BrandLogo website={s.website} name={s.name} logo={s.logo} logoUrl={s.logoUrl} accentColor={s.accentColor} size="sm" />
                      <div>
                        <Link href={`/review/${s.slug}`} className="font-600 text-ink hover:text-accent">{s.name}</Link>
                        <span className="block text-xs text-subtle">оценка {s.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-2 tabular-nums">{p.minDeposit} ₽</td>
                  <td className="px-4 py-3 text-ink-2 tabular-nums">{p.maxWithdrawal ? `${p.maxWithdrawal.toLocaleString('ru-RU')} ₽` : '—'}</td>
                  <td className="px-4 py-3 text-ink-2">{p.time}</td>
                  <td className="px-4 py-3 text-right">
                    <a href={`/go/${s.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                      className="btn-neon text-xs px-3 py-1.5">Перейти</a>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-subtle mb-10">
        По данным обзоров и отзывов игроков на {formatRuDate(PAYMENTS_CHECKED_AT)}: указано самое частое значение, лимит вывода — в сутки,
        «—» — данных нет. Набор способов и суммы в кассе могут меняться, проверяйте их перед депозитом.
      </p>

      {picks.length > 0 && (
        <section className="max-w-3xl mb-10">
          <h2 className="text-xl mb-3">Какое казино с {m.withName} выбрать</h2>
          <dl className="bg-surface border border-line rounded-lg text-sm">
            {picks.map(p => (
              <div key={p.label} className="px-4 py-3 border-b border-line last:border-b-0 sm:grid sm:grid-cols-[240px_1fr] sm:gap-4">
                <dt>
                  <span className="text-ink font-600 block">{p.label}</span>
                  <span className="text-xs text-subtle">{p.value}</span>
                </dt>
                <dd className="mt-1 sm:mt-0 text-ink-2">
                  {p.casinos.map((c, i) => (
                    <span key={c.slug}>{i > 0 && ', '}<Link href={`/review/${c.slug}`} className="text-accent hover:underline">{c.name}</Link></span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="info-prose max-w-3xl mb-10">
        <h2>Как пополнить казино {text.payBy}</h2>
        <ol>{text.depositSteps.map(t => <li key={t}>{t}</li>)}</ol>
        <h2>Как вывести деньги {text.payoutTo}</h2>
        <ol>{text.payoutSteps.map(t => <li key={t}>{t}</li>)}</ol>
        <h2>{text.limitsTitle}</h2>
        <ul>{text.limits.map(t => <li key={t}>{t}</li>)}</ul>
        {text.sources.length > 0 && (
          <p className="text-sm text-subtle">
            Источники: {text.sources.map((s, i) => (
              <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="nofollow noopener noreferrer">{s.name}</a></span>
            ))}.
          </p>
        )}
        <h2>Если с платежом проблема</h2>
        {text.problems.map(p => (
          <div key={p.h}>
            <h3>{p.h}</h3>
            <p>{p.t}</p>
          </div>
        ))}
        <h2>Как работает оплата {m.withName}</h2>
        {m.seoText.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
        {m.slug === 'sbp' || m.slug === 'karta' ? (
          <p>Подробнее о проверках переводов — в новости <Link href="/news/cb-antidrop-perevody">«ЦБ разрабатывает „Антидроп“»</Link>.</p>
        ) : null}
      </section>

      <section className="max-w-3xl mb-10">
        <h2 className="text-xl mb-3">Частые вопросы</h2>
        <div className="space-y-4">
          {faqs.map(f => (
            <div key={f.q}>
              <h3 className="text-base mb-1">{f.q}</h3>
              <p className="text-sm text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-xl mb-3">Сравнение способов оплаты</h2>
        <div className="bg-surface border border-line rounded-lg overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="text-left text-xs text-subtle border-b border-line">
                <th className="px-4 py-2.5 font-500">Способ</th>
                <th className="px-4 py-2.5 font-500">Казино в рейтинге</th>
                <th className="px-4 py-2.5 font-500">Депозит от</th>
                <th className="px-4 py-2.5 font-500">Срок вывода</th>
              </tr>
            </thead>
            <tbody>
              {paymentMethods.map(o => {
                const st = paymentStats(o)
                return (
                  <tr key={o.slug} className="border-b border-line last:border-b-0">
                    <td className="px-4 py-3">
                      {o.slug === m.slug
                        ? <span className="text-ink font-600">{o.name}</span>
                        : <Link href={`/payment/${o.slug}`} className="text-accent hover:underline">Казино с {o.withName}</Link>}
                    </td>
                    <td className="px-4 py-3 text-ink-2 tabular-nums">{st.count}</td>
                    <td className="px-4 py-3 text-ink-2 tabular-nums">{st.minDeposit} ₽</td>
                    <td className="px-4 py-3 text-ink-2">{st.payout}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-lg mb-3">Полезное по теме</h2>
        <ul className="space-y-1.5 text-sm">
          {relatedLinks[m.slug].map(l => (
            <li key={l.href}><Link href={l.href} className="text-accent hover:underline">{l.label}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
