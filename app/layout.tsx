import type { Metadata } from 'next'
import Script from 'next/script'
import { Source_Serif_4, Golos_Text } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const serif = Source_Serif_4({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const sans = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://betrank.vercel.app'),
  title: {
    default: 'BetRank — Рейтинг лучших онлайн-казино 2026',
    template: '%s | BetRank',
  },
  description: 'BetRank — независимый рейтинг онлайн-казино. Обзоры, бонусы, отзывы игроков. Найдите лучшее казино с бонусом на первый депозит.',
  keywords: ['онлайн казино', 'бонусы казино', 'рейтинг казино', 'фриспины', 'кэшбек казино'],
  authors: [{ name: 'BetRank Team' }],
  creator: 'BetRank',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://betrank.vercel.app',
    siteName: 'BetRank',
    title: 'BetRank — Рейтинг лучших онлайн-казино',
    description: 'Независимый рейтинг онлайн-казино. Найдите лучшие бонусы и фриспины 2026.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BetRank — Топ онлайн-казино',
    description: 'Независимый рейтинг с реальными отзывами',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'BetRank',
          url: 'https://betrank.vercel.app',
          description: 'Рейтинг лучших онлайн-казино',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://betrank.vercel.app/reviews?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        }) }} />
      </head>
      <body>
        <Script id="yandex-metrika" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
          (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=107271083','ym');
          ym(107271083,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
        ` }} />
        <noscript><div><img src="https://mc.yandex.ru/watch/107271083" style={{position:'absolute',left:'-9999px'}} alt="" /></div></noscript>
        <Script id="socpublic-visit" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `(function() { var d = document, s = d.createElement('script'), g = 'getElementsByTagName'; s.type = 'text/javascript'; s.charset='UTF-8'; s.async = true; s.src = ('https:' == window.location.protocol ? 'https' : 'http')  + '://socpublic.com/themes/assets/global/scripts/visit_js.js'; var h=d[g]('body')[0]; h.appendChild(s); })();` }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
