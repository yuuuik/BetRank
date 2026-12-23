import { Service } from '@/types'
import { cashbackOf, maxLimitOf, parseDeposit, plural, rub, timeRank, wagerNumber } from '@/lib/reviewContent'

// Текст страниц /compare/[a]-vs-[b]. Всё считается из lib/data.ts, поэтому у каждой пары свои выводы.

export interface CompareContent {
  summary: string[]
  bonus: string[]
  cashier: { method: string; a: string; b: string }[]
  cashierText: string[]
  chooseA: string[]
  chooseB: string[]
  faq: { question: string; answer: string }[]
}

const deposit = (s: Service) => s.bonuses.find(b => b.type === 'deposit')
const registration = (s: Service) => s.bonuses.find(b => b.type === 'registration')
const wager = (s: Service) => { const d = deposit(s); return d ? wagerNumber(d.wagering) : null }
const fastest = (s: Service) => [...s.paymentMethods].sort((x, y) => timeRank(x.time) - timeRank(y.time))[0]

const EXAMPLE = 5000

function bonusLine(s: Service): string {
  const d = deposit(s)
  if (!d) return `У ${s.name} нет бонуса на первый депозит: казино возвращает часть оборота через кэшбек и акции.`
  const w = wager(s)
  const { percent, max } = parseDeposit(d)
  const term = `${d.validDays} ${plural(d.validDays, 'день', 'дня', 'дней')}`
  if (!w) return `${s.name}: ${s.mainBonus}. Обычного вейджера нет, условие отыгрыша — ${d.wagering}, срок ${term}.`
  if (!percent) return `${s.name}: ${s.mainBonus}, вейджер x${w}, срок ${term}. На каждые 1 000 ₽ бонуса нужно сделать ставок на ${rub(1000 * w)}.`
  const bonus = Math.min(EXAMPLE * percent / 100, max ?? Infinity)
  return `${s.name}: ${d.amount}, вейджер x${w}, срок ${term}. С депозита ${rub(EXAMPLE)} придёт ${rub(bonus)} бонусом, для вывода нужно сделать ставок на ${rub(bonus * w)}.`
}

const cell = (s: Service, method: string) => {
  const p = s.paymentMethods.find(m => m.name === method)
  if (!p) return 'нет'
  return `от ${rub(p.minDeposit)}, вывод ${p.time}${p.maxWithdrawal ? `, до ${rub(p.maxWithdrawal)} в сутки` : ''}`
}

/** Чем s лучше соперника o */
function advantages(s: Service, o: Service): string[] {
  const out: string[] = []
  const [ws, wo] = [wager(s), wager(o)]
  if (ws && wo && ws < wo) out.push(`вейджер ниже: x${ws} против x${wo}`)
  const [ds, dn] = [deposit(s), deposit(o)].map(d => (d ? parseDeposit(d) : null))
  // проценты сравниваем только у бонусов с обычным вейджером: иначе условия несопоставимы
  if (ws && wo && ds?.percent && dn?.percent && ds.percent > dn.percent) out.push(`выше процент на первый депозит: ${ds.percent}% против ${dn.percent}%`)
  const [ps, po] = [ds?.max, dn?.max]
  if (ps && po && ps > po) out.push(`бонус крупнее: до ${rub(ps)} против ${rub(po)}`)
  const [rs, ro] = [registration(s), registration(o)]
  if (rs && !ro) out.push(`есть бонус без депозита: ${rs.amount}`)
  if (rs && ro) {
    const [a, b] = [wagerNumber(rs.wagering), wagerNumber(ro.wagering)]
    if (a && b && a < b) out.push(`бездепозитный бонус легче отыграть: x${a} против x${b}`)
  }
  if (s.minDeposit < o.minDeposit) out.push(`ниже порог входа: от ${rub(s.minDeposit)} против ${rub(o.minDeposit)}`)
  const [ss, so] = [s, o].map(x => x.paymentMethods.find(m => m.name === 'СБП'))
  if (ss && so && timeRank(ss.time) < timeRank(so.time)) out.push(`быстрее вывод через СБП: ${ss.time} (у ${o.name} — ${so.time})`)
  const [ls, lo] = [maxLimitOf(s), maxLimitOf(o)]
  if (ls && lo && ls > lo) out.push(`выше суточный лимит вывода: до ${rub(ls)} против ${rub(lo)}`)
  const [cs, co] = [cashbackOf(s), cashbackOf(o)]
  if (cs && !co) out.push(`есть кэшбек: до ${cs}%`)
  if (cs && co && cs > co) out.push(`больше кэшбек: до ${cs}% против ${co}%`)
  const extra = s.paymentMethods.map(m => m.name).filter(m => !o.paymentMethods.some(x => x.name === m))
  if (extra.length) out.push(`в кассе есть ${extra.join(', ').replace('Карта', 'карта')}`)
  if (s.founded < o.founded) out.push(`дольше на рынке: с ${s.founded} года против ${o.founded}`)
  return out
}

export function buildCompareContent(a: Service, b: Service): CompareContent {
  const chooseA = advantages(a, b)
  const chooseB = advantages(b, a)
  const lead = a.rating === b.rating ? null : a.rating > b.rating ? a : b
  const other = lead === a ? b : a

  const summary = [
    lead
      ? `По оценке редакции впереди ${lead.name}: ${lead.rating} против ${other.rating} у ${other.name}. Но общий балл не решает всё: ниже видно, в чём каждое казино сильнее, и это важнее для выбора под свою задачу.`
      : `У ${a.name} и ${b.name} одинаковая оценка редакции — ${a.rating}. Выбирать стоит по условиям бонуса и кассе: в них казино отличаются.`,
  ]

  const bonus = [bonusLine(a), bonusLine(b)]
  const [ra, rb] = [registration(a), registration(b)]
  if (ra && rb) bonus.push(`Бездепозитный бонус дают оба: ${a.name} — ${ra.amount} с вейджером ${ra.wagering}, ${b.name} — ${rb.amount} с вейджером ${rb.wagering}.`)
  else if (ra || rb) {
    const [w, n, r] = ra ? [a, b, ra] : [b, a, rb!]
    bonus.push(`Без пополнения попробовать можно только ${w.name}: ${r.amount} за регистрацию, вейджер ${r.wagering}. У ${n.name} бонус начисляется после депозита.`)
  } else bonus.push('Бездепозитного бонуса нет ни у одного из них: чтобы получить бонус, нужно пополнить счёт.')

  const methods = Array.from(new Set([...a.paymentMethods, ...b.paymentMethods].map(m => m.name)))
  const cashier = methods.map(method => ({ method, a: cell(a, method), b: cell(b, method) }))

  const [fa, fb] = [fastest(a), fastest(b)]
  const [la, lb] = [maxLimitOf(a), maxLimitOf(b)]
  const cashierText = [
    `Самый быстрый способ вывода у ${a.name} — ${fa.name} (${fa.time}), у ${b.name} — ${fb.name} (${fb.time}).`,
    la && lb
      ? la === lb
        ? `Суточный лимит вывода одинаковый — до ${rub(la)}.`
        : `Для крупных выигрышей удобнее ${(la > lb ? a : b).name}: лимит до ${rub(Math.max(la, lb))} в сутки против ${rub(Math.min(la, lb))}.`
      : '',
  ].filter(Boolean)

  const [wa, wb] = [wager(a), wager(b)]
  const [sa, sb] = [a, b].map(s => s.paymentMethods.find(m => m.name === 'СБП'))
  const faq = [
    {
      question: `Что лучше: ${a.name} или ${b.name}?`,
      answer: `${lead ? `По оценке BetRank — ${lead.name} (${lead.rating} из 5 против ${other.rating}).` : `Оценка одинаковая — ${a.rating} из 5.`}${chooseA.length ? ` Сильные стороны ${a.name}: ${chooseA.slice(0, 3).join('; ')}.` : ''}${chooseB.length ? ` Сильные стороны ${b.name}: ${chooseB.slice(0, 3).join('; ')}.` : ''}`,
    },
    {
      question: `Где легче отыграть бонус — в ${a.name} или ${b.name}?`,
      answer: wa && wb
        ? wa === wb ? `Вейджер на приветственный бонус одинаковый — x${wa}.` : `В ${(wa < wb ? a : b).name}: вейджер x${Math.min(wa, wb)} против x${Math.max(wa, wb)}.`
        : `Условия разные по типу. ${a.name}: ${deposit(a)?.wagering ?? 'бонуса на депозит нет'}. ${b.name}: ${deposit(b)?.wagering ?? 'бонуса на депозит нет'}.`,
    },
  ]
  if (sa && sb) faq.push({
    question: `Где быстрее вывод через СБП?`,
    answer: sa.time === sb.time ? `Одинаково: ${sa.time} и в ${a.name}, и в ${b.name}. Первый вывод может задержаться из-за верификации.` : `${a.name} выводит через СБП ${sa.time}, ${b.name} — ${sb.time}. Первый вывод может задержаться из-за верификации.`,
  })

  return { summary, bonus, cashier, cashierText, chooseA, chooseB, faq }
}
