"""Логотипы провайдеров и казино: apple-touch-icon / большой favicon сайта -> квадратный WebP 128px.
Запуск: python fetch_brands.py <project_root>"""
import io, os, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

root = sys.argv[1]
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

PROVIDERS = {
    'pragmatic-play': 'pragmaticplay.com', 'evolution': 'evolution.com', 'spribe': 'spribe.co',
    'novomatic': 'novomatic.com', 'netent': 'netent.com', 'hacksaw-gaming': 'hacksawgaming.com',
    'bgaming': 'bgaming.com', '1win-games': '1win.com', 'push-gaming': 'pushgaming.com',
    'nolimit-city': 'nolimitcity.com', 'playn-go': 'playngo.com', 'red-tiger': 'redtiger.com',
    'yggdrasil': 'yggdrasilgaming.com', 'relax-gaming': 'relax-gaming.com', 'big-time-gaming': 'bigtimegaming.com',
    'microgaming': 'gamesglobal.com', 'wazdan': 'wazdan.com', 'elk-studios': 'elk-studios.com',
    'quickspin': 'quickspin.com', 'endorphina': 'endorphina.com', 'smartsoft-gaming': 'smartsoftgaming.com',
    'amatic': 'amatic.com', 'playson': 'playson.com', 'igrosoft': 'igrosoft.com',
    'blueprint-gaming': 'blueprintgaming.com', 'egt': 'egt-interactive.com', 'spinomenal': 'spinomenal.com',
    'thunderkick': 'thunderkick.com', 'gamomat': 'gamomat.com',
}

src = io.open(os.path.join(root, 'lib', 'data.ts'), encoding='utf-8').read()
CASINOS = {}
for slug, site in re.findall(r"slug: '([^']+)', name: '[^']+'.*?website: '([^']+)'", src, flags=re.S):
    CASINOS[slug] = urllib.parse.urlparse(site).netloc
CASINOS.update({'fugu': 'fugu.casino', 'stake': 'stake.com'})  # у этих в данных зеркала


def get(url, binary=False):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = r.read()
        return (data, r.geturl()) if binary else (data.decode('utf-8', 'ignore'), r.geturl())


def icon_candidates(domain):
    out = []
    try:
        html, final = get('https://' + domain + '/')
        for tag in re.findall(r'<link[^>]+>', html, flags=re.I):
            rel = re.search(r'rel="([^"]+)"', tag, flags=re.I)
            href = re.search(r'href="([^"]+)"', tag, flags=re.I)
            if not rel or not href:
                continue
            rel = rel.group(1).lower()
            if 'apple-touch-icon' in rel or 'icon' in rel:
                size = re.search(r'sizes="(\d+)x', tag)
                prio = (2 if 'apple' in rel else 1, int(size.group(1)) if size else 0)
                out.append((prio, urllib.parse.urljoin(final, href.group(1).replace('&amp;', '&'))))
    except Exception:
        pass
    out.sort(reverse=True)
    urls = [u for _, u in out if not u.endswith('.svg')]
    urls.append(f'https://www.google.com/s2/favicons?domain={domain}&sz=256')
    return urls


def to_square_webp(data, path, px=128):
    im = Image.open(io.BytesIO(data))
    if getattr(im, 'n_frames', 1) > 1:
        im.seek(0)
    im = im.convert('RGBA')
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    side = max(im.width, im.height)
    canvas = Image.new('RGBA', (side, side), (255, 255, 255, 0))
    canvas.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    canvas = canvas.resize((px, px), Image.LANCZOS)
    bg = Image.new('RGB', (px, px), (255, 255, 255))
    bg.paste(canvas, mask=canvas.split()[3])
    bg.save(path, 'WEBP', quality=80, method=6)
    return min(im.width, im.height)


def work(args):
    kind, slug, domain = args
    out_dir = os.path.join(root, 'public', 'img', kind)
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, slug + '.webp')
    best = None
    for url in icon_candidates(domain):
        try:
            data, _ = get(url, binary=True)
            im = Image.open(io.BytesIO(data))
            size = min(im.size)
            if best is None or size > best[0]:
                best = (size, data, url)
            if size >= 120:
                break
        except Exception:
            continue
    if not best or best[0] < 32:
        return kind, slug, 'miss', best[0] if best else 0, ''
    to_square_webp(best[1], path)
    return kind, slug, 'ok', best[0], best[2]


jobs = [('providers', s, d) for s, d in PROVIDERS.items()] + [('casinos', s, d) for s, d in CASINOS.items()]
with ThreadPoolExecutor(8) as ex:
    for r in ex.map(work, jobs):
        print(*r)
