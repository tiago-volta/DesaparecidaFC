#!/usr/bin/env python3
"""Export preview templates as PNG at native Instagram resolution (Playwright)."""

from __future__ import annotations

import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

try:
    from PIL import Image
except ImportError:
    Image = None  # type: ignore[misc, assignment]

ROOT = Path(__file__).resolve().parents[1]
OUTPUT_FEED = ROOT / "output" / "feed"
OUTPUT_STORIES = ROOT / "output" / "stories"
OUTPUT_PLANTEL = OUTPUT_STORIES / "plantel"
BASE_URL = "http://localhost:5173"

TABS = [
    ("MATCHDAY", "matchday.png", OUTPUT_FEED, 1080, 1350),
    ("RESULTADO", "resultado.png", OUTPUT_FEED, 1080, 1350),
    ("DIA DE JOGO", "dia-de-jogo.png", OUTPUT_STORIES, 1080, 1920),
    ("CONVOCADOS", "convocados.png", OUTPUT_STORIES, 1080, 1920),
    ("PLANTEL CAPA", "plantel-capa.png", OUTPUT_STORIES, 1080, 1920),
]

PREPARE_EXPORT = """
({ w, h }) => {
  const frame = document.querySelector('[data-preview-frame]');
  if (!frame) return false;

  frame.style.maxHeight = 'none';
  frame.style.maxWidth = 'none';
  frame.style.width = `${w}px`;
  frame.style.height = `${h}px`;
  frame.style.aspectRatio = 'auto';
  frame.style.boxShadow = 'none';
  frame.style.borderRadius = '0';

  const scaled = frame.querySelector('[data-feed-canvas]');
  if (scaled) {
    scaled.style.transform = 'scale(1)';
    const wrap = scaled.parentElement;
    if (wrap) {
      wrap.style.width = `${w}px`;
      wrap.style.height = `${h}px`;
    }
    const host = wrap?.parentElement;
    if (host) {
      host.style.width = `${w}px`;
      host.style.height = `${h}px`;
    }
  }
  return true;
}
"""


def slugify(text: str) -> str:
    text = text.lower()
    text = (
        text.replace("á", "a")
        .replace("à", "a")
        .replace("â", "a")
        .replace("ã", "a")
        .replace("é", "e")
        .replace("ê", "e")
        .replace("í", "i")
        .replace("ó", "o")
        .replace("ô", "o")
        .replace("õ", "o")
        .replace("ú", "u")
        .replace("ç", "c")
    )
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def prepare_frame(page, width: int, height: int) -> None:
    ok = page.evaluate(PREPARE_EXPORT, {"w": width, "h": height})
    if not ok:
        raise RuntimeError("Preview frame not found — is the dev server running?")
    page.wait_for_timeout(400)


def save_frame_shot(page, target: Path, width: int, height: int) -> Path:
    tmp = target.with_suffix(".tmp.png")
    page.locator("[data-preview-frame]").screenshot(path=str(tmp))
    if Image is not None:
        with Image.open(tmp) as im:
            if im.size != (width, height):
                im = im.resize((width, height), Image.Resampling.LANCZOS)
            im.save(target, "PNG")
        tmp.unlink(missing_ok=True)
    else:
        tmp.rename(target)
    return target


def export_tab(page, label: str, filename: str, out_dir: Path, width: int, height: int) -> Path:
    page.get_by_role("button", name=label, exact=True).click()
    page.wait_for_timeout(600)
    prepare_frame(page, width, height)
    return save_frame_shot(page, out_dir / filename, width, height)


def export_plantel_jogadores(page) -> list[Path]:
    page.get_by_role("button", name="JOGADOR", exact=True).click()
    page.wait_for_timeout(600)

    select = page.locator("select").first
    options = select.locator("option")
    count = options.count()
    exported: list[Path] = []

    for i in range(count):
        select.select_option(index=i)
        page.wait_for_timeout(500)
        label = options.nth(i).inner_text().strip()
        numero = label.split("—")[0].strip()
        nome = label.split("—", 1)[1].strip() if "—" in label else label
        filename = f"jogador-{numero}-{slugify(nome)}.png"
        prepare_frame(page, 1080, 1920)
        target = save_frame_shot(page, OUTPUT_PLANTEL / filename, 1080, 1920)
        exported.append(target)

    return exported


def main() -> int:
    for folder in (OUTPUT_FEED, OUTPUT_STORIES, OUTPUT_PLANTEL):
        folder.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1400, "height": 900})
        page.goto(BASE_URL, wait_until="networkidle")
        page.wait_for_timeout(1200)

        exported: list[Path] = []
        for label, filename, out_dir, width, height in TABS:
            path = export_tab(page, label, filename, out_dir, width, height)
            exported.append(path)
            print(f"  {path.relative_to(ROOT)}")

        for path in export_plantel_jogadores(page):
            exported.append(path)
            print(f"  {path.relative_to(ROOT)}")

        browser.close()

    print(f"\n{len(exported)} imagens em output/")
    return 0


if __name__ == "__main__":
    sys.exit(main())
