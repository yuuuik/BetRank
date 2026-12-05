import { SITE_URL } from '@/lib/site'

// robots.txt текстом, чтобы задать Clean-param для Яндекса (MetadataRoute.Robots его не поддерживает)
export function GET() {
  const body = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /go/

User-agent: Yandex
Allow: /
Disallow: /api/
Disallow: /go/
Clean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&fbclid&_openstat&from

Sitemap: ${SITE_URL}/sitemap.xml
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
