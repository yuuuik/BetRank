import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'

const footerLinks = {
  'Казино': [
    { href: '/casino', label: 'Все казино' },
    { href: '/ratings', label: 'Топ рейтинг' },
    { href: '/casino/s-licenziei', label: 'С лицензией' },
    { href: '/casino/s-bystrim-vivodom', label: 'С быстрым выводом' },
    { href: '/casino/bez-verifikacii', label: 'Без верификации' },
    { href: '/casino/s-kriptovaliutoi', label: 'С криптовалютой' },
    { href: '/payment/sbp', label: 'С оплатой через СБП' },
  ],
  'Обзоры': [
    { href: '/reviews', label: 'Все обзоры' },
    { href: '/review/riobet', label: 'RioBet' },
    { href: '/review/vavada', label: 'Vavada' },
    { href: '/review/1win', label: '1Win' },
    { href: '/review/jozz', label: 'Jozz Casino' },
    { href: '/review/rox', label: 'ROX Casino' },
    { href: '/compare', label: 'Сравнение казино' },
  ],
  'Бонусы': [
    { href: '/bonuses', label: 'Все бонусы' },
    { href: '/bonuses/bez-depozita', label: 'Без депозита' },
    { href: '/bonuses/frispiny', label: 'Фриспины' },
    { href: '/bonuses/na-depozit', label: 'На депозит' },
    { href: '/bonuses/keshbek', label: 'Кэшбек' },
    { href: '/games/demo', label: 'Бесплатные слоты' },
    { href: '/guides/bonus-wagering-guide', label: 'Калькулятор вейджера' },
  ],
  'Информация': [
    { href: '/news', label: 'Новости' },
    { href: '/guides', label: 'Гайды' },
    { href: '/faq', label: 'FAQ' },
    { href: '/about', label: 'О проекте' },
    { href: '/methodology', label: 'Как мы оцениваем' },
    { href: '/sitemap', label: 'Карта сайта' },
  ],
}

const externalGameLinks = [
  { href: 'https://towercrash.vercel.app/', label: 'Tower Rush' },
  { href: 'https://towerrush2.vercel.app/', label: 'Tower Rush 2' },
  { href: 'https://chicken-play.vercel.app/', label: 'Chicken Road' },
]

export function Footer() {
  return (
    <footer className="border-t border-ink bg-surface mt-8">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="font-display text-2xl font-700 tracking-tight text-ink">Bet<span className="text-accent">Rank</span></span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-4 max-w-xs">
              Независимый агрегатор с честными обзорами онлайн-казино. Мы помогаем найти лучшие бонусы и надёжные платформы.
            </p>
            <p className="text-xs text-muted max-w-xs">
              Ссылки на казино могут быть партнёрскими: мы получаем вознаграждение за регистрацию,
              это не влияет на оценки.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-ink font-600 mb-4 text-sm" style={{fontFamily: 'var(--font-display)'}}>{title}</h3>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted hover:text-accent-dark text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-ink font-600 mb-4 text-sm" style={{fontFamily: 'var(--font-display)'}}>Другие игры</h3>
            <ul className="space-y-2">
              {externalGameLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} rel="noopener noreferrer" className="text-muted hover:text-accent-dark text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="neon-divider mb-8" />

        <div className="flex items-start gap-3 p-4 rounded-md bg-paper border border-line mb-8">
          <AlertTriangle size={16} className="text-muted shrink-0 mt-0.5" />
          <p className="text-xs text-muted leading-relaxed">
            <strong className="text-ink">Ответственная игра:</strong> Азартные игры могут вызывать зависимость. Играйте ответственно и только на деньги, которые можете позволить себе потерять. Материалы сайта предназначены только для лиц старше 18 лет.{' '}
            <Link href="/responsible-gaming" className="underline underline-offset-2 hover:text-ink">Подробнее</Link>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} BetRank. Все права защищены.</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-ink transition-colors">Политика конфиденциальности</Link>
            <Link href="/disclosure" className="hover:text-ink transition-colors">Партнёрские ссылки</Link>
            <Link href="/responsible-gaming" className="hover:text-ink transition-colors">Ответственная игра</Link>
            <Link href="/contacts" className="hover:text-ink transition-colors">Контакты</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
