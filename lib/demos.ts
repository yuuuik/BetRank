import { games, type Game } from '@/lib/games'

// Демо встроены в страницы игр: iframe открывает публичный демо-запуск самого провайдера.
// Файлы игр у нас не хранятся, поэтому провайдер может отключить демо или закрыть его для страны.
// Wazdan запрещает показывать свои игры на чужих сайтах, поэтому его демо здесь нет.

/** Когда сверяли RTP, максимальные выигрыши и демо с сайтами провайдеров */
export const FACTS_CHECKED_AT = '2026-12-24'

const pp = (s: string) => `https://www.pragmaticplay.com/en/games/${s}/`
const evo = (host: string, s: string) => `https://${host}/games/${s}`
const png = (s: string) => `https://www.playngo.com/games/${s}`
const push = (s: string) => `https://www.pushgaming.com/games/${s}.html`

// Страницы игр у провайдеров: по ним сверяли факты. На сайте эти ссылки не показываем.
const PROVIDER_PAGES: Record<string, string> = {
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
  'diamond-vapor': 'https://endorphina.com/games/diamond-vapor',
  'lucky-streak-3': 'https://endorphina.com/games/lucky-streak-3',
  'tower-rush': 'https://galaxsys.co/games/tower-rush/',
  'squealin-riches': 'https://pearfiction.com/games/squealin-riches/',
  'banana-party': 'https://ct-interactive.com/games/games-library/banana-party',
  aviamasters: 'https://bgaming.com/games/aviamasters',
  'elvis-frog-in-vegas': 'https://bgaming.com/games/elvis-frog-in-vegas',
  'bonanza-billion': 'https://bgaming.com/games/bonanza-billion',
  'ramses-book': 'https://gamomat.com/games/ramses-book/',
  'crystal-ball': 'https://gamomat.com/games/crystal-ball/',
  'books-and-bulls': 'https://gamomat.com/games/books-bulls/',
  kingmaker: 'https://www.bigtimegaming.com/games/kingmaker',
  chocolates: 'https://www.bigtimegaming.com/games/chocolates',
  'vikings-go-berzerk': 'https://yggdrasilgaming.com/games/vikings-go-berzerk',
  'valley-of-the-gods': 'https://yggdrasilgaming.com/games/valley-of-the-gods',
  'valley-of-the-gods-2': 'https://yggdrasilgaming.com/games/valley-of-the-gods-2',
  'big-bad-wolf': 'https://quickspin.com/slots/big-bad-wolf/',
  'fire-in-the-hole': evo('playin.com', 'fire-in-the-hole'),
  deadwood: evo('playin.com', 'deadwood'),
  'road-rage': evo('playin.com', 'road-rage'),
  'bonanza-megaways': evo('playin.com', 'bonanza'),
  'extra-chilli': evo('playin.com', 'extra-chilli'),
  'white-rabbit': evo('playin.com', 'white-rabbit'),
  'gonzos-gold': evo('playin.com', 'gonzos-gold'),
  'dragon-s-luck-megaways': evo('playin.com', 'dragons-luck-megaways'),
  'pirates-plenty': evo('redtiger.com', 'pirates-plenty'),
  '9-lions': evo('wazdan.com', '9-lions'),
  'power-of-gods': evo('wazdan.com', 'power-of-gods-egypt'),
  'magic-stars-9': evo('wazdan.com', 'magic-stars-9'),
  'hot-slot-777': evo('wazdan.com', 'hot-slot-777-cash-out'),
  'hot-slot-777-coins': evo('wazdan.com', 'hot-slot-777-coins'),
}

/** Адрес для iframe: у части провайдеров отдельный запуск для телефона */
export interface DemoEmbed { desktop: string; mobile: string }

const both = (f: (channel: 'desktop' | 'mobile') => string): DemoEmbed => ({ desktop: f('desktop'), mobile: f('mobile') })
const same = (url: string): DemoEmbed => ({ desktop: url, mobile: url })
const each = <T,>(ids: Record<string, T>, f: (id: T) => DemoEmbed) =>
  Object.fromEntries(Object.entries(ids).map(([slug, id]) => [slug, f(id)]))

const EMBEDS: Record<string, DemoEmbed> = {
  ...each({
    'gates-of-olympus': 'vs20olympgate', 'gates-of-olympus-1000': 'vs20olympx', 'gates-of-olympus-2500': 'vs20olympmmd',
    'gates-of-olympus-super-scatter': 'vs20olympgold', 'sweet-bonanza': 'vs20fruitsw', 'sweet-bonanza-xmas': 'vs20sbxmas',
    'sweet-bonanza-1000': 'vs20fruitswx', 'sweet-bonanza-2500': 'vs20swbon2500', 'sweet-bonanza-super-scatter': 'vs20swbonsup',
    'sweet-rush-bonanza': 'vs20swrbon', 'sugar-rush': 'vs20sugarrush', 'sugar-rush-1000': 'vs20sugarrushx',
    'sugar-rush-super-scatter': 'vs20sugrushss', 'the-dog-house': 'vs20doghouse', 'the-dog-house-megaways': 'vswaysdogs',
    'the-dog-house-megaways-1000': 'vswaysdh1000', 'the-dog-house-royal-hunt': 'vs20dhsuper', 'the-dog-house-dog-or-alive': 'vs20doghouse2',
    'the-dog-house-muttley-crew': 'vs20dhcluster2', 'big-bass-bonanza': 'vs10bbbonanza', 'big-bass-bonanza-1000': 'vs10bbbnz1000',
    'big-bass-splash': 'vs10txbigbass', 'starlight-princess': 'vs20starlight', 'starlight-princess-1000': 'vs20starlightx',
    'wolf-gold': 'vs25wolfgold', 'wild-west-gold': 'vs40wildwest', 'fruit-party': 'vs20fruitparty', 'the-hand-of-midas': 'vs20midas',
    'floating-dragon': 'vs10floatdrg', 'gems-bonanza': 'vs20goldfever', 'buffalo-king-megaways': 'vswaysbufking',
    'chilli-heat-megaways': 'vswayschilheat', 'hot-to-burn': 'vs5hotburn', '5-lions-gold': 'vs243lionsgold',
    'madame-destiny-megaways': 'vswaysmadame', 'hot-fiesta': 'vs25hotfiesta', 'aztec-gems': 'vs5aztecgems', 'pirate-gold': 'vs40pirate',
  }, id => same(`https://demogamesfree.pragmaticplay.net/gs2c/openGame.do?gameSymbol=${id}&websiteUrl=https%3A%2F%2Fwww.betrank.win&jurisdiction=99&lang=ru&cur=RUB`)),
  ...each({
    'book-of-dead': 'bookofdead', reactoonz: 'reactoonz', 'reactoonz-2': 'reactoonztwo', 'legacy-of-egypt': 'legacyofegypt',
    'moon-princess': 'moonprincess', 'rise-of-olympus': 'riseofolympus', 'rise-of-olympus-100': 'riseofolympus100',
    'tome-of-madness': 'tomeofmadness', 'fire-joker': 'firejoker', 'hugo-2': 'hugotwo', 'cat-wilde': 'doomofdead',
  }, id => both(ch => `https://released.playngonetwork.com/casino/ContainerLauncher?pid=2&gid=${id}&lang=ru_RU&practice=1&channel=${ch}&demo=2`)),
  // Nolimit City, NetEnt, Red Tiger и Big Time Gaming — общий плеер группы Evolution
  ...each({
    'san-quentin': 'SanQuentin', mental: 'Mental', 'tombstone-rip': 'TombstoneRip', 'folsom-prison': 'FolsomPrison', 'punk-rocker': 'PunkRocker',
    'barbarian-fury': 'BarbarianFury', 'fire-in-the-hole': 'FireInTheHole', deadwood: 'Deadwood', 'road-rage': 'RoadRage',
    starburst: 'starburstr000000', 'gonzo-quest': 'eldorado00000000', 'dead-or-alive-2': 'deadoralive2fb00', narcos: 'narcos0000000000',
    'fruit-shop': 'fruitshop0000000', 'twin-spin': 'twinspin00000000', 'blood-suckers-2': 'bloodsuckers2000', 'jack-hammer-2': 'jackhammer200000',
    'gonzos-gold': 'gonzosgoldr30000', 'dragons-luck': 'dragonsluck00000', 'lucky-wizard': 'luckywizard00000', 'piggy-riches-megaways': 'piggyrichesmegaw',
    'gonzos-quest-megaways': 'gonzosqumegaways', 'dragon-s-luck-megaways': 'dragonsluckmegaw', 'pirates-plenty': 'piratesplenty000',
    'bonanza-megaways': 'bonanzav60000000', 'extra-chilli': 'extrachilliv2000', 'white-rabbit': 'whiterabbitv4000', chocolates: 'chocolatesv10000',
  }, id => same(`https://playin.com/embed/v1/demo/${id}`)),
  ...each({ 'wanted-dead-or-a-wild': 1067, 'chaos-crew': 1059, 'chaos-crew-2': 1352 },
    id => both(ch => `https://static-live.hacksawgaming.com/launcher/static-launcher.html?gameid=${id}&language=en&channel=${ch}&token=123131&currency=EUR&partner=demo&mode=demo`)),
  ...each({ 'jammin-jars': 'jammin-jars', 'jammin-jars-2': 'jammin-jars-2', 'razor-shark': 'razor-shark', 'fat-santa': 'fat-santa', 'fat-banker': 'fat-banker', 'wild-swarm': 'wild-swarm' },
    id => same(`https://www.pushgaming.com/games/play/${id}.html`)),
  ...each({ aviator: 'aviator', mines: 'mines', plinko: 'plinko', dice: 'dice', balloon: 'balloon', hilo: 'hi-lo', goal: 'goal' },
    id => same(`https://demo.spribe.io/launch/${id}?currency=USD&lang=RU`)),
  ...each({ 'sakura-fortune': 'sakurafortune', 'wins-of-fortune': 'winsoffortune', 'big-bad-wolf': 'bigbadwolf90' }, id => ({
    desktop: `https://d1oij17g4yikkz.cloudfront.net/casino/quickspin/${id}/index.html?gameid=${id}&moneymode=fun&partnerid=quickspin`,
    mobile: `https://d1oij17g4yikkz.cloudfront.net/mcasino/quickspin/${id}/index.html?moneymode=fun`,
  })),
  'sticky-bandits': same('https://d1oij17g4yikkz.cloudfront.net/mcasino/quickspin/stickybandits/index.html?moneymode=fun'),
  ...each({ 'fruit-warp': 'tk-fruittime', 'birds-on-a-wire': 'tk-birds-a' },
    id => both(ch => `https://forfun.thunderkick.com/gamelauncher/play/generic?device=${ch}&gameId=${id}&operatorId=2&playMode=demo`)),
  ...each({ 'wild-toro': 10014, 'sam-on-the-beach': 10016, 'nitropolis-4': 10188 },
    id => both(ch => `https://gamelauncher-stage.contentmedia.eu/1.0/game/?gameid=${id}&operatorid=44&mode=demo&currency=EUR&device=${ch}&token=webdemo&language=en_gb`)),
  ...each({ 'vikings-go-berzerk': 10147, 'valley-of-the-gods': 10094, 'valley-of-the-gods-2': 10114 },
    id => same(`https://staticdemo.yggdrasilgaming.com/init/launchClient.html?gameid=${id}&lang=en&currency=EUR&org=Demo&key=&fullscreen=yes`)),
  ...each({ aviamasters: 'Aviamasters', 'elvis-frog-in-vegas': 'ElvisFrog', 'bonanza-billion': 'BonanzaBillion' },
    id => same(`https://demo.bgaming-network.com/play/${id}/FUN?server=demo&locale=ru`)),
  'tower-rush': both(ch => `https://galaxsys-games.com/fg-towerrush-client/game/?activeGameId=90&partnerId=2112&token=&playerId=0&culture=ru&isDemo=true&isMobile=${ch === 'mobile'}&referer=&isFeatureMessagePackEnabled=true&isMessagePackEnabled=false&backUrl=galaxsys-gamesalt4-54rg78cw.com/fg-towerrush-api&gameKindName=TowerRush&gameTypeName=TowerRush&mode=2&partnerPlayerId=`),
  'banana-party': same('https://rgs-stage.ctrgs.com/downloader.act?game_id=1068&ic=tb/47a9e00d10432d7e07c971a3ee410807&lang=ru'),
  jetx: same('https://eu-server.ssgportal.com/GameLauncher/Loader.aspx?GameCategory=JetXNew&GameName=JetX&Token=DEMO_EXH&PortalName=DEMO'),
  'balloon-smartsoft': same('https://eu-server.ssgportal.com/GameLauncher/Loader.aspx?GameCategory=Games&GameName=Balloon&Token=DEMO&PortalName=DEMO&Lang=en'),
}

// На этих страницах провайдер не показывает RTP: значение у нас из открытых источников
const RTP_NOT_PUBLISHED = new Set([
  'book-of-dead', 'reactoonz', 'reactoonz-2', 'legacy-of-egypt', 'moon-princess', 'rise-of-olympus', 'rise-of-olympus-100',
  'tome-of-madness', 'fire-joker', 'hugo-2', 'cat-wilde', 'jammin-jars', 'jammin-jars-2', 'razor-shark', 'fat-santa',
  'fat-banker', 'wild-swarm', 'aviator', 'mines', 'plinko', 'dice', 'balloon', 'hilo', 'goal', 'sakura-fortune',
  'sticky-bandits', 'wins-of-fortune', 'wild-toro', 'sam-on-the-beach', 'nitropolis-4', 'big-bad-wolf', 'dragon-s-luck-megaways',
])

/** RTP в каталоге совпадает с тем, что указан на странице игры у провайдера */
export const rtpFromProvider = (slug: string) => slug in PROVIDER_PAGES && !RTP_NOT_PUBLISHED.has(slug)

export const demoEmbed = (slug: string): DemoEmbed | undefined => EMBEDS[slug]

export const demoGames: Game[] = games.filter(g => g.slug in EMBEDS)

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
