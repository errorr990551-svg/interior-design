#!/usr/bin/env python3
"""Make WebP copies of every JPEG in public/images for <picture>/srcset.

For each image.jpg it writes image.webp (same size) and image-480.webp / image-768.webp
when the original is wider, plus src/content/image-variants.json, which the React <Img>
component and the static content build read. Re-run after adding or replacing images:
    python3 scripts/optimize-images.py
"""
import json, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
WIDTHS = (480, 768)
QUALITY = 78
manifest = {}
for jpg in sorted((PUBLIC / 'images').rglob('*.jpg')):
    im = Image.open(jpg).convert('RGB')
    w, h = im.size
    widths = [x for x in WIDTHS if x < w] + [w]
    for x in widths:
        out = jpg.with_name(f'{jpg.stem}.webp' if x == w else f'{jpg.stem}-{x}.webp')
        img = im if x == w else im.resize((x, round(h * x / w)), Image.LANCZOS)
        img.save(out, 'WEBP', quality=QUALITY, method=6)
    manifest['/' + jpg.relative_to(PUBLIC).as_posix()] = {'w': w, 'h': h, 'widths': widths}
(ROOT / 'src' / 'content' / 'image-variants.json').write_text(json.dumps(manifest, indent=1) + '\n')
print(f'{len(manifest)} images')
