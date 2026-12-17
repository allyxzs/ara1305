#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real museum-showcase UI: dark brown-black background, old-gold
accent, arched vitrine mark, plaque cards on a shelf under spotlights,
reserve/withheld row and alert pills.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (18, 13, 5)
PANEL = (42, 32, 14)
LINE = (92, 71, 24)
GOLD = (212, 167, 44)
GOLD2 = (245, 214, 123)
OLD = (156, 124, 46)
SHELF = (107, 83, 32)
TEXT = (247, 234, 208)
MUTED = (184, 166, 120)
RED = (248, 113, 113)
ORANGE = (251, 146, 60)
YELLOW = (250, 204, 21)

# (id, title, score, theme · period) — same values as the demo selection.
PLAQUES = [
    ("P1", "Portrait of the Founder", 90.25, "painting · 19th c. (1861)"),
    ("M1", "Harbor Customs Ledger", 86.2, "manuscripts · 18th c. (1784)"),
    ("C1", "Blue-Glazed Water Jar", 77.3, "ceramics · 19th c. (1890)"),
    ("D1", "Hand-Drawn Town Map", 72.5, "manuscripts · 19th c. (1830)"),
    ("F1", "Glass Negative: Market Sq.", 70.4, "photography · 20th c. (1912)"),
    ("T1", "Festival Banner, Embroidered", 64.8, "textiles · 20th c. (1925)"),
]
ALERTS = [
    ("CRITICAL", "S1 · Conservation", RED),
    ("CRITICAL", "D1 · Handling", RED),
    ("HIGH", "T1 · Conservation", ORANGE),
    ("HIGH", "U1 · Provenance", ORANGE),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, sweep=0.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient gold glows
    d.ellipse([w // 2 - 520, -300, w // 2 + 520, 260], fill=(212, 167, 44, 42))
    d.ellipse([-280, 380, 300, 820], fill=(92, 71, 24, 60))
    # arched vitrine mark
    d.arc([48, 34, 124, 128], start=180, end=360, fill=GOLD, width=6)
    d.line([48, 81, 48, 128], fill=GOLD, width=6)
    d.line([124, 81, 124, 128], fill=GOLD, width=6)
    d.ellipse([74, 58, 98, 82], fill=GOLD2)
    d.line([86, 82, 64, 116], fill=(245, 214, 123, 130), width=4)
    d.line([86, 82, 108, 116], fill=(245, 214, 123, 130), width=4)
    rounded(d, [64, 104, 108, 124], 5, fill=(212, 167, 44, 70), outline=GOLD, width=3)
    d.rectangle([40, 126, 132, 134], fill=SHELF)
    d.text((150, 42), "ARA 1305 · Cultural Heritage Curator", font=font(38, True), fill=TEXT)
    d.text((152, 92), "Museum showcase: curation scores, balanced exhibition, conservation alerts",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=GOLD)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(42, 30, 5))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # summary stats (real demo values)
    stats = [("90/100", "Balance index"), ("76.91/100", "Mean selected score"),
             ("6 / 6", "Pieces on display"), ("12", "Active alerts")]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 152, x + sw, 240], 18, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 166), v, font=font(34, True), fill=GOLD)
        d.text((x + 20, 210), k, font=font(16), fill=MUTED)
    # plaque shelves 3x2
    cw = (w - 96 - 2 * 18) // 3
    for i, (pid, title, score, meta) in enumerate(PLAQUES):
        x = 48 + (i % 3) * (cw + 18)
        y = 268 + (i // 3) * 196
        rounded(d, [x, y, x + cw, y + 168], 16, fill=(50, 38, 16), outline=LINE, width=2)
        # spotlight cone from the top of the plaque
        cx = x + cw // 2
        d.polygon([(cx, y + 12), (cx - 86, y + 96), (cx + 86, y + 96)],
                  fill=(245, 214, 123, 34))
        r = 6 + (pulse * 2 if i == int(sweep * 6) % 6 else 0)
        d.ellipse([cx - r, y + 10 - r, cx + r, y + 10 + r], fill=GOLD2)
        d.text((x + 18, y + 26), pid, font=font(15, True), fill=GOLD)
        d.text((x + 18, y + 48), title, font=font(19, True), fill=TEXT)
        d.text((x + 18, y + 78), f"{score:g}", font=font(40, True), fill=TEXT)
        d.text((x + 18 + int(d.textlength(f"{score:g}", font=font(40, True))) + 8, y + 102),
               "Curation score", font=font(15), fill=MUTED)
        rounded(d, [x + 18, y + 126, x + cw - 18, y + 136], 5, fill=(36, 26, 8))
        rounded(d, [x + 18, y + 126, x + 18 + (cw - 36) * score / 100, y + 136], 5, fill=GOLD)
        d.text((x + 18, y + 143), meta, font=font(14), fill=MUTED)
        # shelf plank under the plaque
        d.rectangle([x - 4, y + 168, x + cw + 4, y + 176], fill=SHELF)
    # spotlight sweep across the shelves (demo.gif motion)
    if sweep > 0:
        sx = 48 + sweep * (w - 96)
        d.polygon([(sx, 248), (sx - 60, 660), (sx + 60, 660)], fill=(245, 214, 123, 26))
        d.line([sx, 248, sx, 660], fill=(245, 214, 123, 90), width=3)
    # reserve / withheld line
    d.text((48, 668), "Reserve: C2 · U1 · W1      Withheld: S1 Silver Processional Cross (critical condition)",
           font=font(16, True), fill=MUTED)
    # alerts row
    y = 698
    x = 48
    for sev, label, color in ALERTS:
        label_full = f"{sev}  {label}"
        tw = int(d.textlength(label_full, font=font(15, True))) + 36
        rounded(d, [x, y, x + tw, y + 42], 13, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 36], fill=color)
        d.text((x + 18, y + 11), label_full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, 756), "Local only · 127.0.0.1:13050 · fictional demo collection · does not authenticate or appraise heritage",
           font=font(15), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: spotlight sweeps the shelves
        frames.append(draw_frame(sweep=i / 23, pulse=i % 3).resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
