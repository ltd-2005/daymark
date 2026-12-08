"""Turn generated photos into web-ready AVIF and WebP files for the site.

usage: python3 tools/make-photos.py <folder with originals> [name ...]

Name each original as in docs/image-prompts.md (for example
36-kitchen-toward-harbor-window.jpg or .png). A leading prompt number such as
"36-" is ignored, so the plain slot name works too. Each one is centre-cropped to the
shape it is shown in, resized to the largest it is ever shown at 2x and saved
to public/photos/. Media.astro picks the files up by name at build time; slots
without a photo keep their placeholder.

Needs Pillow 11+ (or `pip install pillow pillow-avif-plugin` on older Pillow).
"""
import json, os, re, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public', 'photos')
SLOTS = json.load(open(os.path.join(HERE, 'photo-slots.json')))  # name: [width, height]
PILLS = json.load(open(os.path.join(HERE, 'pill-photos.json')))  # photos that also get a 3:2 crop for inline heading pills
AVIF_Q, WEBP_Q = 58, 80
EXTS = ('.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff')


def ratio_crop(im, r):
    w, h = im.size
    if w / h > r:
        nw = round(h * r); x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / r); y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))


def build(path, name, size=None):
    w, h = size or SLOTS[name]
    out_name = name if size is None else f'{name}-pill'
    im = Image.open(path).convert('RGB')
    im = ratio_crop(im, w / h).resize((w, h), Image.LANCZOS)
    os.makedirs(OUT, exist_ok=True)
    for ext, opts in (('avif', dict(quality=AVIF_Q, speed=3)), ('webp', dict(quality=WEBP_Q, method=6))):
        p = os.path.join(OUT, f'{out_name}.{ext}')
        im.save(p, **opts)
        print(f'{out_name}.{ext}', f'{w}x{h}', os.path.getsize(p) // 1024, 'KB')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src, only = sys.argv[1], set(sys.argv[2:])
    found = 0
    for f in sorted(os.listdir(src)):
        name, ext = os.path.splitext(f)
        if ext.lower() not in EXTS:
            continue
        if name not in SLOTS:
            name = re.sub(r'^\d+-', '', name)  # drop the prompt number
        if name not in SLOTS:
            print('skipped (no slot with this name):', f)
            continue
        if only and name not in only:
            continue
        build(os.path.join(src, f), name); found += 1
        if name in PILLS:
            build(os.path.join(src, f), name, (600, 400))
    missing = [n for n in SLOTS if not os.path.exists(os.path.join(OUT, f'{n}.webp'))]
    print(f'\n{found} photos built. {len(missing)} slots still use placeholders.')
