"""Добирает lucky-streak-3, делает аккуратные текстовые обложки для оставшихся игр/брендов,
и генерирует lib/images.ts со списком реально существующих картинок. python finish_images.py <root>"""
import io, os, re, sys, urllib.request
from PIL import Image, ImageDraw, ImageFont

root = sys.argv[1]
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
img_dir = os.path.join(root, 'public', 'img')


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=25).read()


# 1) lucky-streak-3 с правильным провайдером
p = os.path.join(img_dir, 'games', 'lucky-streak-3.webp')
if not os.path.exists(p):
    try:
        im = Image.open(io.BytesIO(get('https://assets.slotslaunch.com/108067/lucky-streak-3.jpg'))).convert('RGB')
        im = im.resize((400, round(im.height * 400 / im.width)), Image.LANCZOS)
        im.save(p, 'WEBP', quality=72, method=6)
        print('ok lucky-streak-3')
    except Exception as e:
        print('fail lucky-streak-3', e)

# 2) данные
S = r"'((?:[^'\\]|\\.)*)'"
gsrc = io.open(os.path.join(root, 'lib', 'games.ts'), encoding='utf-8').read().replace('"Play' + "'" + 'n GO"', "'Play\\\\'n GO'")
games = {}
for slug, name, prov, color in re.findall(r"slug: " + S + r"[^{}]*?name: " + S + r"[^{}]*?provider: " + S + r"[^{}]*?color: " + S, gsrc, flags=re.S):
    games.setdefault(slug, (name.replace("\\'", "'"), prov.replace("\\'", "'"), color))
psrc = io.open(os.path.join(root, 'lib', 'providers.ts'), encoding='utf-8').read()
providers = {s: (n.replace("\\'", "'"), c) for s, n, c in re.findall(r"slug: " + S + r",\s*name: " + S + r",\s*logo: " + S + r",\s*color: " + S, psrc)
             and [(a, b, d) for a, b, _, d in re.findall(r"slug: " + S + r",\s*name: " + S + r",\s*logo: " + S + r",\s*color: " + S, psrc)]}

FONT_B = 'C:/Windows/Fonts/segoeuib.ttf'
FONT_R = 'C:/Windows/Fonts/segoeui.ttf'


def hex_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) if len(h) == 6 else (60, 60, 70)


def darken(rgb, k=0.55):
    return tuple(int(c * k) for c in rgb)


def wrap(draw, text, font, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=font) <= width:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def text_cover(path, title, sub, color):
    W, H = 400, 230
    base = darken(hex_rgb(color))
    im = Image.new('RGB', (W, H), base)
    d = ImageDraw.Draw(im)
    for y in range(H):  # мягкий вертикальный переход, без «неона»
        k = 1 - y / H * 0.35
        d.line([(0, y), (W, y)], fill=tuple(int(c * k) for c in base))
    size = 40
    while True:
        f = ImageFont.truetype(FONT_B, size)
        lines = wrap(d, title, f, W - 48)
        if len(lines) <= 2 or size <= 24:
            break
        size -= 4
    y = (H - len(lines) * (size + 6)) // 2 - 10
    for line in lines:
        d.text((24, y), line, font=f, fill=(255, 255, 255))
        y += size + 6
    d.text((24, H - 38), sub, font=ImageFont.truetype(FONT_R, 18), fill=(235, 235, 240))
    im.save(path, 'WEBP', quality=80, method=6)


def text_logo(path, name, color):
    px = 128
    im = Image.new('RGB', (px, px), (255, 255, 255))
    d = ImageDraw.Draw(im)
    initials = ''.join(w[0] for w in re.sub(r'[^A-Za-z0-9 ]', ' ', name).split()[:3]).upper() or name[:2].upper()
    f = ImageFont.truetype(FONT_B, 56 if len(initials) <= 2 else 44)
    tw = d.textlength(initials, font=f)
    d.text(((px - tw) / 2, 30), initials, font=f, fill=darken(hex_rgb(color), 0.8))
    im.save(path, 'WEBP', quality=85, method=6)


gen_games, gen_brands = [], []
for slug, (name, prov, color) in games.items():
    p = os.path.join(img_dir, 'games', slug + '.webp')
    if not os.path.exists(p):
        text_cover(p, name, prov, color)
        gen_games.append(slug)
for slug, (name, color) in providers.items():
    p = os.path.join(img_dir, 'providers', slug + '.webp')
    if not os.path.exists(p):
        text_logo(p, name, color)
        gen_brands.append(slug)
print('generated covers:', len(gen_games), gen_games)
print('generated provider logos:', gen_brands)

# 3) манифест
def ls(kind):
    return sorted(f[:-5] for f in os.listdir(os.path.join(img_dir, kind)) if f.endswith('.webp'))

ts = ['// Сгенерировано скриптом: какие картинки лежат в public/img. Не редактировать вручную.',
      f"export const GAME_IMAGES = new Set<string>({ls('games')!r})".replace("'", '"').replace('[', '[\n  ').replace(']', '\n]'),
      f"export const PROVIDER_IMAGES = new Set<string>({ls('providers')!r})".replace("'", '"'),
      f"export const CASINO_IMAGES = new Set<string>({ls('casinos')!r})".replace("'", '"'),
      '']
io.open(os.path.join(root, 'lib', 'images.ts'), 'w', encoding='utf-8', newline='\n').write('\n'.join(ts))
print('games', len(ls('games')), 'providers', len(ls('providers')), 'casinos', len(ls('casinos')))
