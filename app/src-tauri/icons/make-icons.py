"""Regenerate the app icon set from brand/logo.webp.

Dev tool, not run in CI (the outputs are committed). Needs Pillow:
    python -m venv .venv && .venv/bin/pip install Pillow==11.3.0
    .venv/bin/python app/src-tauri/icons/make-icons.py

The logo is a black pigeon on white. A black shape on a transparent icon
disappears on a dark taskbar or Dock, so the app icon is the black pigeon on a
white (Paper) tile with a faint Ink hairline: readable on light and dark.

Outputs (next to this file):
    icon.png, 32x32.png, 128x128.png, 128x128@2x.png   Linux / Tauri window
    icon.ico                                            Windows (16..256, full-bleed tile)
    icon.icns                                           macOS (tile on the 824/1024 grid)
    tray.png                                            Windows tray: small tile
    tray-template.png                                   macOS menu bar template (black + alpha)
"""

from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = Path(__file__).resolve().parent
LOGO = HERE.parents[2] / "brand" / "logo.webp"
INK = (11, 11, 11)
PAPER = (255, 255, 255)


def bird_mask() -> Image.Image:
    """Alpha mask of the pigeon (255 = ink), cropped to its bounding box."""
    lum = Image.open(LOGO).convert("L")
    mask = ImageChops.invert(lum)
    # Clean the near-white JPEG-ish noise of the source so the background is fully clear.
    mask = mask.point(lambda v: 0 if v < 24 else (255 if v > 232 else v))
    return mask.crop(mask.getbbox())


def fit(mask: Image.Image, box_w: int, box_h: int) -> Image.Image:
    scale = min(box_w / mask.width, box_h / mask.height)
    return mask.resize((max(1, round(mask.width * scale)), max(1, round(mask.height * scale))), Image.LANCZOS)


def tile(size: int, inset: float, radius: float, bird: float) -> Image.Image:
    """Paper tile with the Ink pigeon. Drawn at 4x and scaled down for clean edges."""
    ss = 4
    s = size * ss
    out = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    pad = round(s * inset)
    r = round((s - 2 * pad) * radius)
    rect = (pad, pad, s - pad - 1, s - pad - 1)
    d = ImageDraw.Draw(out)
    # Hairline: Ink at 14% alpha, then the Paper face inside it.
    hair = max(ss, round(s / 256))
    d.rounded_rectangle(rect, r, fill=INK + (36,))
    inner = (rect[0] + hair, rect[1] + hair, rect[2] - hair, rect[3] - hair)
    d.rounded_rectangle(inner, max(0, r - hair), fill=PAPER + (255,))
    face = s - 2 * pad
    m = fit(bird_mask(), round(face * bird), round(face * bird))
    # Optical centre: the wing reaches higher than the tail, nudge down a little.
    x = (s - m.width) // 2
    y = (s - m.height) // 2 + round(face * 0.02)
    ink = Image.new("RGBA", m.size, INK + (255,))
    out.paste(ink, (x, y), m)
    return out.resize((size, size), Image.LANCZOS)


def template(size: int) -> Image.Image:
    """macOS menu bar template: black + alpha only; macOS tints it for light/dark."""
    m = fit(bird_mask(), size, round(size * 0.82))
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ink = Image.new("RGBA", m.size, (0, 0, 0, 255))
    out.paste(ink, ((size - m.width) // 2, (size - m.height) // 2), m)
    return out


def main() -> None:
    # Windows / Linux: full-bleed tile (small margin), as other Windows apps.
    def win(n: int) -> Image.Image:
        return tile(n, inset=0.03 if n > 24 else 0.0, radius=0.2, bird=0.78 if n > 24 else 0.86)

    # macOS: Apple's grid, 824 x 824 rounded tile centred in 1024.
    def mac(n: int) -> Image.Image:
        return tile(n, inset=100 / 1024, radius=0.2237, bird=0.7)

    win(512).save(HERE / "icon.png")
    win(32).save(HERE / "32x32.png")
    win(128).save(HERE / "128x128.png")
    win(256).save(HERE / "128x128@2x.png")

    ico_sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256]
    frames = [win(n) for n in ico_sizes]
    frames[-1].save(HERE / "icon.ico", format="ICO", sizes=[(n, n) for n in ico_sizes], append_images=frames[:-1])

    mac(1024).save(HERE / "icon.icns", format="ICNS", append_images=[mac(n) for n in (16, 32, 64, 128, 256, 512)])

    win(32).save(HERE / "tray.png")
    template(44).save(HERE / "tray-template.png")
    print("icons written to", HERE)


if __name__ == "__main__":
    main()
