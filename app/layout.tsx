import type { Metadata } from 'next'
import Script from 'next/script'
import { Golos_Text } from 'next/font/google'
import './globals.css'
import { SITE_URL } from '@/lib/site'

const SITE_HOST = new URL(SITE_URL).hostname
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const sans = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'BetRank — Рейтинг лучших онлайн-казино 2026',
    template: '%s | BetRank',
  },
  description: 'BetRank — независимый рейтинг онлайн-казино. Обзоры, бонусы и условия отыгрыша. Найдите лучшее казино с бонусом на первый депозит.',
  authors: [{ name: 'BetRank Team' }],
  creator: 'BetRank',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: 'BetRank',
    title: 'BetRank — Рейтинг лучших онлайн-казино',
    description: 'Независимый рейтинг онлайн-казино. Найдите лучшие бонусы и фриспины 2026.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'BetRank — рейтинг онлайн-казино' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BetRank — Топ онлайн-казино',
    description: 'Сравнение бонусов, вейджеров и скорости выплат онлайн-казино',
    images: ['/og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={sans.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'BetRank',
            url: SITE_URL,
            inLanguage: 'ru-RU',
            description: 'Рейтинг лучших онлайн-казино',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'BetRank',
            url: SITE_URL,
            logo: `${SITE_URL}/logo.png`,
          },
        ]) }} />
      </head>
      <body>
        {/* Счётчики работают только на боевом домене — локальные запуски (localhost) не попадают в Метрику */}
        <Script id="yandex-metrika" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
          if (location.hostname === '${SITE_HOST}') (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=107271083','ym');
          if (location.hostname === '${SITE_HOST}') ym(107271083,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
        ` }} />
        <noscript><div><img src="https://mc.yandex.ru/watch/107271083" style={{position:'absolute',left:'-9999px'}} alt="" /></div></noscript>
        <Script id="socpublic-visit" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `if (location.hostname === '${SITE_HOST}') (function() { var d = document, s = d.createElement('script'), g = 'getElementsByTagName'; s.type = 'text/javascript'; s.charset='UTF-8'; s.async = true; s.src = ('https:' == window.location.protocol ? 'https' : 'http')  + '://socpublic.com/themes/assets/global/scripts/visit_js.js'; var h=d[g]('body')[0]; h.appendChild(s); })();` }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
