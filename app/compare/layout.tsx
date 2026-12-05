import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    absolute: 'Сравнение онлайн-казино: бонусы, выплаты и лимиты бок о бок | BetRank',
    template: '%s | BetRank',
  },
  description: 'Сравните два онлайн-казино по рейтингу, бонусам, вейджеру, минимальному депозиту, способам оплаты и скорости вывода.',
  alternates: { canonical: '/compare' },
}

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return children
}
