import { games, type Game } from '@/lib/games'

// Официальные страницы игр у провайдеров, где есть кнопка запуска демо.
// Каждый адрес проверен вручную или скриптом: страница открывается и относится к этой игре.
// Игры без проверенной страницы сюда не добавляем — тогда блок демо на странице не показывается.

/** Когда сверяли RTP, максимальные выигрыши и ссылки на демо с сайтами провайдеров */
export const FACTS_CHECKED_AT = '2026-12-24'

const pp = (s: string) => `https://www.pragmaticplay.com/en/games/${s}/`
const evo = (host: string, s: string) => `https://${host}/games/${s}`
const png = (s: string) => `https://www.playngo.com/games/${s}`
const push = (s: string) => `https://www.pushgaming.com/games/${s}.html`

const DEMO_URLS: Record<string, string> = {
  // Pragmatic Play
  'gates-of-olympus': pp('gates-of-olympus'),
  'gates-of-olympus-1000': pp('gates-of-olympus-1000'),
  'gates-of-olympus-2500': pp('gates-of-olympus-2500'),
  'gates-of-olympus-super-scatter': pp('gates-of-olympus-super-scatter'),
  'sweet-bonanza': pp('sweet-bonanza-slot'),
  'sweet-bonanza-xmas': pp('sweet-bonanza-xmas-slot'),
  'sweet-bonanza-1000': pp('sweet-bonanza-1000'),
  'sweet-bonanza-2500': pp('sweet-bonanza-2500'),
  'sweet-bonanza-super-scatter': pp('sweet-bonanza-super-scatter'),
  'sweet-rush-bonanza': pp('sweet-rush-bonanza'),
  'sugar-rush': pp('sugar-rush'),
  'sugar-rush-1000': pp('sugar-rush-1000'),
  'sugar-rush-super-scatter': pp('sugar-rush-super-scatter'),
  'the-dog-house': pp('the-dog-house-slot'),
  'the-dog-house-megaways': pp('the-dog-house-megaways-slot'),
  'the-dog-house-megaways-1000': pp('the-dog-house-megaways-1000'),
  'the-dog-house-royal-hunt': pp('the-dog-house-royal-hunt'),
  'the-dog-house-dog-or-alive': pp('the-dog-house-dog-or-alive'),
  'the-dog-house-muttley-crew': pp('the-dog-house-muttley-crew'),
  'big-bass-bonanza': pp('big-bass-bonanza'),
  'big-bass-bonanza-1000': pp('big-bass-bonanza-1000'),
  'big-bass-splash': pp('big-bass-splash'),
  'starlight-princess': pp('starlight-princess'),
  'starlight-princess-1000': pp('starlight-princess-1000'),
  'wolf-gold': pp('wolf-gold-slot'),
  'wild-west-gold': pp('wild-west-gold-slot'),
  'fruit-party': pp('fruit-party-slot'),
  'the-hand-of-midas': pp('the-hand-of-midas'),
  'floating-dragon': pp('floating-dragon-hold-and-spin'),
  'gems-bonanza': pp('gems-bonanza'),
  spaceman: pp('spaceman'),
  'buffalo-king-megaways': pp('buffalo-king-megaways'),
  'chilli-heat-megaways': pp('chilli-heat-megaways'),
  'hot-to-burn': pp('hot-to-burn-slot'),
  '5-lions-gold': pp('5-lions-gold-slot'),
  'madame-destiny-megaways': pp('madame-destiny-megaways'),
  'hot-fiesta': pp('hot-fiesta'),
  'aztec-gems': pp('aztec-gems-slot'),
  'pirate-gold': pp('pirate-gold-slot'),
  // Nolimit City
  'san-quentin': evo('nolimitcity.com', 'san-quentin'),
  mental: evo('nolimitcity.com', 'mental'),
  'tombstone-rip': evo('nolimitcity.com', 'tombstone-rip'),
  'folsom-prison': evo('nolimitcity.com', 'folsom-prison'),
  'punk-rocker': evo('nolimitcity.com', 'punk-rocker'),
  'barbarian-fury': evo('nolimitcity.com', 'barbarian-fury'),
  // NetEnt
  starburst: evo('netent.com', 'starburst'),
  'gonzo-quest': evo('netent.com', 'gonzos-quest'),
  'dead-or-alive-2': evo('netent.com', 'dead-or-alive-2'),
  narcos: evo('netent.com', 'narcos'),
  'fruit-shop': evo('netent.com', 'fruit-shop'),
  'twin-spin': evo('netent.com', 'twin-spin'),
  'blood-suckers-2': evo('netent.com', 'blood-suckers-2'),
  'jack-hammer-2': evo('netent.com', 'jack-hammer-2'),
  // Red Tiger
  'dragons-luck': evo('redtiger.com', 'dragons-luck'),
  'lucky-wizard': evo('redtiger.com', 'lucky-wizard'),
  'piggy-riches-megaways': evo('redtiger.com', 'piggy-riches-megaways'),
  'gonzos-quest-megaways': evo('redtiger.com', 'gonzos-quest-megaways'),
  // Hacksaw Gaming
  'wanted-dead-or-a-wild': evo('www.hacksawgaming.com', 'wanted-dead-or-a-wild'),
  'chaos-crew': evo('www.hacksawgaming.com', 'chaos-crew'),
  'chaos-crew-2': evo('www.hacksawgaming.com', 'chaos-crew-2'),
  // Play'n GO
  'book-of-dead': png('book-of-dead'),
  reactoonz: png('reactoonz'),
  'reactoonz-2': png('reactoonz-2'),
  'legacy-of-egypt': png('legacy-of-egypt'),
  'moon-princess': png('moon-princess'),
  'rise-of-olympus': png('rise-of-olympus'),
  'rise-of-olympus-100': png('rise-of-olympus-100'),
  'tome-of-madness': png('tome-of-madness'),
  'fire-joker': png('fire-joker'),
  'hugo-2': png('hugo-2'),
  'cat-wilde': png('cat-wilde-and-the-doom-of-dead'),
  // Push Gaming
  'jammin-jars': push('jammin-jars'),
  'jammin-jars-2': push('jammin-jars-2'),
  'razor-shark': push('razor-shark'),
  'fat-santa': push('fat-santa'),
  'fat-banker': push('fat-banker'),
  'wild-swarm': push('wild-swarm'),
  // Spribe
  aviator: evo('spribe.co', 'aviator'),
  mines: evo('spribe.co', 'mines'),
  plinko: evo('spribe.co', 'plinko'),
  dice: evo('spribe.co', 'dice'),
  balloon: evo('spribe.co', 'balloon'),
  hilo: evo('spribe.co', 'hilo'),
  goal: evo('spribe.co', 'goal'),
  // остальные
  'sakura-fortune': 'https://quickspin.com/slots/sakura-fortune/',
  'sticky-bandits': 'https://quickspin.com/slots/sticky-bandits/',
  'wins-of-fortune': 'https://quickspin.com/slots/wins-of-fortune/',
  'fruit-warp': 'https://www.thunderkick.com/games/fruit-warp/',
  'birds-on-a-wire': 'https://www.thunderkick.com/games/birds-on-a-wire/',
  'book-of-santa': 'https://endorphina.com/games/book-of-santa',
  'hit-slot-2021': 'https://endorphina.com/games/2021-hit-slot',
  'buffalo-50': 'https://endorphina.com/games/buffalo-50',
  'wild-toro': 'https://www.elk-studios.com/games/wild-toro/',
  'sam-on-the-beach': 'https://www.elk-studios.com/games/sam-on-the-beach/',
  'nitropolis-4': 'https://www.elk-studios.com/games/nitropolis-4/',
  kingmaker: 'https://www.bigtimegaming.com/games/kingmaker',
  chocolates: 'https://www.bigtimegaming.com/games/chocolates',
  'vikings-go-berzerk': 'https://yggdrasilgaming.com/games/vikings-go-berzerk',
  'valley-of-the-gods': 'https://yggdrasilgaming.com/games/valley-of-the-gods',
  'valley-of-the-gods-2': 'https://yggdrasilgaming.com/games/valley-of-the-gods-2',
}

// На этих страницах провайдер не показывает RTP: значение у нас из открытых источников
const RTP_NOT_PUBLISHED = new Set([
  'book-of-dead', 'reactoonz', 'reactoonz-2', 'legacy-of-egypt', 'moon-princess', 'rise-of-olympus', 'rise-of-olympus-100',
  'tome-of-madness', 'fire-joker', 'hugo-2', 'cat-wilde', 'jammin-jars', 'jammin-jars-2', 'razor-shark', 'fat-santa',
  'fat-banker', 'wild-swarm', 'aviator', 'mines', 'plinko', 'dice', 'balloon', 'hilo', 'goal', 'sakura-fortune',
  'sticky-bandits', 'wins-of-fortune', 'wild-toro', 'sam-on-the-beach', 'nitropolis-4',
])

/** RTP в каталоге совпадает с тем, что указан на странице игры у провайдера */
export const rtpFromProvider = (slug: string) => slug in DEMO_URLS && !RTP_NOT_PUBLISHED.has(slug)

export const demoUrl = (slug: string): string | undefined => DEMO_URLS[slug]

export const demoGames: Game[] = games.filter(g => g.slug in DEMO_URLS)

// Серии слотов: по ним люди ищут конкретные версии («1000», «Megaways», «Super Scatter»)
const SERIES: { name: string; test: RegExp }[] = [
  { name: 'The Dog House', test: /^The Dog House/ },
  { name: 'Gates of Olympus', test: /^Gates of Olympus/ },
  { name: 'Sweet Bonanza', test: /^Sweet (Rush )?Bonanza/ },
  { name: 'Sugar Rush', test: /^(Sugar Rush|Sweet Rush Bonanza)/ },
  { name: 'Big Bass', test: /^Big Bass/ },
  { name: 'Starlight Princess', test: /^Starlight Princess/ },
  { name: 'Money Train', test: /^Money Train/ },
  { name: 'Reactoonz', test: /^Reactoonz/ },
  { name: 'Rise of Olympus', test: /^Rise of Olympus/ },
  { name: 'Jammin’ Jars', test: /^Jammin/ },
  { name: 'Chaos Crew', test: /^Chaos Crew/ },
  { name: 'Valley of the Gods', test: /^Valley of the Gods/ },
  { name: 'Hot Slot', test: /^Hot Slot/ },
]

/** Другие версии той же игры; пусто, если серии нет */
export function seriesOf(game: Game): { name: string; items: Game[] } | null {
  const s = SERIES.find(x => x.test.test(game.name))
  if (!s) return null
  const items = games.filter(g => s.test.test(g.name))
  return items.length > 1 ? { name: s.name, items } : null
}
