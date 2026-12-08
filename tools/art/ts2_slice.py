#!/usr/bin/env python3
"""V20-ART-02 slicer: cuts free-standing objects out of the owner's tileset-part-2 JPEG sheets with a real matte.
usage: ts2_slice.py <sheets_dir> <spec.json> <out_dir>
spec = {"groups": [{"sheet": "tileset8.jpeg", "rect": [x0,y0,x1,y1], "prefix": "lily", "min_area": 220}, ...]}
Per group: bg colour = median of the rect border, foreground = Lab distance > thr, grid lines (thin) and specks removed, each remaining connected blob = one sprite
(sorted into reading order), soft alpha from the distance, 1 px matte shrink + colour decontamination so no grey fringe shows on dark or light ground.
Writes <out>/<prefix>_NN.png, <out>/ts2.json (name -> src sheet, rect, size) and <out>/_contact_<prefix>.png (checker, 2x) for the visual check."""
import sys, json, os
import numpy as np, cv2
from PIL import Image

def lab(a): return cv2.cvtColor(a, cv2.COLOR_RGB2LAB).astype(np.float32)

def slice_group(im, g):
    x0, y0, x1, y1 = g["rect"]; crop = np.array(im.crop((x0, y0, x1, y1)).convert("RGB"))
    h, w = crop.shape[:2]; border = np.concatenate([crop[:3].reshape(-1, 3), crop[-3:].reshape(-1, 3), crop[:, :3].reshape(-1, 3), crop[:, -3:].reshape(-1, 3)])
    bg = np.median(border, axis=0).astype(np.uint8); L = lab(crop); bgL = lab(bg.reshape(1, 1, 3))[0, 0]
    d = np.sqrt(((L - bgL) ** 2).sum(-1)); thr = g.get("thr", 17.0)
    mask = (d > thr).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((g.get("open", 3),) * 2, np.uint8))   # kills 1-2 px grid lines and the tick marks where a grid line meets an object
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((g.get("close", 5),) * 2, np.uint8))
    n, lbl, st, _ = cv2.connectedComponentsWithStats(mask, connectivity=8); out = []
    for i in range(1, n):
        x, y, bw, bh, a = st[i]
        if a < g.get("min_area", 220) or min(bw, bh) < g.get("min_dim", 10) or max(bw, bh) > 9 * min(bw, bh): continue
        out.append((y // g.get("row", 60), x, i, (x, y, bw, bh)))
    out.sort(key=lambda t: (t[0], t[1])); res = []
    for k, (_, _, i, (x, y, bw, bh)) in enumerate(out):
        pad = 3; xa, ya, xb, yb = max(0, x - pad), max(0, y - pad), min(w, x + bw + pad), min(h, y + bh + pad)
        m = (lbl[ya:yb, xa:xb] == i).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); filled = np.zeros_like(m); cv2.drawContours(filled, cnts, -1, 1, -1)   # fill holes
        keep = np.maximum(filled, m) if g.get("holes") else filled
        keep = cv2.erode(keep, np.ones((3, 3), np.uint8)); soft = cv2.GaussianBlur(keep.astype(np.float32), (0, 0), 0.8)
        a = np.clip(soft * np.clip((d[ya:yb, xa:xb] - 6) / 14, 0, 1) * 1.15, 0, 1) if g.get("alpha_from_d", False) else soft
        rgb = crop[ya:yb, xa:xb].astype(np.float32); al = np.clip(a, 0, 1)[..., None]
        dec = np.where(al > 0.05, (rgb - (1 - al) * bg.astype(np.float32)) / np.maximum(al, 0.05), rgb); dec = np.clip(dec, 0, 255)
        rgba = np.dstack([dec, al[..., 0] * 255]).astype(np.uint8); ys, xs = np.where(rgba[..., 3] > 8)
        if len(xs) == 0: continue
        rgba = rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; res.append((rgba, [x0 + xa + int(xs.min()), y0 + ya + int(ys.min())]))
    return res

def main(sheets, spec_path, out):
    os.makedirs(out, exist_ok=True); spec = json.load(open(spec_path)); man = {}
    for g in spec["groups"]:
        im = Image.open(os.path.join(sheets, g["sheet"])); items = slice_group(im, g); tiles = []
        for k, (rgba, org) in enumerate(items):
            name = f'{g["prefix"]}_{k + 1:02d}'; Image.fromarray(rgba, "RGBA").save(os.path.join(out, name + ".png"))
            man[name] = {"sheet": g["sheet"], "x": int(org[0]), "y": int(org[1]), "w": int(rgba.shape[1]), "h": int(rgba.shape[0])}; tiles.append((name, rgba))
        if tiles:   # contact sheet on a dark / light checker-free split, 2x, names under each
            cw = max(r.shape[1] for _, r in tiles) * 2 + 10; ch = max(r.shape[0] for _, r in tiles) * 2 + 22; cols = max(1, min(6, 1500 // cw)); rows = (len(tiles) + cols - 1) // cols
            sheet = Image.new("RGB", (cols * cw, rows * ch), (40, 44, 52))
            for k, (name, r) in enumerate(tiles):
                t = Image.fromarray(r, "RGBA"); t = t.resize((t.width * 2, t.height * 2), Image.NEAREST); cx, cy = (k % cols) * cw, (k // cols) * ch
                if k % 2: sheet.paste((210, 205, 190), (cx, cy, cx + cw, cy + ch))
                sheet.paste(t, (cx + 4, cy + 14), t)
                from PIL import ImageDraw; ImageDraw.Draw(sheet).text((cx + 3, cy + 1), name[len(g["prefix"]) + 1:], fill=(255, 255, 0))
            sheet.save(os.path.join(out, f'_contact_{g["prefix"]}.png'))
        print(g["prefix"], len(items), "sprites")
    json.dump(man, open(os.path.join(out, "ts2.json"), "w"), indent=0)

if __name__ == "__main__": main(*sys.argv[1:4])
