"""Второй проход по обложкам слотов: slotslaunch -> demoslot -> bigwinboard. python fetch_games2.py <root>"""
import io, json, os, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

root = sys.argv[1]
out_dir = os.path.join(root, 'public', 'img', 'games')
os.makedirs(out_dir, exist_ok=True)
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

src = io.open(os.path.join(root, 'lib', 'games.ts'), encoding='utf-8').read()
S = r"'((?:[^'\\]|\\.)*)'"
games = {}
for slug, name, prov in re.findall(r"slug: " + S + r"[^{}]*?name: " + S + r"[^{}]*?providerSlug: " + S, src, flags=re.S):
    games.setdefault(slug, (name.replace("\\'", "'"), prov))
print('unique games', len(games))

PROV_ALIASES = {
    'playn-go': ['playn-go'], 'playngo': ['playn-go'], 'evolution': ['evolution', 'evolution-gaming'],
    'microgaming': ['microgaming', 'games-global', 'just-for-the-win', 'stormcraft-studios', 'triple-edge-studios'],
    'novomatic': ['novomatic', 'greentube'], 'igrosoft': ['igrosoft'], 'egt': ['egt', 'amusnet', 'egt-interactive'],
    'big-time-gaming': ['big-time-gaming'], 'red-tiger': ['red-tiger', 'red-tiger-gaming'],
    'netent': ['netent'], 'elk-studios': ['elk-studios'], 'push-gaming': ['push-gaming'],
}


def get(url, binary=False):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en'})
    with urllib.request.urlopen(req, timeout=25) as r:
        d = r.read()
        return d if binary else d.decode('utf-8', 'ignore')


def og(html):
    m = re.search(r'og:image" content="([^"]+)"', html)
    return m.group(1) if m else None


def slugify(n):
    return re.sub(r'[^a-z0-9]+', '-', n.lower().replace("'", '')).strip('-')


def bad(img):
    l = img.lower()
    return any(x in l for x in ('og-image', 'logo', 'default', 'avatar', 'placeholder'))


def pages(slug, name, prov):
    names = []
    for n in (slug, slugify(name)):
        if n not in names:
            names.append(n)
    for p in PROV_ALIASES.get(prov, [prov]):
        for n in names:
            yield f'https://slotslaunch.com/{p}/{n}'
    for n in names:
        yield f'https://www.demoslot.com/{n}/'
        yield f'https://www.demoslot.com/{n}-slot/'
    for p in PROV_ALIASES.get(prov, [prov]):
        for n in names:
            yield f'https://www.bigwinboard.com/{n}-{p}-slot-review/'
        yield f'https://www.bigwinboard.com/{names[0]}-slot-review/'


def save(data, path):
    im = Image.open(io.BytesIO(data)).convert('RGB')
    if im.width > 400:
        im = im.resize((400, round(im.height * 400 / im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=72, method=6)


def work(item):
    slug, (name, prov) = item
    path = os.path.join(out_dir, slug + '.webp')
    if os.path.exists(path):
        return 'exists', slug, ''
    for page in pages(slug, name, prov):
        try:
            img = og(get(page))
            if not img or bad(img):
                continue
            save(get(img, binary=True), path)
            return 'ok', slug, page
        except Exception:
            continue
    return 'miss', slug, f'{name} | {prov}'


with ThreadPoolExecutor(8) as ex:
    for r in ex.map(work, games.items()):
        print(*r)
print('files:', len(os.listdir(out_dir)))
