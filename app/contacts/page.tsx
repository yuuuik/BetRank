import { Metadata } from 'next'
import Link from 'next/link'
import { InfoPage } from '@/components/layout/InfoPage'
import { CONTACT_EMAIL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Контакты редакции',
  description: 'Как связаться с редакцией BetRank: сообщить о неточности в обзоре, устаревшем бонусе или нерабочей ссылке, предложить сотрудничество.',
  alternates: { canonical: '/contacts' },
}

export default function ContactsPage() {
  return (
    <InfoPage title="Контакты" path="/contacts" lead="Пишите, если нашли ошибку, устаревший бонус или нерабочую ссылку.">
      {CONTACT_EMAIL ? (
        <p>
          Почта редакции: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Обычно отвечаем в течение
          нескольких рабочих дней.
        </p>
      ) : null}

      <h2>По каким вопросам писать</h2>
      <ul>
        <li>Неточность в обзоре, условиях бонуса или способах оплаты.</li>
        <li>Не работает ссылка или зеркало казино.</li>
        <li>Предложения по сотрудничеству и размещению информации о казино.</li>
      </ul>

      <h2>Чем мы не можем помочь</h2>
      <p>
        BetRank не является представителем казино и не имеет доступа к аккаунтам игроков. Вопросы
        о выплатах, блокировке аккаунта или отмене бонуса решаются только через поддержку самого казино.
        Если поддержка не помогает, можно направить жалобу регулятору, выдавшему лицензию.
      </p>
      <p>
        Если вы чувствуете, что теряете контроль над игрой, прочитайте раздел{' '}
        <Link href="/responsible-gaming">«Ответственная игра»</Link>.
      </p>
    </InfoPage>
  )
}
