import { Service, BonusOffer, PaymentMethod } from '@/types'
import { services } from '@/lib/data'
import { YEAR } from '@/lib/site'

// Развёрнутый текст обзора казино. Все цифры берутся из lib/data.ts и сравниваются
// с остальными площадками рейтинга — поэтому каждый обзор получается своим, без выдуманных фактов.

export interface ReviewSection {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  steps?: string[]
  /** абзацы после списка */
  outro?: string[]
}

export interface ReviewContent {
  sections: ReviewSection[]
  faq: { question: string; answer: string }[]
}

const CURRENT_YEAR = Number(YEAR)

// Русское написание брендов: в поиске казино ищут и так, и так («обзор риобет», «riobet обзор»)
export const RU_NAMES: Record<string, string> = {
  jozz: 'Джозз', booi: 'Буй', fugu: 'Фугу', '1win': '1вин', vavada: 'Вавада', ramenbet: 'Раменбет',
  'casino-x': 'Казино Икс', joycasino: 'Джойказино', riobet: 'Риобет', monro: 'Монро', starda: 'Старда',
  jet: 'Джет', rox: 'Рокс', martin: 'Мартин', stake: 'Стейк',
}
export const nameWithRu = (s: Service) => (RU_NAMES[s.slug] ? `${s.name} (${RU_NAMES[s.slug]})` : s.name)

/** Строчная первая буква для вставки в середину фразы. Бренды и аббревиатуры (Aviator, СБП, FS) не трогаем. */
const lcFirst = (t: string) => (/^[А-ЯЁ][а-яё]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)
const joinAnd = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} и ${a[a.length - 1]}`)

export const rub = (n: number) => `${n.toLocaleString('ru-RU')} ₽`

export function wagerNumber(w: string): number | null {
  const m = w.match(/(\d+)\s*x/i)
  return m ? Number(m[1]) : null
}

export function parseDeposit(b: BonusOffer) {
  const text = `${b.amount} ${b.description}`
  const pct = text.match(/(\d+)%/)
  const max = text.match(/до\s+([\d\s  ]+)\s*₽/)
  return {
    percent: pct ? Number(pct[1]) : null,
    max: max ? Number(max[1].replace(/[\s  ]/g, '')) : null,
  }
}

function count(b: BonusOffer) {
  const m = `${b.amount} ${b.description}`.match(/(\d+)\s*(фриспин|FS)/i)
  return m ? Number(m[1]) : null
}

export function maxPercent(b: BonusOffer) {
  const m = b.amount.match(/(\d+)%/)
  return m ? Number(m[1]) : null
}

// Порядок сроков вывода: меньше — быстрее
const TIME_ORDER: Record<string, number> = {
  '10-60 мин': 1, 'до 1 часа': 1, 'до 4 часов': 2, 'до 24 часов': 3, '1-3 дня': 4, '1-5 дней': 5,
}
export const timeRank = (t: string) => TIME_ORDER[t] ?? 3

export const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few
  return many
}

// ── Статистика по всему рейтингу ──
const ranked = [...services].sort((a, b) => b.rating - a.rating)
const depositWagers = services
  .map(s => s.bonuses.find(b => b.type === 'deposit'))
  .map(b => (b ? wagerNumber(b.wagering) : null))
  .filter((n): n is number => n !== null)
const avgDepositWager = Math.round(depositWagers.reduce((a, b) => a + b, 0) / depositWagers.length)
const regWagers = services
  .map(s => s.bonuses.find(b => b.type === 'registration'))
  .map(b => (b ? wagerNumber(b.wagering) : null))
  .filter((n): n is number => n !== null)
const avgRegWager = regWagers.length ? Math.round(regWagers.reduce((a, b) => a + b, 0) / regWagers.length) : 0
export const maxLimitOf = (s: Service) => Math.max(0, ...s.paymentMethods.map(p => p.maxWithdrawal ?? 0))
export const cashbackOf = (s: Service) => {
  const c = s.bonuses.find(b => b.type === 'cashback')
  return c ? maxPercent(c) : null
}
const cashbacks = services.map(cashbackOf).filter((n): n is number => n !== null)
const maxCashback = Math.max(...cashbacks)
const minDeposits = services.map(s => s.minDeposit)
const lowestMinDeposit = Math.min(...minDeposits)

// Уникальная редакционная часть: на что смотреть именно в этом казино.
// Только выводы из данных рейтинга, без «личного опыта», которого не было.
const editorial: Record<string, string[]> = {
  jozz: [
    'Jozz Casino — площадка без бездепозитного бонуса, зато с понятным стартовым пакетом: 100% на первый депозит и 100 фриспинов в комплекте. Вейджер x40 на оба предложения — на уровне большинства казино рейтинга, без завышенных условий.',
    'Сильная сторона Jozz — касса. Здесь есть СБП с выводом до 1 часа, USDT и Piastrix, а суточный лимит по основным методам — 500 000 ₽, что выше среднего для площадок на лицензии Curaçao. По пятницам работает reload-бонус до 25% с вейджером всего x5.',
  ],
  booi: [
    'Booi — одно из немногих казино в рейтинге, где можно начать без пополнения: 100 фриспинов дают сразу после регистрации. Но вейджер на них x50 — это выше, чем в RamenBet, MONRO или STARDA (x45), поэтому выигрыш с бездепа отыграть сложнее.',
    'Главное ограничение Booi — лимит вывода через СБП 150 000 ₽ в сутки. Для обычной игры этого хватает, но при крупном выигрыше вывод растянется на несколько дней. Плюс — регулярные 50 фриспинов за пополнение от 500 ₽ с низким для фриспинов вейджером x30.',
  ],
  fugu: [
    'FUGU делает ставку на размер приветственного бонуса: 200% до 50 000 ₽ и 200 фриспинов — это вдвое больше процента, чем в большинстве казино рейтинга. Вейджер при этом стандартный x40, так что выгода от удвоенного процента реальная.',
    'Касса у FUGU узкая — только СБП и USDT, без карт МИР и электронных кошельков. Зато оба метода выводят до 1 часа, а лимит — 500 000 ₽ в сутки. Кэшбек до 20% — один из самых высоких в рейтинге.',
  ],
  '1win': [
    '1Win предлагает пакет сразу на четыре пополнения: 200% + 150% + 100% + 50% на первые четыре депозита, суммарно до 200 000 ₽. Важно понимать механику: бонус не отыгрывается вейджером в слотах, а переводится на основной счёт частями — 5% от суммы выигрышной ставки-ординара с коэффициентом от 3.0.',
    'Для игроков в казино это значит, что бонусный счёт работает только при параллельной игре в ставки на спорт. Отдельный плюс 1Win — минимальный депозит от 100 ₽ через СБП и эксклюзивные игры 1Win Games, включая Lucky Jet, которых нет на других площадках.',
  ],
  vavada: [
    'Vavada известна бездепозитным бонусом — 100 фриспинов за регистрацию. Но это и главный подводный камень: вейджер x60 — самый высокий среди бездепов в нашем рейтинге. Отыграть его реально, но шанс вывести что-то с бездепа ниже, чем в RamenBet или MONRO.',
    'Основной бонус 100% до 50 000 ₽ с вейджером x40 — стандартный. В кассе есть ЮMoney, которого нет у многих конкурентов. Вывод на карту МИР может занимать 1–3 дня — для быстрых выплат лучше использовать СБП или USDT.',
  ],
  ramenbet: [
    'RamenBet — одно из двух казино с оценкой выше 4.8 в рейтинге. Бездепозитный пакет здесь самый крупный среди казино рейтинга — 150 фриспинов за регистрацию, а вейджер x45 ниже, чем у Vavada (x60) и Booi (x50).',
    'Кроме бездепа, RamenBet даёт 50 фриспинов на каждое пополнение от 500 ₽ с вейджером x35 и кэшбек до 15%. Касса полная: СБП (до 1 часа), карта МИР, ЮMoney и USDT — подходит игрокам, которым важен выбор способа вывода.',
  ],
  'casino-x': [
    'Casino-X — самая давняя площадка в рейтинге. Приветственный пакет до 300 000 ₽ на четыре депозита — максимальный по сумме среди казино с классическим вейджером (x40).',
    'По данным игроков, Casino-X выводит через СБП до 1 часа, а USDT — до 4 часов, что медленнее, чем у большинства конкурентов в крипте. Отличие площадки — live-казино с русскоязычными дилерами и каталог из 3000+ слотов от 60+ провайдеров.',
  ],
  joycasino: [
    'Joy Casino стабильно держится в верхней части рейтинга. Приветственный бонус 100% до 50 000 ₽ + 100 фриспинов, но вейджер x45 — выше среднего по рейтингу, это стоит учитывать при расчёте.',
    'Минимальный депозит — 100 ₽ через СБП или карту МИР, один из самых низких в рейтинге. Обратная сторона — скорость: вывод через СБП до 24 часов, на карту — 1–3 дня. Быстрее всего здесь выводить в USDT (до 1 часа).',
  ],
  riobet: [
    'Приветственный бонус RioBet — 100% до 30 000 ₽ и 100 фриспинов за первый депозит, вейджер x40 на обе части. Бездепозитного бонуса у RioBet нет: чтобы получить бонус, нужно пополнить счёт.',
    'Сильные стороны RioBet — касса и низкий порог входа. Пополнить счёт можно от 100 ₽ картой МИР, в кассе есть СБП, ЮMoney и USDT, а суточный лимит вывода по всем методам — 300 000 ₽. Через СБП и USDT деньги приходят до 1 часа. Кэшбек до 15% в неделю с вейджером x1 — выше, чем у Jozz, MONRO и STARDA.',
  ],
  monro: [
    'MONRO — молодая площадка (с 2021 года), но с одним из самых высоких лимитов вывода в рейтинге — до 1 500 000 ₽ в сутки по всем методам. Это делает её интересной для игроков с крупными ставками.',
    'Для новичков есть 100 фриспинов без депозита с вейджером x45 и 100% до 30 000 ₽ на первый депозит. Минимальное пополнение — 500 ₽, выше, чем в RioBet или Joy Casino. Через СБП и USDT выплаты до 1 часа.',
  ],
  starda: [
    'STARDA предлагает классический для своей группы набор: 100 фриспинов без депозита (x45) и 100% до 30 000 ₽ на первый депозит (x40), плюс 50 фриспинов за каждое пополнение от 500 ₽.',
    'Лимит вывода — 500 000 ₽ в сутки. Важный нюанс: через СБП деньги приходят в течение 24 часов, а не за час, как в RioBet или FUGU. Самый быстрый способ здесь — USDT (до 1 часа). В лобби есть краш-игры, включая Aviator.',
  ],
  jet: [
    'JET Casino выделяется приветственным бонусом 150% до 50 000 ₽ — выше стандартных 100% — и 100 фриспинами за регистрацию с вейджером x45.',
    'Минимальный депозит — 500 ₽, в кассе есть ЮMoney. Минус — USDT от 1000 ₽ и вывод до 4 часов, медленнее, чем в большинстве казино рейтинга. Reload-бонус до 30% даётся по понедельникам.',
  ],
  rox: [
    'ROX — казино того же формата, что JET и MARTIN: 100 фриспинов без депозита и 150% до 50 000 ₽ на первый депозит. Отличие — более низкий порог входа: пополнение от 300 ₽.',
    'Главное ограничение — суточный лимит вывода 150 000 ₽ по всем методам, один из самых низких в рейтинге. Если вы рассчитываете на крупные выигрыши, MONRO или Jozz будут удобнее. Зато СБП и USDT выводят до 1 часа.',
  ],
  martin: [
    'MARTIN предлагает 100 фриспинов за регистрацию и 150% до 50 000 ₽ на первый депозит, а для постоянных игроков — кэшбек до 12%.',
    'У MARTIN самый низкий лимит вывода через СБП в рейтинге — 70 000 ₽ в сутки, а на карту МИР вывод может идти до 5 дней. Для быстрых выплат подходит USDT (до 1 часа). Это стоит учесть до регистрации, если вы планируете играть на крупные суммы.',
  ],
  stake: [
    'Stake — крупнейшее криптоказино в мире и единственная площадка рейтинга без рублёвой кассы: пополнение и вывод только в Bitcoin, Ethereum и USDT. Приветственного бонуса нет — вместо него ежедневный рейкбек до 10% и VIP-программа.',
    'Сильные стороны Stake — собственные игры (Crash, Dice, Mines, Plinko) с проверяемой честностью раундов и выплаты в течение 10–60 минут. Площадка подойдёт тем, кто уже пользуется криптовалютой; новичкам с рублёвыми картами удобнее RioBet или RamenBet.',
  ],
}

function fastestMethods(s: Service): PaymentMethod[] {
  const best = Math.min(...s.paymentMethods.map(p => timeRank(p.time)))
  return s.paymentMethods.filter(p => timeRank(p.time) === best)
}

export function buildReviewContent(s: Service): ReviewContent {
  const sections: ReviewSection[] = []
  const position = ranked.findIndex(x => x.slug === s.slug) + 1
  const years = CURRENT_YEAR - s.founded
  const dep = s.bonuses.find(b => b.type === 'deposit')
  const reg = s.bonuses.find(b => b.type === 'registration')
  const fs = s.bonuses.find(b => b.type === 'freespins')
  const cb = s.bonuses.find(b => b.type === 'cashback')
  const reload = s.bonuses.find(b => b.type === 'reload')
  const methods = s.paymentMethods.map(p => p.name)
  const fastest = fastestMethods(s)
  const maxLimit = maxLimitOf(s)
  const minMethodDeposit = Math.min(...s.paymentMethods.map(p => p.minDeposit))
  const hasRub = s.paymentMethods.some(p => ['СБП', 'Карта МИР', 'ЮMoney', 'Piastrix'].includes(p.name))

  // 1. Коротко
  sections.push({
    id: 'kratko',
    title: `${s.name}: коротко о казино`,
    paragraphs: [
      `${nameWithRu(s)} работает с ${s.founded} года (${years} ${plural(years, 'год', 'года', 'лет')} на рынке) по лицензии ${s.license}. В рейтинге BetRank казино занимает ${position}-е место из ${services.length} с оценкой редакции ${s.rating} из 5.`,
      ...(editorial[s.slug] ?? [s.fullDescription]),
    ],
    bullets: [
      `Бонус для новых игроков: ${s.mainBonus}`,
      `Минимальный депозит: ${rub(s.minDeposit)}`,
      `Способы оплаты: ${methods.join(', ')}`,
      `Самый быстрый вывод: ${fastest.map(f => f.name).join(', ')} — ${fastest[0].time}`,
      maxLimit ? `Лимит вывода: до ${rub(maxLimit)} в сутки` : 'Лимит вывода: казино не публикует, уточняйте в кассе',
    ],
  })

  // 2. Регистрация
  sections.push({
    id: 'registraciya',
    title: `Регистрация в ${s.name}`,
    paragraphs: [
      `Аккаунт в ${s.name} создаётся за пару минут по email или номеру телефона. ${reg
        ? `Сразу после регистрации и подтверждения контактов казино начисляет ${reg.amount} без депозита — для этого не нужно пополнять счёт.`
        : `Бездепозитного бонуса у ${s.name} нет: приветственный бонус активируется только после первого пополнения.`}`,
    ],
    steps: [
      `Перейдите на официальный сайт ${s.name} и нажмите «Регистрация».`,
      hasRub
        ? 'Укажите email или телефон, придумайте пароль и выберите валюту счёта — рубли (RUB). Сменить валюту позже обычно нельзя.'
        : `Укажите email или телефон и придумайте пароль. Рублёвого счёта здесь нет: баланс ведётся в криптовалюте (${methods.join(', ')}).`,
      'Подтвердите email или номер телефона по ссылке или коду из SMS.',
      reg
        ? `Активируйте бездепозитный бонус в разделе «Бонусы»: ${reg.amount}, вейджер ${reg.wagering}, на отыгрыш ${reg.validDays} ${plural(reg.validDays, 'день', 'дня', 'дней')}.`
        : dep
          ? `Выберите приветственный бонус в кассе перед первым пополнением (от ${rub(s.minDeposit)}).`
          : 'Пополните счёт в криптовалюте — бонусы начисляются через VIP-программу и рейкбек.',
      'Заполните профиль (ФИО, дата рождения) так же, как в документах, — это понадобится при выводе.',
    ],
  })

  // 3. Приветственный бонус
  if (dep) {
    const w = wagerNumber(dep.wagering)
    const { percent, max } = parseDeposit(dep)
    const paragraphs: string[] = []
    if (w && percent) {
      const exampleDeposit = Math.max(s.minDeposit, 5000)
      const bonus = Math.min(Math.round(exampleDeposit * percent / 100), max ?? Infinity)
      paragraphs.push(
        `Приветственный бонус ${s.name} — ${dep.description}. Вейджер ${dep.wagering}, срок на отыгрыш — ${dep.validDays} ${plural(dep.validDays, 'день', 'дня', 'дней')}.`,
        `Как это выглядит на деле: при депозите ${rub(exampleDeposit)} казино начислит ${rub(bonus)} бонусом. Чтобы перевести бонус в реальные деньги, нужно сделать ставок на ${rub(bonus * w)} (${rub(bonus)} × ${w}). При ставке 50 ₽ за спин это около ${Math.round(bonus * w / 50).toLocaleString('ru-RU')} вращений.`,
      )
      if (max) {
        const fullDeposit = Math.round(max * 100 / percent)
        paragraphs.push(`Максимальный бонус ${rub(max)} вы получите при депозите от ${rub(fullDeposit)}. Пополнять больше ради бонуса нет смысла — сверх этой суммы процент не начисляется.`)
      }
      paragraphs.push(
        w < avgDepositWager
          ? `Вейджер x${w} ниже среднего по нашему рейтингу (x${avgDepositWager}) — условия отыгрыша здесь мягче, чем у большинства конкурентов.`
          : w > avgDepositWager
            ? `Вейджер x${w} выше среднего по рейтингу (x${avgDepositWager}): бонус крупный, но отыгрывать его дольше, чем у конкурентов.`
            : `Вейджер x${w} совпадает со средним по рейтингу — условия стандартные для рынка.`,
      )
    } else if (w) {
      // пакет на несколько депозитов: процент не указан, но вейджер обычный
      paragraphs.push(
        `Приветственный бонус ${s.name} — ${lcFirst(dep.title)} ${dep.amount}. Вейджер ${dep.wagering}, срок на отыгрыш — ${dep.validDays} ${plural(dep.validDays, 'день', 'дня', 'дней')}.`,
        `Как это выглядит на деле: если за одно из пополнений казино начислило ${rub(5000)} бонусом, для вывода нужно сделать ставок на ${rub(5000 * w)} (${rub(5000)} × ${w}). При ставке 50 ₽ за спин это около ${(5000 * w / 50).toLocaleString('ru-RU')} вращений.`,
        `Сумма ${dep.amount} складывается из бонусов за все депозиты пакета. Процент и лимит для каждого пополнения указаны в правилах акции — проверьте их в личном кабинете до первого депозита.`,
        w < avgDepositWager
          ? `Вейджер x${w} ниже среднего по нашему рейтингу (x${avgDepositWager}).`
          : w > avgDepositWager
            ? `Вейджер x${w} выше среднего по нашему рейтингу (x${avgDepositWager}).`
            : `Вейджер x${w} совпадает со средним по рейтингу — условия стандартные для рынка.`,
      )
    } else {
      paragraphs.push(
        `Приветственный пакет ${s.name} — ${dep.description} (${dep.amount}). Условие отыгрыша: ${dep.wagering}. Срок — ${dep.validDays} ${plural(dep.validDays, 'день', 'дня', 'дней')}.`,
        'Такой бонус не отыгрывается классическим вейджером в слотах: часть бонусного счёта переводится на основной после выигрышных ставок, подходящих под условия. Перед активацией прочитайте правила акции в личном кабинете.',
      )
    }
    if (fs) {
      paragraphs.push(`Дополнительно: ${lcFirst(fs.description)}, вейджер ${fs.wagering}, использовать за ${fs.validDays} ${plural(fs.validDays, 'день', 'дня', 'дней')}. Фриспины обычно привязаны к конкретному слоту, указанному в условиях акции.`)
    }
    sections.push({ id: 'bonus', title: `Приветственный бонус ${s.name}: разбор условий`, paragraphs })
  } else {
    sections.push({
      id: 'bonus',
      title: `Бонусы ${s.name}`,
      paragraphs: [
        `У ${s.name} нет классического приветственного бонуса на первый депозит. Вместо этого казино возвращает часть оборота: ${s.bonuses.map(b => `${b.title} — ${b.amount}`).join(', ')}.`,
        'Такая модель выгоднее для тех, кто играет регулярно: рейкбек начисляется с каждой ставки, независимо от результата, и не требует отыгрыша с высоким вейджером.',
      ],
    })
  }

  // 4. Бездеп
  if (reg) {
    const w = wagerNumber(reg.wagering)
    const n = count(reg)
    sections.push({
      id: 'bez-depozita',
      title: `Бездепозитный бонус ${s.name}`,
      paragraphs: [
        `${s.name} даёт ${reg.amount} за регистрацию без пополнения счёта. Вейджер ${reg.wagering}, срок — ${reg.validDays} ${plural(reg.validDays, 'день', 'дня', 'дней')}.`,
        w ? `Пример: если ${n ?? 'все'} фриспинов принесли 1 000 ₽, для вывода нужно сделать ставок на ${rub(1000 * w)}. ${w > avgRegWager
          ? `Это выше среднего вейджера на бездепы в рейтинге (x${avgRegWager}).`
          : w < avgRegWager ? `Это ниже среднего вейджера на бездепы в рейтинге (x${avgRegWager}) — хороший показатель.`
            : `Это средний уровень для бездепов в рейтинге.`}` : '',
        'Большинство казино ограничивают максимальный вывод с бездепозитного бонуса и требуют пройти верификацию до первой выплаты. Точный лимит указан в правилах акции — проверьте его до начала игры.',
      ].filter(Boolean),
    })
  }

  // 5. Постоянным игрокам
  if (cb || reload) {
    const cbPct = cb ? maxPercent(cb) : null
    sections.push({
      id: 'postoyannym',
      title: 'Кэшбек и бонусы для постоянных игроков',
      paragraphs: [
        cb && !dep ? `${cb.title}: ${lcFirst(cb.description)}, вейджер ${cb.wagering}. Рейкбек считается от оборота ставок, а не от проигрыша, поэтому начисляется и после удачных сессий.` : '',
        cb && dep ? `${cb.title}: ${lcFirst(cb.description)}, вейджер ${cb.wagering}. Кэшбек возвращает процент от чистого проигрыша за период: при проигрыше 10 000 ₽ и ставке ${cbPct ?? 10}% вернётся ${rub(10000 * (cbPct ?? 10) / 100)}.${cbPct === maxCashback ? ' Это максимальный кэшбек среди казино нашего рейтинга.' : cbPct ? ` Для сравнения: максимальный кэшбек в рейтинге — ${maxCashback}%.` : ''}` : '',
        reload ? `${reload.title}: ${lcFirst(reload.description)} — ${reload.amount}, вейджер ${reload.wagering}, срок ${reload.validDays} ${plural(reload.validDays, 'день', 'дня', 'дней')}. Низкий вейджер делает reload-бонусы выгоднее приветственных при регулярной игре.` : '',
      ].filter(Boolean),
    })
  }

  // 6. Касса
  const payParagraphs = [
    `В кассе ${s.name} ${s.paymentMethods.length} ${plural(s.paymentMethods.length, 'способ', 'способа', 'способов')} оплаты: ${methods.join(', ')}. Минимальное пополнение — от ${rub(minMethodDeposit)}${minMethodDeposit === lowestMinDeposit ? ', это самый низкий порог в рейтинге' : ''}.`,
    `Быстрее всего деньги приходят через ${joinAnd(fastest.map(f => f.name))} — ${fastest[0].time}. ${s.paymentMethods.filter(p => timeRank(p.time) >= 4).map(p => `${p.name} — ${p.time}`).join('; ') ? `Медленнее всего: ${s.paymentMethods.filter(p => timeRank(p.time) >= 4).map(p => `${p.name} — ${p.time}`).join('; ')}.` : ''}`,
  ]
  if (maxLimit) {
    const allLimits = services.map(maxLimitOf).filter(Boolean)
    const higher = allLimits.filter(l => l > maxLimit).length
    payParagraphs.push(`Суточный лимит вывода — до ${rub(maxLimit)}. ${higher === 0 ? 'Это самый высокий лимит в рейтинге.' : maxLimit <= 150000 ? 'Это один из самых низких лимитов в рейтинге: крупный выигрыш придётся выводить в несколько дней.' : 'Для большинства игроков этого достаточно.'}`)
  }
  if (!hasRub) payParagraphs.push(`${s.name} не принимает рубли напрямую: чтобы играть, нужно купить криптовалюту на бирже или в обменнике и перевести её на адрес из кассы казино.`)
  payParagraphs.push(`Выводить деньги нужно тем же способом, которым пополняли счёт, — это стандартное правило казино против отмывания средств. ${methods.includes('СБП') ? 'Если пополняли через СБП, выводите тоже через СБП на свой номер.' : 'Перед выводом сверьте сеть перевода и адрес кошелька: отправленную не туда криптовалюту вернуть нельзя.'}`)
  sections.push({ id: 'kassa', title: `Пополнение и вывод денег в ${s.name}`, paragraphs: payParagraphs })

  // 7. Верификация
  sections.push({
    id: 'verifikaciya',
    title: 'Верификация и правила вывода',
    paragraphs: [
      `Перед первым выводом ${s.name}, как и все казино на лицензии Curaçao, может запросить подтверждение личности: фото паспорта и иногда селфи с документом или скриншот платёжного метода. Чем крупнее сумма, тем вероятнее проверка.`,
      'Чтобы не задерживать выплату: заполняйте профиль реальными данными, не создавайте второй аккаунт, выводите на свои карты и кошельки и не выводите деньги, пока активен неотыгранный бонус — при отмене бонуса сгорает и выигрыш с него.',
    ],
  })

  // 8. Мобильная версия
  sections.push({
    id: 'mobile',
    title: `Мобильная версия ${s.name}`,
    paragraphs: [
      s.hasMobileApp
        ? `У ${s.name} есть мобильная версия сайта и приложение. Приложения казино не публикуются в Google Play и App Store, поэтому скачивайте APK только по ссылке с официального сайта казино. Мобильная версия в браузере работает без установки и даёт доступ к тем же играм, кассе и бонусам.`
        : `${s.name} работает через мобильную версию сайта в браузере — отдельного приложения нет.`,
    ],
  })

  // 9. Кому подойдёт
  const fits: string[] = []
  if (reg) fits.push(`Новичкам, которые хотят попробовать казино без вложений — ${reg.amount} за регистрацию.`)
  if (s.minDeposit <= 100) fits.push(`Игрокам с небольшим бюджетом — депозит от ${rub(s.minDeposit)}.`)
  if (dep && (parseDeposit(dep).percent ?? 0) >= 150) fits.push(`Тем, кто хочет максимальный процент на первый депозит — ${dep.amount}.`)
  if (maxLimit >= 500000) fits.push(`Игрокам на крупные суммы — лимит вывода до ${rub(maxLimit)} в сутки.`)
  if (cb && (maxPercent(cb) ?? 0) >= 15) fits.push(`Регулярным игрокам — кэшбек ${cb.amount}.`)
  if (fastest[0] && timeRank(fastest[0].time) === 1) fits.push(`Тем, кому важна скорость выплат — ${fastest.map(f => f.name).join(', ')} ${fastest[0].time}.`)
  if (!hasRub) fits.push('Игрокам, которые уже пользуются криптовалютой.')
  const notFits: string[] = []
  if (!reg) notFits.push('тем, кто ищет бонус без депозита')
  if (maxLimit && maxLimit <= 150000) notFits.push('тем, кто играет на крупные суммы (низкий суточный лимит вывода)')
  if (!hasRub) notFits.push('тем, кто хочет пополнять счёт картой или через СБП')
  if (dep && (wagerNumber(dep.wagering) ?? 0) > avgDepositWager) notFits.push('тем, кому важен лёгкий отыгрыш бонуса')
  sections.push({
    id: 'komu',
    title: `Кому подойдёт ${s.name}`,
    paragraphs: [],
    bullets: fits,
    outro: notFits.length ? [`Менее удобно будет ${notFits.join(', ')}.`] : [],
  })

  // 10. Итог
  sections.push({
    id: 'itog',
    title: 'Итог: стоит ли играть',
    paragraphs: [
      `${s.name} получает ${s.rating} из 5 и ${position}-е место в рейтинге BetRank. Плюсы: ${s.pros.map(lcFirst).join(', ')}. Минусы: ${s.cons.map(lcFirst).join(', ')}.`,
      'Онлайн-казино в России не лицензируются, и все площадки рейтинга работают по зарубежным лицензиям. Играйте только на сумму, которую готовы потерять, заранее ставьте лимиты депозита в личном кабинете и не рассматривайте казино как способ заработка.',
    ],
  })

  // FAQ
  const faq: { question: string; answer: string }[] = [
    {
      question: `Есть ли у ${s.name} лицензия?`,
      answer: `Да, ${s.name} работает по лицензии ${s.license}. Российской лицензии у онлайн-казино нет — в РФ они не лицензируются.`,
    },
    {
      question: `Какой минимальный депозит в ${s.name}?`,
      answer: `От ${rub(s.minDeposit)}. ${s.paymentMethods.map(p => `${p.name} — от ${rub(p.minDeposit)}`).join(', ')}.`,
    },
    {
      question: `Как быстро ${s.name} выводит деньги?`,
      answer: `${s.paymentMethods.map(p => `${p.name} — ${p.time}`).join(', ')}. Первый вывод может задержаться на время верификации.`,
    },
  ]
  if (reg) faq.push({ question: `Есть ли бездепозитный бонус в ${s.name}?`, answer: `Да: ${reg.amount} за регистрацию, вейджер ${reg.wagering}, срок ${reg.validDays} ${plural(reg.validDays, 'день', 'дня', 'дней')}.` })
  else faq.push({ question: `Есть ли бездепозитный бонус в ${s.name}?`, answer: `Нет. ${dep ? `Бонус начисляется за первый депозит: ${dep.description}.` : 'Казино возвращает часть оборота через рейкбек и VIP-программу.'}` })
  if (dep) faq.push({ question: `Какой вейджер на бонус ${s.name}?`, answer: `На приветственный бонус — ${dep.wagering}, срок ${dep.validDays} ${plural(dep.validDays, 'день', 'дня', 'дней')}.${fs ? ` На фриспины — ${fs.wagering}.` : ''}` })
  faq.push({
    question: `Можно ли играть в ${s.name} с телефона?`,
    answer: s.hasMobileApp ? 'Да, есть мобильная версия сайта и приложение для Android. APK скачивайте только с официального сайта казино.' : 'Да, через мобильную версию сайта в браузере.',
  })
  for (const f of s.faq) if (!faq.some(x => x.question === f.question)) faq.push(f)

  return { sections, faq }
}
