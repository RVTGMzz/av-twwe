"""Process existing/generated art only; never draw character art.

Run from repo root with the pipeline's Pillow/NumPy environment. Existing V4
references are immutable. --raw must be output of a dedicated image generator.
"""
import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

from check_master import check
from check_gaps import find as find_gaps
from clean_halo import find_halo


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--raw', type=Path, required=True)
    ap.add_argument('--refs', type=Path, required=True)
    ap.add_argument('--out', type=Path, required=True)
    ap.add_argument('--art-source', choices=['host_image:image_gen', 'sprite-gen:codex-login'],
                    default='host_image:image_gen')
    args = ap.parse_args()
    if args.out.exists():
        ap.error('output must be a new directory')
    refs = sorted(args.refs.glob('*.webp'))
    palettes = [{p[:3] for p in Image.open(f).convert('RGBA').getdata() if p[3]} for f in refs]
    assert len(refs) == 8 and all(p == palettes[0] for p in palettes)
    palette = sorted(palettes[0])
    assert len(palette) == 47
    args.out.mkdir(parents=True)
    raw = Image.open(args.raw).convert('RGBA')
    # Preserve the generator's actual alpha; remove its soft transparent fringe.
    raw.putalpha(raw.getchannel('A').point(lambda a: 255 if a >= 128 else 0))
    bbox = raw.getbbox()
    crop = raw.crop(bbox)
    scale = 89 / crop.height
    size = (round(crop.width * scale), 89)
    assert size[0] <= 60, 'generated proportions do not fit; regenerate'
    sprite = crop.resize(size, Image.Resampling.NEAREST)
    data = np.asarray(sprite).copy()
    opaque = data[:, :, 3] == 255
    rgb = data[:, :, :3][opaque].astype(np.int32)
    pal = np.array(palette, dtype=np.int32)
    nearest = ((rgb[:, None, :] - pal[None, :, :]) ** 2).sum(axis=2).argmin(axis=1)
    data[:, :, :3][opaque] = pal[nearest].astype(np.uint8)
    data[~opaque] = 0
    sprite = Image.fromarray(data)
    im = Image.new('RGBA', (64, 96))
    offset = (32 - size[0] // 2, 94 - size[1])
    im.alpha_composite(sprite, offset)
    # Remove 4-disconnected sampling crumbs; never paste/redraw body parts.
    px = im.load()
    isolated = [(x, y) for y in range(96) for x in range(64) if px[x, y][3] and
                not any(0 <= x+dx < 64 and 0 <= y+dy < 96 and px[x+dx, y+dy][3]
                        for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)))]
    for p in isolated:
        px[p] = (0, 0, 0, 0)
    # Existing repo halo rule, palette-preserving, without sync_layers side effects.
    dark = [c for c in palette if max(c) < 115]
    fixes = []
    for _ in range(16):
        hits = find_halo(im)
        if not hits:
            break
        for pos, want in hits:
            colour = min(dark, key=lambda c: sum((c[i]-want[i])**2 for i in range(3)))
            fixes.append({'xy': list(pos), 'before': list(px[pos]), 'after': list(colour)+( [255])})
            px[pos] = colour+(255,)
    png = args.out / 'trainer_f_sw_64x96.png'
    webp = png.with_suffix('.webp')
    im.save(png)
    im.save(webp, lossless=True, exact=True, method=6)
    assert webp.read_bytes()[12:16] == b'VP8L'
    assert Image.open(webp).convert('RGBA').tobytes() == im.tobytes()
    _, qa = check(str(png))
    # V4 has no labels yet. Apply the existing gap detector conservatively to
    # every lower-body pixel, rather than inventing modular labels.
    gap_candidates = find_gaps(im, Image.new('P', (64,96), 1))
    ordered = ['s','sw','w','nw','n','ne','e','se']
    for zoom in (1,4):
        sheet = Image.new('RGBA', (80*8,116), (24,27,34,255))
        draw = ImageDraw.Draw(sheet)
        for n,d in enumerate(ordered):
            source = png if d == 'sw' else args.refs / f'trainer_f_{d}_64x96.webp'
            sheet.alpha_composite(Image.open(source).convert('RGBA'), (n*80+8,18))
            draw.text((n*80+8,2), d.upper()+(' NEW' if d=='sw' else ' REF'), fill='white')
        sheet.resize((sheet.width*zoom,sheet.height*zoom),Image.Resampling.NEAREST).save(args.out/f'preview_{zoom}x.png')
    report = {
        'status': 'candidate_pending_owner_direction_approval',
        'art_source': args.art_source, 'raw_sha256': sha(args.raw),
        'reference_files': {f.name: sha(f) for f in refs},
        'canvas': [64,96], 'pivot': [32,94], 'ground_y':93,
        'normalization': {'alpha_threshold':128,'raw_bbox':bbox,'uniform_scale':scale,
                          'rounded_size':size,'offset':offset,'resampler':'nearest',
                          'isolated_samples_removed':isolated,'halo_recolours':fixes},
        'palette':palette,'qa':qa,'gap_candidates_without_labels':gap_candidates,
        'lossless_roundtrip':True,'files':{p.name:sha(p) for p in (png,webp)},
        'limits': ['Scale normalization does not prove anatomical consistency.',
                   'Ponytail side and NW/NE alignment require owner review.',
                   'Seven existing directions remain unchanged references; their halo QA fails.',
                   'No modular layers or animations authorized before eight-direction approval.']}
    (args.out/'qa.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({'qa':qa,'gap_candidates':gap_candidates,'out':str(args.out)}))


if __name__ == '__main__':
    main()
