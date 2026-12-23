import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, BookOpen } from 'lucide-react'

export const guides = [
  {
    slug: 'how-to-choose-casino',
    title: 'Как выбрать онлайн-казино: полный гайд',
    excerpt: 'Разбираем ключевые параметры при выборе казино: лицензия, репутация, выплаты, бонусы и ассортимент игр.',
    readTime: '8 мин',
    category: 'Казино',
    emoji: '',
    content: `
## Почему важно правильно выбрать казино

Выбор онлайн-казино — один из самых важных шагов для любого игрока. От этого зависит безопасность ваших средств, честность игры и качество игрового опыта.

## 1. Лицензия — первый критерий

Лицензия — это главный показатель надёжности казино. Ищите казино с лицензиями:
- **MGA (Malta Gaming Authority)** — наиболее авторитетный регулятор
- **UK Gambling Commission** — для британского рынка
- **Curaçao eGaming** — распространён на рынке СНГ

Российской лицензии у онлайн-казино не бывает: ФНС выдаёт лицензии только букмекерам. Как проверить номер зарубежной лицензии, мы разобрали на странице «Казино с лицензией».

## 2. Репутация и история

- Как давно казино работает? Заведения с 5+ годами истории надёжнее новичков
- Почитайте отзывы игроков на независимых форумах
- Проверьте рейтинги на авторитетных сайтах

## 3. Приветственный бонус: читайте условия

Бонус — это приятно, но важно понимать:
- **Вейджер (отыгрыш)** — сколько раз нужно прокрутить бонус (x30, x40, x50)
- **Срок действия** — за какое время нужно выполнить условия
- **Разрешённые игры** — не все слоты учитываются при отыгрыше

Бонус x40 с 30-дневным сроком лучше, чем бонус x60 с 7-дневным.

## 4. Платёжные методы и скорость выплат

Хорошее казино:
- Принимает удобные для России методы оплаты: карту МИР, СБП, криптовалюту
- Выплачивает выигрыши в течение 24–72 часов
- Не требует повторной верификации при каждом выводе

Избегайте казино, где выплаты задерживаются более недели.

## 5. Ассортимент игр и провайдеры

Проверьте наличие:
- Слотов от топовых провайдеров: Pragmatic Play, NetEnt, Play'n GO
- Live-казино от Evolution Gaming или Playtech
- Быстрых игр: Авиатор, Crash, Dice

## Итог

Идеальное казино сочетает надёжную лицензию, быстрые выплаты, честный бонус и широкий выбор игр.
    `,
  },
  {
    slug: 'bonus-wagering-guide',
    title: 'Вейджер бонусов: как правильно отыгрывать',
    excerpt: 'Что такое вейджер, как его рассчитать и как выбирать игры для выполнения условий бонуса.',
    readTime: '6 мин',
    category: 'Бонусы',
    emoji: '',
    content: `
## Что такое вейджер?

Вейджер (wagering requirement) — это условие отыгрыша бонуса. Он показывает, сколько раз нужно поставить сумму бонуса, прежде чем вы сможете вывести средства.

**Пример:** Вы получили бонус 5 000 ₽ с вейджером x30. Значит, вам нужно сделать ставок на сумму 5 000 × 30 = 150 000 ₽.

## Типы вейджера

- **Только бонус:** ставите только сумму бонуса × коэффициент
- **Бонус + депозит:** ставите (депозит + бонус) × коэффициент (хуже для игрока)

Всегда уточняйте, как именно считается вейджер.

## Какие игры считаются для вейджера?

У каждой игры есть процент зачёта:
- **Слоты** — обычно 100% (лучший выбор)
- **Live-рулетка** — 10–50%
- **Блэкджек** — 5–25%
- **Видеопокер** — 5–20%

Для быстрого отыгрыша выбирайте слоты с высоким RTP.

## Стратегия отыгрыша

1. **Выбирайте слоты с высоким RTP** (96–98%): Book of Dead, Starburst, Gonzo's Quest
2. **Ставьте средние суммы** — не слишком мало (долго) и не слишком много (высокий риск)
3. **Следите за дедлайном** — у бонусов есть срок действия (7–30 дней)
4. **Не гонитесь за джекпотом** — ставьте стабильно, без агрессии

## Когда выгодно брать бонус?

Берите бонус, если вейджер не выше x35 и у вас есть время для отыгрыша. Бонусы с вейджером x60+ лучше не брать — шансы на успешный отыгрыш низкие.
    `,
  },
  {
    slug: 'sports-betting-basics',
    title: 'Ставки на спорт для новичков: с чего начать',
    excerpt: 'Основы спортивных ставок: виды ставок, чтение коэффициентов, управление банкроллом.',
    readTime: '10 мин',
    category: 'Букмекеры',
    emoji: '',
    content: `
## Как читать коэффициенты

Коэффициент показывает, сколько вы получите при выигрыше за каждый вложенный рубль.

**Пример:** Ставка 1 000 ₽ с кэфом 2.50 → выигрыш 2 500 ₽ (прибыль 1 500 ₽).

Чем ниже коэффициент, тем выше вероятность события по мнению букмекера.

## Виды ставок

- **Ординар** — ставка на одно событие. Самый безопасный вид
- **Экспресс** — несколько событий в одной ставке. Высокий кэф, но все должны сыграть
- **Система** — несколько экспрессов. Часть может проиграть и всё равно будет выигрыш
- **Live** — ставки в режиме реального времени во время матча

## Управление банкроллом

Это важнейший навык. Правила:
- **Не ставьте более 5% банка** на одно событие
- **Метод Келли:** размер ставки = (кэф × вероятность − 1) / (кэф − 1)
- **Ведите учёт** всех ставок в таблице

**Пример:** Банк 10 000 ₽ → максимальная ставка 500 ₽.

## Выбор букмекера

Для новичков важно:
- **Легальный букмекер** с лицензией ФНС — для безопасных выплат
- **Низкая маржа** (5–7%) — ключевой параметр для долгосрочной игры
- **Удобное приложение** — для ставок на ходу

## Частые ошибки новичков

1. Ставки на любимую команду — эмоции мешают
2. Погоня за проигрышем — увеличение ставок после серии неудач
3. Ставки на все подряд — фокусируйтесь на 1–2 видах спорта
4. Игнорирование управления банкроллом
    `,
  },
  {
    slug: 'crypto-casino-guide',
    title: 'Криптовалюта в казино: преимущества и риски',
    excerpt: 'Как использовать Bitcoin и другие криптовалюты в онлайн-казино. Плюсы, минусы, лучшие крипто-казино.',
    readTime: '7 мин',
    category: 'Казино',
    emoji: '₿',
    content: `
## Зачем использовать криптовалюту в казино?

Криптовалютные казино набирают популярность в 2026 году. Главные преимущества:

### Плюсы:
- **Анонимность** — не нужна полная верификация
- **Быстрые транзакции** — Bitcoin выплата за 15–60 минут против 3–5 дней по карте
- **Низкие комиссии** — особенно USDT (TRC-20)
- **Доступность** — работают без ограничений Роскомнадзора
- **Provably Fair** — прозрачный алгоритм, который нельзя подделать

### Минусы:
- **Волатильность** — курс Bitcoin может упасть пока вы играете
- **Зарубежные лицензии** — не все юрисдикции защищают игрока
- **Сложность для новичков** — нужно разобраться с кошельками

## Лучшие криптовалюты для казино

1. **USDT (Tether)** — стабилькоин без волатильности. Идеален для игры
2. **Bitcoin (BTC)** — самый распространённый
3. **Ethereum (ETH)** — быстрые транзакции
4. **Litecoin (LTC)** — низкие комиссии

## Как начать?

1. Зарегистрируйте кошелёк (MetaMask, Trust Wallet или биржу Binance)
2. Купите USDT или BTC
3. Зарегистрируйтесь в крипто-казино
4. Пополните счёт криптовалютой

## Рекомендуемые крипто-казино

- **Stake** — крупнейшее в мире, партнёр Drake
- **BitStarz** — многократный победитель премий
- **BC.Game** — поддержка 50+ криптовалют
- **Sportsbet.io** — крипто + ставки на спорт
    `,
  },
  {
    slug: 'bankroll-management',
    title: 'Управление банкроллом: сохраняйте деньги',
    excerpt: 'Стратегии управления банкроллом для казино и букмекеров. Как дольше играть и не проигрывать всё сразу.',
    readTime: '9 мин',
    category: 'Стратегии',
    emoji: '',
    content: `
## Что такое банкролл?

Банкролл — это сумма денег, которую вы готовы потратить на азартные игры. Ключевое правило: **никогда не играйте на деньги, которые не можете себе позволить потерять.**

## Золотые правила управления банкроллом

### Правило 1–5%
Ставьте не более 1–5% от банкролла на одно событие:
- Консервативно: 1–2% (для новичков)
- Умеренно: 3–5% (для опытных)
- Агрессивно: 5%+ (высокий риск)

### Правило стоп-лосса
Установите лимит потерь на день/неделю:
- Потеряли 20–30% банка за сессию → остановитесь
- Это защитит от «погони за проигрышем»

### Правило тейк-профита
Фиксируйте прибыль:
- Удвоили банк → выведите 50% прибыли
- Это защитит заработанное от возможного проигрыша

## Стратегии ставок

### Флэт (Flat)
Ставите одинаковую сумму на каждое событие. Самая безопасная стратегия.

### Метод Келли
Научный подход: ставка = (кэф × P_выигрыша − 1) / (кэф − 1) × банк

### Прогрессия Фибоначчи
Увеличиваете ставку по последовательности: 1, 1, 2, 3, 5, 8, 13... После выигрыша возвращаетесь на 2 позиции назад.

## Ведение учёта

Создайте таблицу в Excel или Google Sheets:
- Дата, событие, ставка, кэф, результат
- Считайте ROI (доходность на вложения)
- Анализируйте, какие виды ставок работают лучше

## Ответственная игра

Помните: азартные игры — это развлечение, а не заработок. Установите лимиты в личном кабинете букмекера или казино.
    `,
  },
  {
    slug: 'live-casino-guide',
    title: 'Live-казино: как работают live-столы',
    excerpt: 'Как устроено живое казино с реальными дилерами. Какие игры доступны, лучшие операторы, тактики.',
    readTime: '5 мин',
    category: 'Казино',
    emoji: '🃏',
    content: `
## Что такое live-казино?

Live-казино (живое казино) — это формат игры с реальными дилерами в прямом эфире. Дилер находится в настоящей студии и раздаёт карты или крутит колесо рулетки, а вы наблюдаете через видеотрансляцию и делаете ставки через интерфейс.

## Как это работает?

1. Вы заходите в раздел Live в казино
2. Выбираете стол (рулетка, блэкджек, баккара и др.)
3. Делаете ставки через интерфейс
4. Дилер проводит раунд в реальном времени
5. Результат отображается мгновенно

## Популярные live-игры

- **Live Рулетка** — классика, много вариантов (европейская, американская, Lightning)
- **Live Блэкджек** — игра против дилера, требует навыков
- **Live Баккара** — простые правила, популярна у высоких ставок
- **Live Poker** — Casino Hold'em, Three Card Poker
- **Live Шоу** — Crazy Time, Monopoly Live, Dream Catcher

## Лучшие провайдеры live-казино

- **Evolution Gaming** — №1 в мире, лучшие шоу
- **Playtech** — высокий профессионализм дилеров
- **Pragmatic Play Live** — доступные столы

## Советы для live-казино

1. Выбирайте столы с минимальными ставками для начала
2. В блэкджеке изучите базовую стратегию — это снизит преимущество казино
3. Не применяйте прогрессивные системы (Мартингейл) — они не работают
4. Играйте в европейскую рулетку (1 зеро) — лучшие шансы, чем в американской (2 зеро)
    `,
  },
]

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return guides.map(g => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = guides.find(g => g.slug === params.slug)
  if (!guide) return { title: 'Гайд не найден' }
  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: { canonical: `/guides/${guide.slug}` },
  }
}

export default function GuidePage({ params }: PageProps) {
  const guide = guides.find(g => g.slug === params.slug)
  if (!guide) notFound()

  const paragraphs = guide.content.trim().split('\n')

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <BreadcrumbJsonLd items={[{ name: 'Гайды', path: '/guides' }, { name: guide.title, path: `/guides/${guide.slug}` }]} />
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-ink">Главная</Link>
        <span>/</span>
        <Link href="/guides" className="hover:text-ink">Гайды</Link>
        <span>/</span>
        <span className="text-ink-2 truncate max-w-xs">{guide.title}</span>
      </div>

      {/* Back */}
      <Link href="/guides" className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-dark transition-colors mb-8">
        <ArrowLeft size={15} /> Все гайды
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-featured">{guide.category}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-800 text-ink mb-4 leading-snug" style={{fontFamily: 'var(--font-display)', fontWeight:800}}>
          {guide.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-muted">
          <span className="flex items-center gap-1"><Clock size={13} /> {guide.readTime} чтения</span>
          <span className="flex items-center gap-1"><BookOpen size={13} /> Экспертный гайд</span>
        </div>
      </div>

      {/* Content */}
      <div className="service-card p-6 md:p-8">
        <div className="prose-custom">
          {paragraphs.map((line, i) => {
            if (line.startsWith('## ')) return (
              <h2 key={i} className="text-xl font-700 text-ink mt-8 mb-3 first:mt-0" style={{fontFamily: 'var(--font-display)', fontWeight:700}}>
                {line.replace('## ', '')}
              </h2>
            )
            if (line.startsWith('### ')) return (
              <h3 key={i} className="text-lg font-600 text-accent mt-6 mb-2" style={{fontFamily: 'var(--font-display)'}}>
                {line.replace('### ', '')}
              </h3>
            )
            if (line.startsWith('- **')) {
              const match = line.match(/- \*\*(.+?)\*\*(.*)/)
              return match ? (
                <div key={i} className="flex items-start gap-2 my-1.5">
                  <span className="text-accent mt-1 shrink-0">▸</span>
                  <span className="text-ink-2 text-sm"><strong className="text-ink">{match[1]}</strong>{match[2]}</span>
                </div>
              ) : null
            }
            if (line.startsWith('- ')) return (
              <div key={i} className="flex items-start gap-2 my-1.5">
                <span className="text-accent mt-1 shrink-0">▸</span>
                <span className="text-ink-2 text-sm">{line.replace('- ', '')}</span>
              </div>
            )
            if (line.match(/^\d+\. /)) {
              const num = line.match(/^(\d+)\. (.+)/)
              return num ? (
                <div key={i} className="flex items-start gap-3 my-2">
                  <span className="w-6 h-6 rounded-full bg-accent-soft border border-line text-accent text-xs flex items-center justify-center shrink-0 mt-0.5">{num[1]}</span>
                  <span className="text-ink-2 text-sm">{num[2]}</span>
                </div>
              ) : null
            }
            if (line.startsWith('**')) {
              const bold = line.replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink">$1</strong>')
              return <p key={i} className="text-ink-2 text-sm my-2" dangerouslySetInnerHTML={{__html: bold}} />
            }
            if (line.trim() === '') return <div key={i} className="h-2" />
            return (
              <p key={i} className="text-ink-2 text-sm leading-relaxed my-2">
                {line.replace(/\*\*(.+?)\*\*/g, (_, m) => m)}
              </p>
            )
          })}
        </div>
      </div>

      {/* Other guides */}
      <div className="mt-10">
        <h2 className="text-xl font-700 text-ink mb-5" style={{fontFamily: 'var(--font-display)'}}>Другие гайды</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guides.filter(g => g.slug !== guide.slug).slice(0, 4).map(g => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="service-card p-4 group flex items-start gap-3 hover:border-line-strong transition-all">
              <div>
                <p className="text-ink text-sm font-600 group-hover:text-accent transition-colors">{g.title}</p>
                <p className="text-muted text-xs mt-1">{g.readTime} чтения</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
