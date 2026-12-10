"""Turn generated photos into web-ready AVIF and WebP files for the site.

usage: python3 tools/make-photos.py <folder with originals> [name ...]

Name each original as in docs/image-prompts.md (for example
36-kitchen-toward-harbor-window.jpg or .png). A leading prompt number such as
"36-" is ignored, so the plain slot name works too. Each one is centre-cropped to the
shape it is shown in (leaving out the generator's corner logo, see LOGO_ZONE) and
saved to public/photos/ at the largest size the original can give, never enlarged,
with 480/960 px steps for srcset and a manifest.json that lists them. Media.astro picks the files up by name at build time; slots
without a photo keep their placeholder.

Needs Pillow 11+ (or `pip install pillow pillow-avif-plugin` on older Pillow).
"""
import json, os, re, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public', 'photos')
SLOTS = json.load(open(os.path.join(HERE, 'photo-slots.json')))  # name: [width, height]
PILLS = json.load(open(os.path.join(HERE, 'pill-photos.json')))  # photos that also get a 3:2 crop for inline heading pills
AVIF_Q, WEBP_Q = 80, 85
WIDTHS = (480, 960)  # smaller steps for srcset; the full size is the file without a suffix
EXTS = ('.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff')
# The generator stamps a small sparkle logo about 56-90 px in from the bottom-right corner
# (fixed size, whatever the image size). We crop it out rather than paint over it.
LOGO_ZONE = 94


def content_box(im):
    """Box of the picture inside any near-white frame the generator left around it."""
    a = np.asarray(im.convert('L')).astype(int)
    h, w = a.shape
    nw = a < 245
    cols = np.where(nw.mean(0) > 0.2)[0]; rows = np.where(nw.mean(1) > 0.2)[0]
    l, t, r, b = cols[0], rows[0], w - 1 - cols[-1], h - 1 - rows[-1]
    if max(l, t, r, b) <= 4:
        return (0, 0, w, h)
    return (l + 3, t + 3, w - r - 3, h - b - 3)  # 3 px in, to lose the soft edge of the frame


def ratio_crop(box, r):
    """Largest box of ratio r inside box, centred."""
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    if w / h > r:
        nw = round(h * r); x = x0 + (w - nw) // 2
        return (x, y0, x + nw, y1)
    nh = round(w / r); y = y0 + (h - nh) // 2
    return (x0, y, x1, y + nh)


def crop_box(im, r):
    """Crop of ratio r that keeps as much of the picture as it can and leaves out the logo."""
    x0, y0, x1, y1 = content_box(im)
    W, H = im.size
    # logo zone measured from the picture's own edge: a frame already takes some of it
    mr = max(0, LOGO_ZONE - (W - x1)); mb = max(0, LOGO_ZONE - (H - y1))
    cands = [ratio_crop((x0, y0, x1 - mr, y1), r), ratio_crop((x0, y0, x1, y1 - mb), r)]
    return max(cands, key=lambda c: (c[2] - c[0]) * (c[3] - c[1]))


def save(im, stem):
    sizes = []
    for ext, opts in (('avif', dict(quality=AVIF_Q, speed=4)), ('webp', dict(quality=WEBP_Q, method=6))):
        p = os.path.join(OUT, f'{stem}.{ext}')
        im.save(p, **opts)
        sizes.append(os.path.getsize(p) // 1024)
    print(f'{stem} {im.size[0]}x{im.size[1]}  avif {sizes[0]} KB  webp {sizes[1]} KB', flush=True)


def build(job):
    path, name, size = job
    w, h = size or SLOTS[name]
    out_name = name if size is None else f'{name}-pill'
    src = Image.open(path).convert('RGB')
    box = crop_box(src, w / h)
    im = src.crop(box)
    if im.size[0] > w:
        im = im.resize((w, h), Image.LANCZOS)  # never enlarge: the full size is whatever the original can give
    os.makedirs(OUT, exist_ok=True)
    full = im.size[0]
    save(im, out_name)
    widths = [full]
    if size is None:
        for sw in WIDTHS:
            if sw < full * 0.85:  # a step that close to the full size is not worth a file
                save(im.resize((sw, round(im.size[1] * sw / full)), Image.LANCZOS), f'{out_name}-{sw}')
                widths.append(sw)
    return out_name, sorted(widths), list(im.size)


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src, only = sys.argv[1], set(sys.argv[2:])
    jobs = []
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
        jobs.append((os.path.join(src, f), name, None))
        if name in PILLS:
            jobs.append((os.path.join(src, f), name, (600, 400)))
    with ProcessPoolExecutor() as ex:
        results = list(ex.map(build, jobs))
    # manifest: which widths exist for each photo, read by Media.astro to write srcset
    mp = os.path.join(OUT, 'manifest.json')
    manifest = json.load(open(mp)) if os.path.exists(mp) else {}
    for out_name, widths, dims in results:
        if not out_name.endswith('-pill'):
            manifest[out_name] = widths
    json.dump(dict(sorted(manifest.items())), open(mp, 'w'), indent=0)
    missing = [n for n in SLOTS if not os.path.exists(os.path.join(OUT, f'{n}.webp'))]
    print(f'\n{len([j for j in jobs if j[2] is None])} photos built. {len(missing)} slots still use placeholders.')
