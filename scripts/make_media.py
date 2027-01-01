#!/usr/bin/env python3
"""Cuts icons and app screens out of the private materials folder into public/media.
Run from anywhere: python3 scripts/make_media.py . Needs Pillow. Output is committed.
The store screenshots carry a marketing headline; only the app screen itself is kept."""
import json, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

SITE = Path(__file__).resolve().parent.parent
MATERIALS = SITE.parent / "materials"
OUT = SITE / "public/media"
apps = json.loads((SITE / "data/public-apps.json").read_text("utf8"))["apps"]

# Screen area inside the drawn device frame, measured per screenshot template.
PHONE = {
    "wattpane": (97, 369, 623, 1513), "keypane": (97, 369, 623, 1513), "pegcraft": (97, 369, 623, 1513),
    "split": (100, 382, 621, 1519), "amizu": (84, 312, 635, 1512), "evenhead": (96, 367, 623, 1515),
    "jasscoach": (81, 305, 639, 1523),
}
PAD = {
    "wattpane": (160, 379, 1040, 1553), "pegcraft": (160, 379, 1040, 1553),
    "keypane": (160, 379, 1040, 1062),  # the lower part of this screen is empty
    "split": (192, 388, 1008, 1557), "jasscoach": (166, 392, 1034, 1551),
    "amizu": (166, 391, 1034, 1300),  # empty below the page
    "evenhead": (148, 212, 1052, 873),
}
# These screens were already cropped to the app when they were collected. The box is None: keep all of it, scaled to this width.
WHOLE = {"PHONE": 526, "PAD": 880}
for s in ("hoopproof", "paperhex", "kimariji", "scopachiara", "beloteclaire", "ocherise", "kifukurabe", "hansulab", "wurfpfad", "otomasu"):
    PHONE[s] = PAD[s] = None
# Below the red band there is only empty mat.
BAND = {"kimariji": (0, 0, 720, 1290)}
STORE_LANG = {"en": "en-US", "de": "de-DE", "fr": "fr-FR", "it": "it", "es": "es-ES", "nl": "nl-NL", "zh-Hans": "zh-Hans",
              "pt-BR": "pt-BR", "ja": "ja", "ko": "ko", "zh-Hant": "zh-Hant"}
# Extra screens used by finished product pages: slug -> [(file, box)]
SCREENS = {
    "ocherise": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
    "kifukurabe": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
    "hansulab": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
    "wurfpfad": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
    "otomasu": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],

    "wattpane": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-05", PHONE), ("ipad-02", PAD)],
    "keypane": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-02", PHONE), ("ipad-04", PAD)],
    "pegcraft": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
    "split": [("iphone-01", PHONE), ("iphone-02", PHONE), ("iphone-03", PHONE), ("ipad-04", PAD)],
    "jasscoach": [("iphone-01", PHONE), ("iphone-02", PHONE), ("iphone-04", PHONE), ("ipad-05", PAD)],
    "amizu": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-05", PHONE), ("ipad-04", PAD)],
    "hoopproof": [("iphone-01", PHONE), ("iphone-02", PHONE), ("iphone-03", PHONE), ("ipad-01", PAD)],
    "paperhex": [("iphone-01", PHONE), ("iphone-03", PHONE), ("iphone-02", PHONE), ("ipad-04", PAD)],
    "kimariji": [("iphone-01", PHONE), ("iphone-02", BAND), ("iphone-04", BAND), ("ipad-06", PAD)],
    "scopachiara": [("iphone-01", PHONE), ("iphone-02", PHONE), ("iphone-03", PHONE), ("ipad-04", PAD)],
    "beloteclaire": [("iphone-01", PHONE), ("iphone-02", PHONE), ("iphone-04", PHONE), ("ipad-03", PAD)],
    "evenhead": [("iphone-01", PHONE), ("iphone-06", PHONE), ("iphone-04", PHONE), ("ipad-02", PAD)],
}

jobs = []
def cut(src, box, dst):
    im = Image.open(src).convert("RGB")
    if box:
        im = im.crop(box)
    if box is None or im.width == 720:
        w = WHOLE["PAD" if dst.name.startswith("ipad") else "PHONE"]
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "WEBP", quality=80, method=6)
    return str(dst.relative_to(OUT)), im.size

def icon(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert("RGB").resize((192, 192), Image.LANCZOS)
    im.save(dst, "WEBP", quality=88, method=6)
    return str(dst.relative_to(OUT)), im.size

selected = set(sys.argv[1:])
for a in apps:
    s = a["slug"]
    if selected and s not in selected:
        continue
    jobs.append((icon, (MATERIALS / f"icons/{s}.png", OUT / s / "icon.webp")))
    jobs.append((cut, (MATERIALS / f"screenshots/{s}/en-US/iphone-01.webp", PHONE[s], OUT / s / "en/iphone-01.webp")))
    for name, boxes in SCREENS.get(s, []):
        for lang in a["siteLangs"]:
            jobs.append((cut, (MATERIALS / f"screenshots/{s}/{STORE_LANG[lang]}/{name}.webp", boxes[s], OUT / s / lang / f"{name}.webp")))

with ThreadPoolExecutor(4) as pool:
    sizes = dict(pool.map(lambda j: j[0](*j[1]), jobs))
manifest = {k: {"w": w, "h": h} for k, (w, h) in sorted(sizes.items())}
if selected:
    previous = json.loads((SITE / "data/media.json").read_text())
    manifest = dict(sorted(({k:v for k,v in previous.items() if k.split("/")[0] not in selected} | manifest).items()))
(SITE / "data/media.json").write_text(json.dumps(manifest, indent=1) + "\n")
print(len(manifest), "files", sum((OUT / k).stat().st_size for k in manifest) // 1024, "KB")
