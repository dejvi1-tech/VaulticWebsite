#!/usr/bin/env python3
"""
Regenerates every optimised image in `assets/` from the app's own sources.

Every screenshot is a real capture of the shipping app, taken from
`.shots/product-sources/`. The stylised App Store panels under
`marketing/app-store/` are deliberately NOT used: they have not been uploaded
to the listing, so the site must not present them as what the app looks like.

Run from the website directory:

    python3 tools/build-assets.py

Requires Pillow and `cwebp` (brew install webp).
"""
import json
import os
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

WEB = Path(__file__).resolve().parent.parent
APP = WEB.parent
ASSETS = WEB / "assets"

RAW = APP / ".shots/product-sources"
ICON = APP / "SecretVault/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png"

BG = (5, 8, 16)


def webp(img: Image.Image, out: Path, quality: int = 80) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".tmp.png")
    img.save(tmp)
    subprocess.run(
        ["cwebp", "-quiet", "-q", str(quality), "-m", "6", str(tmp), "-o", str(out)],
        check=True,
    )
    tmp.unlink()


def resized(src: Path, width: int) -> Image.Image:
    im = Image.open(src).convert("RGB")
    height = round(im.height * width / im.width)
    return im.resize((width, height), Image.LANCZOS)


def font(size: int, weight: str = "Bold") -> ImageFont.FreeTypeFont:
    path = "/System/Library/Fonts/HelveticaNeue.ttc"
    index = {"Bold": 1, "Regular": 0, "Medium": 10, "Light": 7}.get(weight, 1)
    try:
        return ImageFont.truetype(path, size, index=index)
    except OSError:
        return ImageFont.load_default()


def rounded_icon(size: int) -> Image.Image:
    """The App Store icon, squircle-masked so it sits on a dark page."""
    icon = Image.open(ICON).convert("RGB").resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, size * 4 - 1, size * 4 - 1), radius=int(size * 4 * 0.2237), fill=255
    )
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(icon, (0, 0), mask.resize((size, size), Image.LANCZOS))
    return out


# ── Real device captures → in-page mockups -------------------------------------
# Only the captures the pages actually place. The App Store panels in
# `assets/shots/` already cover the vault grid, documents and organisation.
DEVICES = {
    "IMG_2890.PNG": "lock",
    "IMG_2894.PNG": "browser",
}


def build_devices() -> None:
    for filename, name in DEVICES.items():
        src = RAW / filename
        if not src.exists():
            print("  ! missing %s" % src, file=sys.stderr)
            continue
        webp(resized(src, 640), ASSETS / "device" / f"{name}.webp", 82)
        print("  device/%s.webp" % name)


# ── Icons ----------------------------------------------------------------------
def build_icons() -> None:
    for size in (512, 192, 180):
        img = Image.open(ICON).convert("RGB").resize((size, size), Image.LANCZOS)
        img.save(ASSETS / f"icon-{size}.png", optimize=True)
        print("  icon-%d.png" % size)
    rounded_icon(32).save(ASSETS / "favicon-32.png", optimize=True)
    rounded_icon(96).save(ASSETS / "logo.png", optimize=True)
    print("  favicon-32.png, logo.png")


# ── Open Graph card ------------------------------------------------------------
def build_og() -> None:
    """1200x630 social card: icon + wordmark on the left, real lock screen right."""
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(card, "RGBA")

    # Two soft radial glows, painted as stacked translucent ellipses.
    for cx, cy, r, colour in (
        (180, 90, 620, (37, 99, 235)),
        (980, 620, 520, (56, 168, 255)),
    ):
        for step in range(56, 0, -1):
            k = step / 56
            rad = int(r * k)
            alpha = int(17 * (1 - k) ** 1.5)
            if alpha <= 0:
                continue
            draw.ellipse((cx - rad, cy - rad, cx + rad, cy + rad), fill=colour + (alpha,))

    # Real lock-screen capture in a simple device frame, bleeding off the right.
    shot_src = RAW / "IMG_2890.PNG"
    if shot_src.exists():
        shot = resized(shot_src, 300)
        frame = Image.new("RGBA", (shot.width + 16, shot.height + 16), (0, 0, 0, 0))
        fd = ImageDraw.Draw(frame)
        fd.rounded_rectangle((0, 0, frame.width - 1, frame.height - 1), radius=52,
                             fill=(22, 28, 40, 255), outline=(86, 116, 160, 255), width=2)
        mask = Image.new("L", (shot.width, shot.height), 0)
        ImageDraw.Draw(mask).rounded_rectangle(
            (0, 0, shot.width - 1, shot.height - 1), radius=44, fill=255)
        frame.paste(shot, (8, 8), mask)
        card.paste(frame, (800, 96), frame)

    icon = rounded_icon(132)
    card.paste(icon, (88, 122), icon)

    draw.text((88, 300), "Vaultic", font=font(94, "Bold"), fill=(242, 247, 255))
    draw.text((88, 416), "Private photo & file vault for iPhone & iPad",
              font=font(31, "Medium"), fill=(158, 184, 220))
    draw.line((90, 486, 150, 486), fill=(56, 168, 255, 230), width=4)
    draw.text((88, 512), "Encrypted on your device  ·  Face ID  ·  No account",
              font=font(25, "Regular"), fill=(110, 140, 182))

    card.save(ASSETS / "og.png", optimize=True)
    print("  og.png")


if __name__ == "__main__":
    ASSETS.mkdir(exist_ok=True)
    print("assets:")
    build_icons()
    build_devices()
    build_og()
    print("done")
