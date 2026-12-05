import { Metadata } from 'next'
import Link from 'next/link'
import { Clock, ExternalLink } from 'lucide-react'

export const metadata: Metadata = {
  alternates: { canonical: '/news' },
  title: 'Новости онлайн-казино 2026 — Последние события',
  description: 'Актуальные новости мира онлайн-казино: новые игры, бонусы, акции, обновления платформ.',
}

const news = [
  {
    title: 'BGaming: Banana Party 2 официально вышел — обзор нового слота',
    excerpt: 'BGaming выпустил продолжение хитового слота Banana Party. Вторая часть получила механику Sticky Wilds и увеличенный потенциал до x10 000. Слот уже доступен в большинстве топовых казино рейтинга BetRank.',
    date: '2026-07-24',
    emoji: '🍌',
    slug: 'bgaming-banana-party-2-released',
    source: 'bgaming.com',
    sourceUrl: 'https://bgaming.com/games',
    tag: 'Новинка',
    tagColor: '#a855f7',
    important: true,
  },
  {
    title: 'Pragmatic Play: летний турнир «Summer Drops» продлён до конца августа',
    excerpt: 'Pragmatic Play продлил масштабный летний турнир среди игроков топовых казино. Соревнование проходит на слотах Gates of Olympus, Sweet Bonanza и Starlight Princess. Призовой фонд 1 000 000 ₽ распределяется между топ-200 лидеров таблицы.',
    date: '2026-07-20',
    emoji: '☀️',
    slug: 'pragmatic-summer-drops-2026',
    source: 'pragmaticplay.com',
    sourceUrl: 'https://www.pragmaticplay.com/en/',
    tag: 'Акция',
    tagColor: '#6366f1',
    important: false,
  },
  {
    title: 'Evolution Gaming: live-шоу Crazy Coin Flip появилось в крупных казино',
    excerpt: 'Evolution Gaming выпустила новое live-шоу Crazy Coin Flip — гибрид флипа монеты и бонусных множителей. Игра уже доступна в казино Vavada, 1Win и Stake. RTP составляет 96,00%, максимальный множитель — x200.',
    date: '2026-07-16',
    emoji: '🎡',
    slug: 'evolution-crazy-coin-flip',
    source: 'evolution.com',
    sourceUrl: 'https://www.evolution.com/games/',
    tag: 'Новинка',
    tagColor: '#f59e0b',
    important: false,
  },
  {
    title: 'Vavada Casino: летний бонус 150% на первый депозит продлён на август',
    excerpt: 'Vavada продлило летнюю приветственную акцию — 150% на первый депозит и 200 фриспинов на Sweet Bonanza. Акция действует до 31 августа 2026. Минимальный депозит — 500 ₽, вейджер — x30.',
    date: '2026-07-12',
    emoji: '🏅',
    slug: 'vavada-summer-bonus-august',
    source: 'vavada.com',
    sourceUrl: 'https://vavada.com/bonuses/',
    tag: 'Бонус',
    tagColor: '#4ade80',
    important: false,
  },
  {
    title: 'Hacksaw Gaming: Chaos Crew 3 официально вышел — обзор слота',
    excerpt: 'Hacksaw Gaming выпустил долгожданный Chaos Crew 3. Слот получил расширенное поле 6×5, новый механизм Wild Multiplier Respin и потенциал до x25 000. Уже доступен в большинстве топовых казино с Buy Bonus опцией.',
    date: '2026-07-08',
    emoji: '🎰',
    slug: 'hacksaw-chaos-crew-3-released',
    source: 'hacksawgaming.com',
    sourceUrl: 'https://www.hacksawgaming.com/games/',
    tag: 'Новинка',
    tagColor: '#22c55e',
    important: false,
  },
  {
    title: 'Stake Casino: VIP-программа обновлена — кэшбек до 20% для топ-игроков',
    excerpt: 'Stake обновил систему VIP-привилегий. Программа теперь насчитывает 10 уровней с кэшбеком от 5% до 20% от проигрышей. Бронзовый уровень активируется с первого депозита — все ставки учитываются автоматически.',
    date: '2026-07-04',
    emoji: '🎲',
    slug: 'stake-vip-update-july',
    source: 'stake.com',
    sourceUrl: 'https://stake.com',
    tag: 'Программа лояльности',
    tagColor: '#38bdf8',
    important: false,
  },
  {
    title: 'Spribe: Aviator достиг 13 млн активных игроков — новый рекорд',
    excerpt: 'Разработчик Spribe зафиксировал новый рекорд — краш-игра Aviator преодолела отметку 13 миллионов активных игроков. Это на 20% больше, чем в начале года. Игра доступна во всех топовых казино рейтинга BetRank.',
    date: '2026-06-29',
    emoji: '✈️',
    slug: 'aviator-13m-players',
    source: 'spribe.co',
    sourceUrl: 'https://spribe.co/games/aviator',
    tag: 'Рекорд',
    tagColor: '#1a73e8',
    important: false,
  },
  {
    title: '1Win Casino: приветственный пакет увеличен до 100 000 ₽ + 200 фриспинов',
    excerpt: '1Win обновил приветственную акцию. Пакет включает бонус на 4 первых депозита с суммарным лимитом до 100 000 ₽ и 200 фриспинов на слотах Pragmatic Play. Вейджер снижен до x30.',
    date: '2026-06-24',
    emoji: '🎉',
    slug: '1win-welcome-package-2026',
    source: '1win.com',
    sourceUrl: 'https://1win.com/bonuses/',
    tag: 'Бонус',
    tagColor: '#fb923c',
    important: false,
  },
]

export default function NewsPage() {
  const featured = news[0]
  const rest = news.slice(1)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <span className="text-ink-2">Новости</span>
      </div>

      <div className="mb-8">
        <h1 className="section-title text-3xl md:text-4xl text-ink mb-3">Новости</h1>
        <p className="text-muted text-lg">Актуальные события в мире онлайн-казино</p>
      </div>

      {/* Главная новость */}
      <a href={featured.sourceUrl} target="_blank" rel="nofollow noopener noreferrer"
        className="block service-card p-6 mb-8 group cursor-pointer">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className="text-2xl">{featured.emoji}</span>
          <span className="text-xs px-2 py-0.5 rounded-full font-600"
            style={{ background: `${featured.tagColor}20`, color: featured.tagColor, border: `1px solid ${featured.tagColor}30` }}>
            {featured.tag}
          </span>
          <span className="badge badge-featured ml-1">Главное</span>
          <span className="text-xs text-muted ml-auto flex items-center gap-1">
            <Clock size={11} />
            {new Date(featured.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}
          </span>
        </div>
        <h2 className="section-title text-xl md:text-2xl text-ink mb-3 group-hover:text-accent transition-colors">
          {featured.title}
        </h2>
        <p className="text-muted leading-relaxed mb-4">{featured.excerpt}</p>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs text-muted">
            Источник: <span className="text-muted font-500">{featured.source}</span>
          </span>
          <span className="flex items-center gap-1.5 text-accent text-sm font-600 group-hover:text-ink transition-colors px-3 py-1.5 rounded-xl border border-line group-hover:bg-paper">
            Читать на сайте <ExternalLink size={13} />
          </span>
        </div>
      </a>

      {/* Остальные новости */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rest.map(item => (
          <a key={item.slug} href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer"
            className="service-card p-5 flex flex-col group cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{item.emoji}</span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: `${item.tagColor}15`, color: item.tagColor, border: `1px solid ${item.tagColor}25` }}>
                  {item.tag}
                </span>
              </div>
              <span className="text-xs text-subtle flex items-center gap-1">
                <Clock size={10} />
                {new Date(item.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
              </span>
            </div>

            <h3 className="text-ink font-600 text-sm leading-snug mb-2 group-hover:text-accent transition-colors flex-1"
              style={{ fontFamily: 'var(--font-display)' }}>
              {item.title}
            </h3>
            <p className="text-muted text-xs leading-relaxed mb-4 line-clamp-3">{item.excerpt}</p>

            <div className="flex items-center justify-between mt-auto pt-3 border-t border-line">
              <span className="text-xs text-subtle">{item.source}</span>
              <span className="flex items-center gap-1 text-accent text-xs font-600 group-hover:text-ink transition-colors px-2 py-1 rounded-lg border border-line group-hover:border-line-strong group-hover:bg-paper">
                Читать <ExternalLink size={10} />
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Дисклеймер */}
      <p className="mt-8 text-xs text-subtle text-center">
        Новости содержат ссылки на официальные сайты источников. Нажмите «Читать» чтобы перейти на страницу оригинала.
      </p>
    </div>
  )
}
