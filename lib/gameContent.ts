import type { Game } from '@/lib/games'
import { games, CASINO_LISTS_CHECKED_AT } from '@/lib/games'
import { formatRuDate } from '@/lib/site'
import { services } from '@/lib/data'
import type { Provider } from '@/lib/providers'
import { wagerNumber } from '@/lib/reviewContent'
import { demoEmbed } from '@/lib/demos'

// Разделы для страниц игр и провайдеров, собранные из данных: RTP, волатильность,
// максимальный выигрыш, список казино с игрой и их бонусы. Без выдуманных фактов.

/** Откуда известно, что студия есть в казино. У игр 1Win каталог не нужен: они выходят только на 1Win. */
const checkedNote = (providerSlug: string) => providerSlug === '1win-games' ? '' : `Наличие студии сверили по каталогам AskGamblers и LCB ${formatRuDate(CASINO_LISTS_CHECKED_AT)} года. `

export interface TextSection { h: string; paragraphs: string[] }

// «96.2–97.6%» — провайдер выпускает версии с разным RTP, в расчётах берём середину
const rtpNums = (r: string) => (r.replace(/,/g, '.').match(/\d+(\.\d+)?/g) ?? []).map(Number)
const rtpNum = (r: string) => {
  const n = rtpNums(r)
  return n.length ? n.reduce((a, b) => a + b, 0) / n.length : null
}
const fmt = (n: number) => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 })

const volText: Record<NonNullable<Game['volatility']>, string> = {
  low: 'низкая: выигрыши выпадают часто, но они небольшие. Баланс меняется плавно, такой игрой удобно отыгрывать бонусы',
  medium: 'средняя: баланс между частотой и размером выигрышей. Подходит и для отыгрыша бонусов, и для игры на крупный выигрыш',
  'medium-high': 'выше средней: выигрыши чуть реже обычного, зато крупнее. Держите запас хотя бы на сотню ставок',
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
    const range = rtpNums(game.rtp)
    const paragraphs = [
      range.length > 1 ? `RTP (return to player) ${game.name} — ${game.rtp}: провайдер выпускает версии с разным значением, какую подключить, решает казино. Это теоретический процент возврата на очень длинной дистанции: из каждых 100 000 ₽ ставок игра в среднем возвращает от ${fmt(1000 * range[0])} до ${fmt(1000 * range[1])} ₽. На коротких сессиях результат может отличаться от RTP в любую сторону.` :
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

  const mw = parseFloat(game.maxWin.replace(/\s/g, '').replace(',', '.'))
  if (game.volatility || game.maxWin) out.push({
    h: !game.volatility ? 'Максимальный выигрыш' : game.maxWin ? 'Волатильность и максимальный выигрыш' : `Волатильность ${game.name}`,
    paragraphs: [
      ...(game.volatility ? [`Волатильность ${game.name} — ${volText[game.volatility]}.`] : []),
      ...(game.maxWin ? [`Максимальный выигрыш — ${game.maxWin} от ставки.${Number.isFinite(mw) ? ` При ставке 100 ₽ теоретический максимум — ${fmt(mw * 100)} ₽. Такие выигрыши случаются крайне редко, рассчитывать на них не стоит.` : ''}`] : []),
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
      `Игры ${game.provider} есть в ${casinos.length} казино нашего рейтинга. Выше всех по оценке — ${casinos.slice(0, 3).map(c => `${c.name} (${c.rating})`).join(', ')}. ${checkedNote(game.providerSlug)}Отдельной игры в лобби может не быть, поэтому перед депозитом найдите ${game.name} через поиск по названию.`,
    ]
    if (withReg.length && game.type === 'slot') paragraphs.push(`Попробовать игру без вложений можно с бездепозитными фриспинами: их дают ${withReg.map(c => c.name).join(', ')}. Фриспины обычно привязаны к конкретному слоту из правил акции, поэтому ${game.name} может в него не входить — проверьте условия.`)
    if (bestWager?.b) paragraphs.push(`Если играете с бонусом на депозит, самый низкий вейджер среди этих казино — у ${bestWager.c.name}: ${bestWager.b.amount}, ${bestWager.b.wagering}. ${game.type === 'slot' ? 'Слоты обычно засчитываются в отыгрыш на 100%.' : 'Ставки в краш- и live-играх часто не засчитываются в отыгрыш бонуса или засчитываются частично — уточните в правилах.'}`)
    out.push({ h: `В каком казино играть в ${game.name}`, paragraphs })
  }

  const limits = 'Перед игрой на деньги определите сумму, которую готовы потерять, и поставьте лимит депозита в личном кабинете. Стратегий, которые меняют RTP или результат раундов, не существует: исход каждого раунда случаен.'
  if (game.type === 'live') {
    out.push({
      h: `Есть ли демо у ${game.name}`,
      paragraphs: [
        `Нет: ${game.name} идёт в прямом эфире из студии, поэтому бесплатного режима с виртуальными кредитами у игры не бывает. Зато за столом можно наблюдать без ставок — так удобно разобраться в правилах и темпе раундов.`,
        limits,
      ],
    })
  } else if (demoEmbed(game.slug)) {
    out.push({ h: 'Перед игрой на деньги', paragraphs: [
      game.type === 'slot'
        ? `В демо ${game.name} проверьте три вещи: как часто приходит бонусная игра, на сколько ставок хватает баланса и какой RTP указан в правилах. Потом сравните RTP с тем, что показывает казино: версии могут отличаться.`
        : `В демо ${game.name} сыграйте 50–100 раундов с той ставкой, которую планируете делать на деньги. Так видно, как быстро уходит баланс при выбранной тактике и удобно ли вовремя забирать выигрыш.`,
      limits,
    ] })
  } else {
    out.push({ h: 'Демо-режим и игра на деньги', paragraphs: [
      `Демо ${game.name} у нас нет: провайдер не публикует его в открытом доступе или не разрешает запускать на других сайтах. Во многих казино слоты открываются в бесплатном режиме прямо из лобби: наведите курсор на игру и выберите «Демо». Он подходит, чтобы разобраться в правилах, но не показывает, как часто вы будете выигрывать.`,
      limits,
    ] })
  }

  return out
}

export function buildProviderSections(p: Provider): TextSection[] {
  const pg = games.filter(g => g.providerSlug === p.slug)
  const rtps = pg.map(g => ({ g, r: rtpNum(g.rtp) })).filter((x): x is { g: Game; r: number } => x.r !== null)
  const out: TextSection[] = []

  out.push({
    h: `О провайдере ${p.name}`,
    paragraphs: [
      `${p.name} — разработчик игр для онлайн-казино (${p.country}), на рынке с ${p.founded} года. В портфолио ${p.gameCount}+ игр${p.licenses.length ? `, лицензии: ${p.licenses.join(', ')}` : ''}. Направления: ${p.tags.map(t => (/^[А-ЯЁ][а-яё]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join(', ')}.`,
      p.description,
    ],
  })

  if (rtps.length) {
    const sorted = [...rtps].sort((a, b) => b.r - a.r)
    const avg = rtps.reduce((a, x) => a + x.r, 0) / rtps.length
    const vol: Record<string, number> = {}
    pg.forEach(g => { if (g.volatility) vol[g.volatility] = (vol[g.volatility] ?? 0) + 1 })
    const volNames: Record<string, string> = { low: 'низкой', medium: 'средней', 'medium-high': 'выше средней', high: 'высокой', 'very-high': 'очень высокой' }
    const topVol = Object.entries(vol).sort((a, b) => b[1] - a[1])[0]
    out.push({
      h: `RTP и волатильность игр ${p.name}`,
      paragraphs: [
        rtps.length === 1 ? `RTP ${sorted[0].g.name} — ${sorted[0].g.rtp}. Других игр ${p.name} с известным RTP в нашем каталоге пока нет.` :
        `Средний RTP ${rtps.length} игр ${p.name} в нашем каталоге — ${fmt(avg)}%. Самый высокий — у ${sorted[0].g.name} (${sorted[0].g.rtp})${sorted[0].r > sorted[sorted.length - 1].r ? `, самый низкий — у ${sorted[sorted.length - 1].g.name} (${sorted[sorted.length - 1].g.rtp})` : ''}.`,
        topVol && pg.length > 1 && topVol[1] > pg.length / 2 ? `Большинство игр провайдера в каталоге — ${volNames[topVol[0]]} волатильности (${topVol[1]} из ${pg.length}). ${topVol[0] === 'high' || topVol[0] === 'very-high' ? 'Такие игры подходят для охоты за крупным выигрышем, но для отыгрыша бонусов удобнее слоты со средней волатильностью.' : 'Такие игры удобны для отыгрыша бонусов: баланс меняется плавнее.'}` : '',
      ].filter(Boolean),
    })
  }

  const slugs = Array.from(new Set(pg.flatMap(g => g.casinoSlugs)))
  const casinos = services.filter(s => slugs.includes(s.slug)).sort((a, b) => b.rating - a.rating)
  if (casinos.length) {
    out.push({
      h: `Где играть в игры ${p.name}`,
      paragraphs: [
        `Игры ${p.name} доступны в ${casinos.length} казино нашего рейтинга: ${casinos.map(c => c.name).join(', ')}. ${checkedNote(p.slug)}Набор игр у казино разный, поэтому нужный слот лучше сначала найти в лобби.`,
        'Перед игрой на деньги проверьте, что игра запускается с официального сервера провайдера: в правилах игры должен быть указан RTP и название разработчика.',
      ],
    })
  }
  return out
}
