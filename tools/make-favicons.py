"""Tab icons from assets/img/equilibrio.png on a rounded cream square (site colour --panel #F9F6F2).

Usage: python3 tools/make-favicons.py assets/img/equilibrio.png static
"""
import sys
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
art = Image.open(src).convert('RGBA')
art = art.crop(art.getchannel('A').getbbox())

def icon(size, radius_frac, fill_frac, bg='#F9F6F2'):
    k = 8
    S = size * k
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle([0, 0, S - 1, S - 1], radius=round(S * radius_frac), fill=bg)
    h = round(S * fill_frac)
    w = round(art.width * h / art.height)
    a = art.resize((w, h), Image.LANCZOS)
    im.alpha_composite(a, ((S - w) // 2, (S - h) // 2))
    return im.resize((size, size), Image.LANCZOS)

icon(32, 0.18, 0.92).save(f'{out}/favicon-32.png')
icon(192, 0.18, 0.86).save(f'{out}/favicon-192.png')
# iPhone home screen: square and opaque, iOS rounds the corners itself.
icon(180, 0, 0.82).convert('RGB').save(f'{out}/apple-touch-icon.png')
