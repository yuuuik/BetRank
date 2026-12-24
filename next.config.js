/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'logo.clearbit.com' },
      { protocol: 'https', hostname: 'img.logo.dev' },
      { protocol: 'https', hostname: 'www.google.com' },
      { protocol: 'https', hostname: 'cdn2.softswiss.net' },
      { protocol: 'https', hostname: 'cdn.softswiss.net' },
      { protocol: 'https', hostname: 'seo.pgpstatic.net' },
      { protocol: 'https', hostname: 'slotcatalog.com' },
      { protocol: 'https', hostname: 'mc.yandex.ru' },
    ],
  },
  async redirects() {
    // Раздел букмекеров убран — постоянный 301/308 редирект, чтобы вес страниц перешёл на /casino
    return [
      { source: '/betting', destination: '/casino', permanent: true },
      { source: '/betting/:slug', destination: '/casino', permanent: true },
      // подборки, удалённые при редизайне: ведём на ближайшую по смыслу страницу
      { source: '/casino/legalnye', destination: '/casino/s-licenziei', permanent: true },
      { source: '/casino/s-mobilnim-prilozheniem', destination: '/casino', permanent: true },
      { source: '/casino/s-laiv-stavkami', destination: '/casino', permanent: true },
      { source: '/casino/s-fribet', destination: '/bonuses', permanent: true },
      // опечатка в ссылках на ЮMoney, по которой шли переходы
      { source: '/payment/yumoney', destination: '/payment/yuimoney', permanent: true },
      { source: '/payment/umoney', destination: '/payment/yuimoney', permanent: true },
      // дубли игр под разными слагами
      { source: '/games/dog-house', destination: '/games/the-dog-house', permanent: true },
      { source: '/games/white-rabbit-megaways', destination: '/games/white-rabbit', permanent: true },
      { source: '/games/lucky-lady-s-charm', destination: '/games/lucky-ladys-charm', permanent: true },
      // таких игр у этих провайдеров нет, страницы заменены настоящими слотами
      { source: '/games/book-of-magic', destination: '/providers/spinomenal', permanent: true },
      { source: '/games/4-elements', destination: '/providers/spinomenal', permanent: true },
      { source: '/games/pots-of-fortune', destination: '/providers/red-tiger', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Content-Security-Policy', value: "frame-ancestors *" },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
