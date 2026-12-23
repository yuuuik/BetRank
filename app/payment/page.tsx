import { YEAR } from '@/lib/site'
import { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { paymentMethods, paymentStats } from '@/lib/payments'

export const metadata: Metadata = {
  alternates: { canonical: '/payment' },
  title: `Способы оплаты в казино ${YEAR} — пополнение и вывод`,
  description: 'Сравнение способов оплаты в онлайн-казино для игроков из России: СБП, карта МИР, криптовалюта, ЮMoney. Минимальный депозит, сроки вывода, число казино.',
}

export default function PaymentPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 lg:py-10">
      <BreadcrumbJsonLd items={[{ name: 'Способы оплаты', path: '/payment' }]} />
      <nav aria-label="Хлебные крошки" className="text-sm text-muted mb-5">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-2">Способы оплаты</span>
      </nav>

      <h1 className="text-2xl md:text-[2rem] mb-2">Способы оплаты в казино</h1>
      <p className="text-muted max-w-3xl mb-8">
        Какими способами игроки из России могут пополнить счёт и вывести выигрыш. Цифры посчитаны по казино из нашего рейтинга.
        Карты Visa и Mastercard российских банков в зарубежных казино не работают — для карт это фактически только МИР.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {paymentMethods.map(m => {
          const st = paymentStats(m)
          return (
            <Link key={m.slug} href={`/payment/${m.slug}`} className="service-card p-5 flex flex-col group">
              <h2 className="text-xl mb-0.5 group-hover:text-accent">{m.name}</h2>
              <p className="text-xs text-subtle mb-3">{m.fullName}</p>
              <p className="text-sm text-muted mb-4">{m.description}</p>
              <dl className="grid grid-cols-3 gap-3 text-sm mt-auto pt-4 border-t border-line">
                <div>
                  <dt className="text-xs text-subtle">Казино</dt>
                  <dd className="text-ink font-600">{st.count}</dd>
                </div>
                <div>
                  <dt className="text-xs text-subtle">Депозит от</dt>
                  <dd className="text-ink font-600">{st.minDeposit} ₽</dd>
                </div>
                <div>
                  <dt className="text-xs text-subtle">Вывод</dt>
                  <dd className="text-ink font-600">{st.payout}</dd>
                </div>
              </dl>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
