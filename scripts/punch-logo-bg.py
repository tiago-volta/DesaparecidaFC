"""Remove solid backdrops from team logos (edge flood-fill). Overwrites PNG in assets/logos/."""
from __future__ import annotations

from collections import deque
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LOGOS = ROOT / "assets" / "logos"
SKIP = {"liga-apmf.png"}


def flood_transparent(im: Image.Image, is_bg) -> Image.Image:
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    seen = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def push(x: int, y: int) -> None:
        if x < 0 or y < 0 or x >= w or y >= h:
            return
        i = y * w + x
        if seen[i]:
            return
        r, g, b, a = px[x, y]
        if a == 0 or is_bg(r, g, b):
            seen[i] = 1
            q.append((x, y))

    for x in range(w):
        push(x, 0)
        push(x, h - 1)
    for y in range(h):
        push(0, y)
        push(w - 1, y)

    while q:
        x, y = q.popleft()
        r, g, b, _ = px[x, y]
        px[x, y] = (r, g, b, 0)
        push(x + 1, y)
        push(x - 1, y)
        push(x, y + 1)
        push(x, y - 1)

    return im


def trim(im: Image.Image, pad: int = 8) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(im.width, x1 + pad)
    y1 = min(im.height, y1 + pad)
    return im.crop((x0, y0, x1, y1))


def process(path: Path, is_bg) -> None:
    im = Image.open(path)
    out = trim(flood_transparent(im, is_bg))
    out.save(path, optimize=True)
    print(f"OK {path.name} -> {out.size}")


def fino_crest_only(path: Path, pad: int = 8) -> None:
    """Drop corner splashes; keep the shield connected to the image centre."""
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    px = im.load()
    cx, cy = w // 2, h // 2
    seen = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()
    if px[cx, cy][3] == 0:
        return
    seen[cy * w + cx] = 1
    q.append((cx, cy))
    keep: set[tuple[int, int]] = set()
    while q:
        x, y = q.popleft()
        keep.add((x, y))
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and px[nx, ny][3] > 0:
                j = ny * w + nx
                if not seen[j]:
                    seen[j] = 1
                    q.append((nx, ny))
    for y in range(h):
        for x in range(w):
            if px[x, y][3] and (x, y) not in keep:
                r, g, b, _ = px[x, y]
                px[x, y] = (r, g, b, 0)
    out = trim(im, pad=pad)
    out.save(path, optimize=True)
    print(f"OK {path.name} (crest only) -> {out.size}")


def is_white_bg(r: int, g: int, b: int) -> bool:
    return min(r, g, b) >= 245


def is_cream_bg(r: int, g: int, b: int) -> bool:
    return min(r, g, b) >= 215 and (r + g + b) / 3 >= 230


def corners_opaque_light(path: Path) -> bool:
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    px = im.load()
    corners = [px[2, 2], px[w - 3, 2], px[2, h - 3], px[w - 3, h - 3]]
    if not any(c[3] > 200 for c in corners):
        return False
    return all(min(c[0], c[1], c[2]) >= 215 for c in corners if c[3] > 200)


def punch_white_backdrops() -> None:
    for path in sorted(LOGOS.glob("*.png")):
        if path.name in SKIP or path.name.startswith("_"):
            continue
        if not corners_opaque_light(path):
            continue
        is_bg = is_cream_bg if path.name == "fc-duas-ilhas.png" else is_white_bg
        process(path, is_bg)


def punch_dark_backdrops() -> None:
    process(
        LOGOS / "v-legacy.png",
        lambda r, g, b: max(r, g, b) < 28,
    )
    process(
        LOGOS / "maestros-ffc.png",
        lambda r, g, b: r < 55 and g < 55 and b < 75 and (b >= r - 5),
    )
    process(
        LOGOS / "fino-fc.png",
        lambda r, g, b: max(r, g, b) < 35,
    )
    fino_crest_only(LOGOS / "fino-fc.png")
    for name, is_bg in (
        ("gdcs-santo-eugenio.png", lambda r, g, b: max(r, g, b) < 28),
        ("mar-e-pinhal-fc.png", lambda r, g, b: max(r, g, b) < 28),
    ):
        p = LOGOS / name
        if p.exists():
            process(p, is_bg)


def main() -> None:
    punch_dark_backdrops()
    punch_white_backdrops()


if __name__ == "__main__":
    main()
