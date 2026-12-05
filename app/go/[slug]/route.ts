import { NextRequest, NextResponse } from 'next/server'
import { getBySlug } from '@/lib/data'

// Все переходы на казино идут через /go/<slug>: партнёрскую ссылку меняем в одном месте (lib/data.ts),
// а поисковики видят одну закрытую от индексации точку выхода вместо десятков партнёрских доменов.
export function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const service = getBySlug(params.slug)
  const target = service?.refUrl || service?.website
  if (!target) {
    return NextResponse.redirect(new URL('/casino', req.url), 302)
  }
  const res = NextResponse.redirect(target, 302)
  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  res.headers.set('Cache-Control', 'no-store')
  return res
}
