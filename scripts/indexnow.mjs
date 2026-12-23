// Сообщает Яндексу и Bing об изменённых страницах через IndexNow.
// Запуск после деплоя: npm run indexnow (страницы с датой обновления за последние 3 дня)
//                     npm run indexnow -- --all (вся карта сайта)
const HOST = 'www.betrank.win'
const KEY = 'c5c60b2a8092f757dcd6e1eebde06d7b' // публичный ключ, тот же лежит в public/c5c60b2a8092f757dcd6e1eebde06d7b.txt
const all = process.argv.includes('--all')

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
const since = Date.now() - 3 * 864e5
const urlList = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(m => ({ loc: m[1].match(/<loc>(.*?)<\/loc>/)[1], mod: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] }))
  .filter(u => all || (u.mod && Date.parse(u.mod) >= since))
  .map(u => u.loc)

if (!urlList.length) { console.log('Нет свежих страниц'); process.exit(0) }
console.log(`Страниц: ${urlList.length}`)
for (const api of ['https://yandex.com/indexnow', 'https://api.indexnow.org/indexnow']) {
  const r = await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  })
  console.log(new URL(api).host, r.status, (await r.text()).slice(0, 200))
}
