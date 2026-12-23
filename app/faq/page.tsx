'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

import { faqData } from '@/lib/faq'

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-line last:border-0">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full text-left py-4 flex items-start justify-between gap-4 group">
        <span className="text-ink font-500 text-sm group-hover:text-accent transition-colors">{q}</span>
        <ChevronDown size={16} className={`text-accent shrink-0 transition-transform mt-0.5 ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* ответ всегда есть в HTML, чтобы его видели поисковики */}
      <p className={`text-muted text-sm leading-relaxed pb-4 ${open ? '' : 'hidden'}`}>{a}</p>
    </div>
  )
}

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">FAQ</span>
      </div>
      <div className="mb-10">
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Часто задаваемые вопросы</h1>
        <p className="text-muted text-lg">Ответы на самые популярные вопросы об онлайн-казино, выплатах и бонусах</p>
      </div>

      <div className="space-y-6">
        {faqData.map(category => (
          <div key={category.category} className="service-card p-6">
            <h2 className="section-title text-xl text-ink mb-5">{category.category}
            </h2>
            {category.questions.map(item => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 service-card text-center">
        <p className="text-muted mb-3">Не нашли ответ на свой вопрос?</p>
        <Link href="/contacts" className="btn-neon">Написать нам</Link>
      </div>
    </div>
  )
}
