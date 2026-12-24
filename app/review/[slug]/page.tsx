import { SITE_URL, RATING_UPDATED_AT, CONTENT_UPDATED_AT, YEAR, formatRuDate } from '@/lib/site'
import { PAYMENTS_CHECKED_AT } from '@/lib/data'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Star, Check, X, ExternalLink, ChevronRight, Shield, Calendar, CreditCard, Smartphone, Zap, Clock } from 'lucide-react'
import { services, getBySlug } from '@/lib/data'
import { buildReviewContent, nameWithRu, plural, timeRank } from '@/lib/reviewContent'
import { compareWith } from '@/lib/compare'
import { paymentSlugFor } from '@/lib/payments'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { NewsWidget } from '@/components/widgets/NewsWidget'
import { TopWeekWidget } from '@/components/widgets/RatingChange'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getBySlug(params.slug)
  if (!service) return {}
  return {
    title: `${nameWithRu(service)} — обзор казино ${YEAR}: бонусы и вывод`,
    description: `Обзор ${nameWithRu(service)}: ${service.mainBonus}, минимальный депозит ${service.minDeposit} ₽, вывод через ${service.paymentMethods.map(p => p.name).slice(0, 3).join(', ')}. Разбор вейджера, лимиты и оценка ${service.rating}/5.`,
    alternates: { canonical: `/review/${params.slug}` },
  }
}

function StarRating({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <div className="flex">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={size} className={
          i < Math.floor(value) ? 'text-amber-700 fill-amber-400' :
          i < value ? 'text-amber-700 fill-amber-400/50' : 'text-subtle'
        } />
      ))}
    </div>
  )
}

export default function ReviewPage({ params }: Props) {
  const service = getBySlug(params.slug)
  if (!service) notFound()

  const bonusTypeLabel: Record<string, string> = {
    deposit: 'Бонус на депозит', freespins: 'Фриспины', cashback: 'Кэшбек',
    registration: 'Без депозита', reload: 'Бонус на пополнение',
  }
  const content = buildReviewContent(service)
  const fastest = [...service.paymentMethods].sort((x, y) => timeRank(x.time) - timeRank(y.time))[0]
  const comparisons = compareWith(service.slug)
  const tocOrder = ['kratko', 'bonus', 'kassa']
  const toc = [
    ...tocOrder.map(id => content.sections.find(sec => sec.id === id)).filter(Boolean),
    ...content.sections.filter(sec => !tocOrder.includes(sec.id)),
  ] as typeof content.sections

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Обзоры', path: '/reviews' }, { name: service.name, path: `/review/${service.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
          '@type': 'Organization',
          name: service.name,
          url: service.website,
        },
        author: { '@type': 'Organization', name: 'BetRank' },
        reviewRating: { '@type': 'Rating', ratingValue: service.rating, bestRating: 5, worstRating: 1 },
        datePublished: RATING_UPDATED_AT,
        dateModified: CONTENT_UPDATED_AT.reviews,
        url: `${SITE_URL}/review/${service.slug}`,
        inLanguage: 'ru-RU',
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faq.map(f => ({
          '@type': 'Question', name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }) }} />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-sm text-muted flex-wrap">
          <Link href="/" className="hover:text-ink">Главная</Link>
          <ChevronRight size={14} />
          <Link href="/reviews" className="hover:text-ink">Обзоры</Link>
          <ChevronRight size={14} />
          <span className="text-ink-2">{service.name}</span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden py-8 mb-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{background:`radial-gradient(ellipse at 20% 50%, ${service.accentColor}60 0%, transparent 60%)`}} />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <BrandLogo
              website={service.website}
              name={service.name}
              logo={service.logo} logoUrl={service.logoUrl}
              accentColor={service.accentColor}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="section-title text-3xl md:text-4xl text-ink">Обзор {service.name}</h1>
                {service.badge && <span className="badge badge-featured">{service.badge}</span>}
              </div>
              <p className="text-muted text-lg mb-3">{service.tagline}</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <StarRating value={service.rating} size={18} />
                  <span className="text-ink font-700 text-lg" style={{fontFamily: 'var(--font-display)'}}>{service.rating}</span>
                  <span className="text-muted text-sm">оценка редакции</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <Shield size={14} className="text-green-700" />
                  <span className="truncate max-w-xs">{service.license}</span>
                </div>
              </div>
            </div>
            <div className="shrink-0 flex flex-col gap-2 w-full md:w-56">
              <a href={`/go/${service.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                className="btn-neon justify-center px-6 py-3 text-base">
                Играть в {service.name} <ExternalLink size={16} />
              </a>
              <p className="text-center text-xs text-muted">
                Бонус: <span style={{color:service.accentColor}} className="font-600">{service.mainBonus}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Main content ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Основные факты */}
            <dl className="bg-surface border border-line rounded-lg grid grid-cols-2 sm:grid-cols-3 text-sm">
              {[
                { label: 'Основано', value: service.founded.toString() },
                { label: 'Мин. депозит', value: `${service.minDeposit} ₽` },
                { label: 'Лицензия', value: service.license },
                { label: 'Приложение', value: service.hasMobileApp ? 'есть' : 'нет' },
                { label: 'Быстрее всего выводит', value: `${fastest.name}, ${fastest.time}` },
                { label: 'Способов оплаты', value: String(service.paymentMethods.length) },
              ].map(({ label, value }) => (
                <div key={label} className="px-4 py-3 border-b border-line [&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+3)]:border-b-0 min-w-0">
                  <dt className="text-xs text-subtle">{label}</dt>
                  <dd className="text-ink font-500 truncate">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Содержание */}
            <nav className="service-card p-5" aria-label="Содержание обзора">
              <p className="text-ink font-600 text-sm mb-3">Содержание</p>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
                {toc.map(sec => (
                  <li key={sec.id}><a href={`#${sec.id}`} className="text-accent hover:underline">{sec.title}</a></li>
                ))}
                <li><a href="#faq" className="text-accent hover:underline">Частые вопросы</a></li>
              </ol>
            </nav>

            {/* Обзор: первая секция до плюсов/минусов */}
            {content.sections.slice(0, 1).map(sec => <ReviewSectionBlock key={sec.id} sec={sec} />)}

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="service-card p-5">
                <h3 className="text-green-700 font-700 mb-4 flex items-center gap-2" style={{fontFamily: 'var(--font-display)'}}>
                  <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                    <Check size={14} className="text-green-700" />
                  </span>
                  Преимущества
                </h3>
                <ul className="space-y-2">
                  {service.pros.map(pro => (
                    <li key={pro} className="flex items-start gap-2 text-sm text-ink-2">
                      <Check size={14} className="text-green-700 mt-0.5 shrink-0" /> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="service-card p-5">
                <h3 className="text-red-700 font-700 mb-4 flex items-center gap-2" style={{fontFamily: 'var(--font-display)'}}>
                  <span className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                    <X size={14} className="text-red-700" />
                  </span>
                  Недостатки
                </h3>
                <ul className="space-y-2">
                  {service.cons.map(con => (
                    <li key={con} className="flex items-start gap-2 text-sm text-ink-2">
                      <X size={14} className="text-red-700 mt-0.5 shrink-0" /> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Разбор бонуса */}
            {content.sections.filter(sec => sec.id === 'bonus').map(sec => <ReviewSectionBlock key={sec.id} sec={sec} />)}

            {/* Bonuses */}
            {service.bonuses.length > 0 && (
              <div className="service-card p-6">
                <h3 className="section-title text-lg text-ink mb-5">Все бонусы и акции {service.name}</h3>
                <div className="space-y-3">
                  {service.bonuses.map(bonus => (
                    <div key={bonus.title} className="flex items-start gap-4 p-4 rounded-xl"
                      style={{background:`${service.accentColor}08`, border:`1px solid ${service.accentColor}20`}}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{background:`${service.accentColor}15`}}>
                        {bonus.type === 'freespins' ? '' : bonus.type === 'cashback' ? '' : bonus.type === 'registration' ? '' : ''}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <div>
                            <p className="text-ink font-600 text-sm" style={{fontFamily: 'var(--font-display)'}}>{bonus.title}</p>
                            <p className="text-muted text-xs mt-0.5">{bonus.description}</p>
                          </div>
                          <span className="badge badge-featured shrink-0 text-xs">{bonusTypeLabel[bonus.type]}</span>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted">
                          <span><strong className="text-ink-2">{bonus.amount}</strong></span>
                          <span><strong className="text-ink-2">{bonus.wagering}</strong></span>
                          {bonus.validDays > 0 && <span>{bonus.validDays} {plural(bonus.validDays, 'день', 'дня', 'дней')}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Касса: текст */}
            {content.sections.filter(sec => sec.id === 'kassa').map(sec => <ReviewSectionBlock key={sec.id} sec={sec} />)}

            {/* Payment methods */}
            {service.paymentMethods.length > 0 && (
              <div className="service-card p-6">
                <h3 className="section-title text-lg text-ink mb-5">Способы оплаты и лимиты</h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[400px]">
                    <thead>
                      <tr className="border-b border-line">
                        <th className="pb-3 text-left text-xs text-muted font-500">Метод</th>
                        <th className="pb-3 text-left text-xs text-muted font-500">Мин. депозит</th>
                        <th className="pb-3 text-left text-xs text-muted font-500">Макс. вывод</th>
                        <th className="pb-3 text-left text-xs text-muted font-500">Время</th>
                      </tr>
                    </thead>
                    <tbody>
                      {service.paymentMethods.map(pm => (
                        <tr key={pm.name} className="border-b border-line">
                          <td className="py-3 text-sm text-ink">
                            {paymentSlugFor(pm.name)
                              ? <Link href={`/payment/${paymentSlugFor(pm.name)}`} className="text-accent hover:underline">{pm.name}</Link>
                              : pm.name}
                          </td>
                          <td className="py-3 text-sm text-ink-2">{pm.minDeposit} ₽</td>
                          <td className="py-3 text-sm text-ink-2">{pm.maxWithdrawal ? `${pm.maxWithdrawal.toLocaleString('ru-RU')} ₽` : '—'}</td>
                          <td className="py-3 text-sm text-green-700">{pm.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-subtle mt-3">
                  По данным обзоров и отзывов игроков на {formatRuDate(PAYMENTS_CHECKED_AT)}. Лимит вывода — в сутки, «—» — данных нет.
                  Набор способов и суммы в кассе могут меняться, проверяйте их перед депозитом.
                </p>
              </div>
            )}

            {content.sections.slice(1).filter(sec => sec.id !== 'bonus' && sec.id !== 'kassa').map(sec => <ReviewSectionBlock key={sec.id} sec={sec} />)}

            {/* FAQ */}
            <div id="faq" className="service-card p-6 scroll-mt-24">
              <h2 className="section-title text-xl text-ink mb-5">Частые вопросы о {service.name}</h2>
              <div className="space-y-4">
                {content.faq.map((item, i) => (
                  <div key={i} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <h3 className="text-ink font-600 text-sm mb-2">{item.question}</h3>
                    <p className="text-muted text-sm leading-relaxed">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {comparisons.length > 0 && (
              <div className="service-card p-6">
                <h2 className="section-title text-xl text-ink mb-4">Сравнить {service.name} с другими казино</h2>
                <div className="flex flex-wrap gap-2">
                  {comparisons.map(pair => (
                    <Link key={pair} href={`/compare/${pair}`} className="px-3 py-2 rounded-xl text-sm border border-line text-muted hover:text-ink hover:border-line-strong transition-all">
                      {pair.split('-vs-').map(x => getBySlug(x)!.name).join(' или ')}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {service.reviews.length > 0 && (
              <div className="service-card p-6">
                <h2 className="section-title text-xl text-ink mb-5">Отзывы игроков</h2>
                <div className="space-y-4">
                  {service.reviews.map((review, i) => (
                    <div key={i} className="p-4 rounded-xl border border-line" style={{background:'rgba(255,255,255,0.02)'}}>
                      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-accent-soft border border-line flex items-center justify-center text-sm font-600 text-accent">
                            {review.avatar}
                          </div>
                          <div>
                            <p className="text-ink font-500 text-sm">{review.author}</p>
                            <p className="text-muted text-xs">{new Date(review.date).toLocaleDateString('ru-RU')}</p>
                          </div>
                        </div>
                        <StarRating value={review.rating} size={13} />
                      </div>
                      <p className="text-muted text-sm leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 flex flex-col gap-5">

              {/* CTA Card */}
              <div className="service-card p-5">
                <div className="text-center mb-4">
                  <div className="flex justify-center mb-3">
                    <BrandLogo
                      website={service.website}
                      name={service.name}
                      logo={service.logo} logoUrl={service.logoUrl}
                      accentColor={service.accentColor}
                      size="md"
                    />
                  </div>
                  <h3 className="text-ink font-700 text-lg mb-1" style={{fontFamily: 'var(--font-display)'}}>{service.name}</h3>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <StarRating value={service.rating} size={14} />
                    <span className="text-amber-700 font-600">{service.rating}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl mb-4"
                  style={{background:`${service.accentColor}10`, border:`1px solid ${service.accentColor}25`}}>
                  <p className="text-xs text-muted text-center mb-1">Бонус для новых игроков</p>
                  <p className="text-center font-800 text-base leading-snug"
                    style={{fontFamily: 'var(--font-display)', fontWeight:800, color:service.accentColor}}>
                    {service.mainBonus}
                  </p>
                </div>

                <a href={`/go/${service.slug}`} target="_blank" rel="nofollow sponsored noopener noreferrer"
                  className="btn-neon w-full justify-center mb-2 text-sm py-2.5">
                  Играть сейчас <ExternalLink size={14} />
                </a>
                <p className="text-center text-xs text-muted">Минимальный депозит: {service.minDeposit} ₽</p>
                <p className="text-center text-xs mt-2"><Link href={`/promo/${service.slug}`} className="text-accent hover:underline">Есть ли промокод {service.name}</Link></p>

                <div className="mt-4 space-y-2 border-t border-line pt-4">
                  {[
                    service.hasLiveBetting    && 'Live-ставки',
                    service.hasMobileApp      && 'Мобильное приложение',
                    service.hasFastWithdrawal && 'Быстрые выплаты',
                    service.hasFreeSpins      && 'Фриспины',
                    service.hasCashback       && 'Кэшбек',
                  ].filter(Boolean).map(feature => (
                    <div key={feature as string} className="flex items-center gap-2 text-sm text-ink-2">
                      <Check size={13} className="text-green-700 shrink-0" /> {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Топ недели */}
              <TopWeekWidget />

              {/* Новости */}
              <NewsWidget />


            </div>
          </div>

        </div>
      </div>
    </>
  )
}

function ReviewSectionBlock({ sec }: { sec: import('@/lib/reviewContent').ReviewSection }) {
  return (
    <section id={sec.id} className="service-card p-6 scroll-mt-24">
      <h2 className="section-title text-xl text-ink mb-4">{sec.title}</h2>
      {sec.paragraphs.map((p, i) => (
        <p key={i} className="text-muted leading-relaxed mb-4 last:mb-0">{p}</p>
      ))}
      {sec.steps && (
        <ol className="list-decimal pl-5 space-y-2 text-ink-2 text-sm mt-2">
          {sec.steps.map((st, i) => <li key={i}>{st}</li>)}
        </ol>
      )}
      {sec.bullets && sec.bullets.length > 0 && (
        <ul className="space-y-2 text-ink-2 text-sm mt-3">
          {sec.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2"><Check size={14} className="text-green-700 mt-0.5 shrink-0" /> {b}</li>
          ))}
        </ul>
      )}
      {sec.outro?.map((p, i) => <p key={i} className="text-muted leading-relaxed mt-4">{p}</p>)}
    </section>
  )
}
