import type { Metadata } from 'next'
import { faqData } from '@/lib/faq'

export const metadata: Metadata = {
  title: 'Вопросы об онлайн-казино: бонусы, вывод, безопасность',
  description: 'Ответы на частые вопросы об онлайн-казино: как выбрать надёжное казино, как отыграть бонус, сколько идёт вывод на карту и через СБП, что такое вейджер.',
  alternates: { canonical: '/faq' },
}

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.flatMap(cat => cat.questions.map(q => ({
      '@type': 'Question',
      name: q.q,
      acceptedAnswer: { '@type': 'Answer', text: q.a },
    }))),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
