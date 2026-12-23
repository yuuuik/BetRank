import type { Game } from '@/lib/games'
import { games } from '@/lib/games'
import { services } from '@/lib/data'
import type { Provider } from '@/lib/providers'
import { wagerNumber } from '@/lib/reviewContent'

// Разделы для страниц игр и провайдеров, собранные из данных: RTP, волатильность,
// максимальный выигрыш, список казино с игрой и их бонусы. Без выдуманных фактов.

export interface TextSection { h: string; paragraphs: string[] }

const rtpNum = (r: string) => {
  const n = parseFloat(r.replace(',', '.'))
  return Number.isFinite(n) ? n : null
}
const fmt = (n: number) => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 })

const volText: Record<Game['volatility'], string> = {
  low: 'низкая: выигрыши выпадают часто, но они небольшие. Баланс меняется плавно, такой игрой удобно отыгрывать бонусы',
  medium: 'средняя: баланс между частотой и размером выигрышей. Подходит и для отыгрыша бонусов, и для игры на крупный выигрыш',
  high: 'высокая: выигрыши реже, но крупнее. Возможны длинные серии без выплат, поэтому нужен запас банкролла',
  'very-high': 'очень высокая: основная часть возврата приходится на редкие крупные выигрыши в бонусной игре. Длинные серии пустых спинов — норма, банкролл должен выдерживать сотни ставок',
}
const typeName: Record<Game['type'], string> = {
  slot: 'слот', crash: 'краш-игра', live: 'live-игра', card: 'карточная игра', instant: 'мгновенная игра',
}

export function buildGameSections(game: Game): TextSection[] {
  const out: TextSection[] = []
  const rtp = rtpNum(game.rtp)
  const sameType = games.filter(g => g.type === game.type).map(g => rtpNum(g.rtp)).filter((n): n is number => n !== null)
  const avg = sameType.length ? sameType.reduce((a, b) => a + b, 0) / sameType.length : null

  if (rtp) {
    const loss = 100 - rtp
    const paragraphs = [
      `RTP (return to player) ${game.name} — ${game.rtp}. Это теоретический процент возврата на очень длинной дистанции: из каждых 100 000 ₽ ставок игра в среднем возвращает игрокам около ${fmt(1000 * rtp)} ₽, а преимущество казино составляет ${fmt(loss)}%. На коротких сессиях результат может отличаться от RTP в любую сторону.`,
    ]
    if (avg) {
      const diff = rtp - avg
      paragraphs.push(Math.abs(diff) < 0.15
        ? `Средний RTP среди игр типа «${typeName[game.type]}» в нашем каталоге — ${fmt(avg)}%, ${game.name} находится на этом уровне.`
        : `Средний RTP среди игр типа «${typeName[game.type]}» в нашем каталоге — ${fmt(avg)}%. У ${game.name} он ${diff > 0 ? 'выше' : 'ниже'} на ${fmt(Math.abs(diff))} п.п.`)
    }
    paragraphs.push('Учтите: казино может подключать версию игры с другим RTP. Точное значение указано в правилах игры — значок «i» или «?» в интерфейсе.')
    out.push({ h: `RTP ${game.name}: что означает ${game.rtp}`, paragraphs })
  }

  out.push({
    h: `Волатильность и максимальный выигрыш`,
    paragraphs: [
      `Волатильность ${game.name} — ${volText[game.volatility]}.`,
      `Максимальный выигрыш — ${game.maxWin} от ставки${game.minBet ? `, минимальная ставка — ${game.minBet}` : ''}. ${(() => {
        const mw = parseFloat(game.maxWin.replace(/\s/g, '').replace(',', '.'))
        return Number.isFinite(mw) ? `При ставке 100 ₽ теоретический максимум — ${fmt(mw * 100)} ₽. Такие выигрыши случаются крайне редко, рассчитывать на них не стоит.` : ''
      })()}`,
    ],
  })

  const casinos = services.filter(s => game.casinoSlugs.includes(s.slug)).sort((a, b) => b.rating - a.rating)
  if (casinos.length) {
    const withReg = casinos.filter(c => c.bonuses.some(b => b.type === 'registration'))
    const bestWager = casinos
      .map(c => ({ c, b: c.bonuses.find(b => b.type === 'deposit') }))
      .map(x => ({ ...x, w: x.b ? wagerNumber(x.b.wagering) : null }))
      .filter(x => x.w !== null)
      .sort((a, b) => (a.w as number) - (b.w as number))[0]
    const paragraphs = [
      `${game.name} есть в ${casinos.length} ${casinos.length === 1 ? 'казино' : 'казино'} нашего рейтинга. Выше всех по оценке — ${casinos.slice(0, 3).map(c => `${c.name} (${c.rating})`).join(', ')}.`,
    ]
    if (withReg.length) paragraphs.push(`Попробовать игру без вложений можно с бездепозитными фриспинами: их дают ${withReg.map(c => c.name).join(', ')}. Фриспины обычно привязаны к конкретному слоту из правил акции, поэтому ${game.name} может в него не входить — проверьте условия.`)
    if (bestWager?.b) paragraphs.push(`Если играете с бонусом на депозит, самый низкий вейджер среди этих казино — у ${bestWager.c.name}: ${bestWager.b.amount}, ${bestWager.b.wagering}. ${game.type === 'slot' ? 'Слоты обычно засчитываются в отыгрыш на 100%.' : 'Ставки в краш- и live-играх часто не засчитываются в отыгрыш бонуса или засчитываются частично — уточните в правилах.'}`)
    out.push({ h: `В каком казино играть в ${game.name}`, paragraphs })
  }

  out.push({
    h: 'Демо-режим и игра на деньги',
    paragraphs: [
      `В большинстве казино ${game.name} можно запустить в демо-режиме на виртуальные кредиты — без регистрации или сразу после неё. Демо подходит, чтобы разобраться в правилах и бонусной игре, но не показывает, как часто вы будете выигрывать на реальной дистанции.`,
      'Перед игрой на деньги определите сумму, которую готовы потерять, и поставьте лимит депозита в личном кабинете. Стратегий, которые меняют RTP или результат раундов, не существует: результат каждого спина определяет генератор случайных чисел.',
    ],
  })

  return out
}

export function buildProviderSections(p: Provider): TextSection[] {
  const pg = games.filter(g => g.providerSlug === p.slug)
  const rtps = pg.map(g => ({ g, r: rtpNum(g.rtp) })).filter((x): x is { g: Game; r: number } => x.r !== null)
  const out: TextSection[] = []

  out.push({
    h: `О провайдере ${p.name}`,
    paragraphs: [
      `${p.name} — разработчик игр для онлайн-казино (${p.country}), на рынке с ${p.founded} года. В портфолио ${p.gameCount}+ игр, лицензии: ${p.licenses.join(', ')}. Направления: ${p.tags.map(t => (/^[А-ЯЁ][а-яё]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join(', ')}.`,
      p.description,
    ],
  })

  if (rtps.length) {
    const sorted = [...rtps].sort((a, b) => b.r - a.r)
    const avg = rtps.reduce((a, x) => a + x.r, 0) / rtps.length
    const vol: Record<string, number> = {}
    pg.forEach(g => { vol[g.volatility] = (vol[g.volatility] ?? 0) + 1 })
    const volNames: Record<string, string> = { low: 'низкой', medium: 'средней', high: 'высокой', 'very-high': 'очень высокой' }
    const topVol = Object.entries(vol).sort((a, b) => b[1] - a[1])[0]
    out.push({
      h: `RTP и волатильность игр ${p.name}`,
      paragraphs: [
        `Средний RTP ${rtps.length} ${rtps.length === 1 ? 'игры' : 'игр'} ${p.name} в нашем каталоге — ${fmt(avg)}%. Самый высокий — у ${sorted[0].g.name} (${sorted[0].g.rtp})${sorted.length > 1 ? `, самый низкий — у ${sorted[sorted.length - 1].g.name} (${sorted[sorted.length - 1].g.rtp})` : ''}.`,
        topVol ? `Большинство игр провайдера в каталоге — ${volNames[topVol[0]]} волатильности (${topVol[1]} из ${pg.length}). ${topVol[0] === 'high' || topVol[0] === 'very-high' ? 'Такие игры подходят для охоты за крупным выигрышем, но для отыгрыша бонусов удобнее слоты со средней волатильностью.' : 'Такие игры удобны для отыгрыша бонусов: баланс меняется плавнее.'}` : '',
      ].filter(Boolean),
    })
  }

  const slugs = Array.from(new Set(pg.flatMap(g => g.casinoSlugs)))
  const casinos = services.filter(s => slugs.includes(s.slug)).sort((a, b) => b.rating - a.rating)
  if (casinos.length) {
    out.push({
      h: `Где играть в игры ${p.name}`,
      paragraphs: [
        `Игры ${p.name} доступны в ${casinos.length} казино нашего рейтинга: ${casinos.map(c => c.name).join(', ')}. Набор игр в разных казино отличается — список конкретных игр указан на странице каждой игры.`,
        'Перед игрой на деньги проверьте, что игра запускается с официального сервера провайдера: в правилах игры должен быть указан RTP и название разработчика.',
      ],
    })
  }
  return out
}
