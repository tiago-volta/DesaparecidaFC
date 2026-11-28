#!/usr/bin/env python3
"""Export preview templates as PNG at native Instagram resolution (Playwright).

As stories usam medidas responsivas (clamp/%), pensadas para um quadro pequeno.
Por isso renderizamos cada template no tamanho lógico do preview e capturamos
com device_scale_factor=2, obtendo PNGs nítidos na resolução final do Instagram
(feed 1080×1350, stories 1080×1920) idênticos ao que se vê no preview.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUTPUT_FEED = ROOT / "output" / "feed"
OUTPUT_STORIES = ROOT / "output" / "stories"
OUTPUT_PLANTEL = OUTPUT_STORIES / "plantel"
BASE_URL = "http://localhost:5173"

# Densidade de pixels: renderiza a metade do tamanho e captura a 2× → 1080 px.
DSF = 2

TABS = [
    ("MATCHDAY", "matchday.png", OUTPUT_FEED, 1080, 1350),
    ("TAÇA", "matchday-taca-classic.png", OUTPUT_FEED, 1080, 1350),
    ("ELIM. TAÇA", "eliminados-taca.png", OUTPUT_FEED, 1080, 1350),
    ("RESULTADO", "resultado.png", OUTPUT_FEED, 1080, 1350),
    ("GRUPO INVERNO", "grupo-inverno.png", OUTPUT_FEED, 1080, 1350),
    ("DIA DE JOGO", "dia-de-jogo.png", OUTPUT_STORIES, 1080, 1920),
    ("CONVOCADOS", "convocados.png", OUTPUT_STORIES, 1080, 1920),
    ("RECRUTAMENTO", "recrutamento-guarda-redes.png", OUTPUT_STORIES, 1080, 1920),
    ("AMIGÁVEL", "amigavel.png", OUTPUT_STORIES, 1080, 1920),
    ("GOLOS", "golos-jornada.png", OUTPUT_STORIES, 1080, 1920),
    ("PLANTEL CAPA", "plantel-capa.png", OUTPUT_STORIES, 1080, 1920),
]

# Coloca o frame em tamanho lógico fixo (px finais / DSF), solto do layout do
# preview. O FeedCanvas reage via ResizeObserver e reescala sozinho; as stories
# preenchem o frame por terem height:100%.
PREPARE_EXPORT = """
({ w, h }) => {
  const frame = document.querySelector('[data-preview-frame]');
  if (!frame) return null;
  frame.style.position = 'fixed';
  frame.style.top = '0';
  frame.style.left = '0';
  frame.style.zIndex = '99999';
  frame.style.margin = '0';
  frame.style.maxHeight = 'none';
  frame.style.maxWidth = 'none';
  frame.style.width = `${w}px`;
  frame.style.height = `${h}px`;
  frame.style.aspectRatio = 'auto';
  frame.style.boxShadow = 'none';
  frame.style.borderRadius = '0';
  frame.style.overflow = 'hidden';
  return { w: frame.offsetWidth, h: frame.offsetHeight };
}
"""

RESET_EXPORT = """
() => {
  const frame = document.querySelector('[data-preview-frame]');
  if (!frame) return;
  for (const prop of ['position','top','left','zIndex','margin','width','height',
                      'maxHeight','maxWidth','aspectRatio','boxShadow',
                      'borderRadius','overflow']) {
    frame.style[prop] = '';
  }
}
"""


def slugify(text: str) -> str:
    text = text.lower()
    for a, b in [
        ("á", "a"), ("à", "a"), ("â", "a"), ("ã", "a"),
        ("é", "e"), ("ê", "e"), ("í", "i"),
        ("ó", "o"), ("ô", "o"), ("õ", "o"),
        ("ú", "u"), ("ç", "c"),
    ]:
        text = text.replace(a, b)
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def reset_frame(page: Page) -> None:
    page.evaluate(RESET_EXPORT)


def prepare_frame(page: Page, px_w: int, px_h: int) -> None:
    logical_w = px_w // DSF
    logical_h = px_h // DSF
    sizes = page.evaluate(PREPARE_EXPORT, {"w": logical_w, "h": logical_h})
    if not sizes:
        raise RuntimeError("Preview frame not found — is the dev server running?")
    if sizes["w"] != logical_w or sizes["h"] != logical_h:
        raise RuntimeError(
            f"Export frame is {sizes['w']}×{sizes['h']}, expected {logical_w}×{logical_h}"
        )
    # Espera o ResizeObserver do FeedCanvas reescalar e o layout assentar.
    page.wait_for_timeout(500)


def save_frame_shot(page: Page, target: Path, px_w: int, px_h: int) -> Path:
    page.locator("[data-preview-frame]").screenshot(path=str(target))

    try:
        from PIL import Image
    except ImportError:
        return target

    with Image.open(target) as im:
        if im.size != (px_w, px_h):
            raise RuntimeError(
                f"Screenshot is {im.size[0]}×{im.size[1]}, expected {px_w}×{px_h}"
            )
    return target


def export_tab(page: Page, label: str, filename: str, out_dir: Path, px_w: int, px_h: int) -> Path:
    reset_frame(page)
    page.get_by_role("button", name=label, exact=True).click()
    page.wait_for_timeout(600)
    prepare_frame(page, px_w, px_h)
    target = save_frame_shot(page, out_dir / filename, px_w, px_h)
    reset_frame(page)
    return target


def export_plantel_jogadores(page: Page) -> list[Path]:
    reset_frame(page)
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

    reset_frame(page)
    return exported


def export_taca_variants(page: Page) -> list[Path]:
    reset_frame(page)
    page.get_by_role("button", name="TAÇA", exact=True).click()
    page.wait_for_timeout(600)

    exported: list[Path] = []

    page.get_by_role("button", name="A · Matchday (cor de fundo)", exact=True).click()
    page.wait_for_timeout(300)
    for tone_label, tone_slug in [
        ("Claro (off-white)", "light"),
        ("Verde escuro", "verde"),
        ("Preto", "preto"),
    ]:
        page.get_by_role("button", name=tone_label, exact=True).click()
        page.wait_for_timeout(300)
        prepare_frame(page, 1080, 1350)
        target = save_frame_shot(page, OUTPUT_FEED / f"matchday-taca-{tone_slug}.png", 1080, 1350)
        exported.append(target)

    for label, filename in [
        ("B · Foto escura", "matchday-taca-photo.png"),
        ("C · Bloco verde", "matchday-taca-block.png"),
    ]:
        page.get_by_role("button", name=label, exact=True).click()
        page.wait_for_timeout(400)
        prepare_frame(page, 1080, 1350)
        target = save_frame_shot(page, OUTPUT_FEED / filename, 1080, 1350)
        exported.append(target)

    reset_frame(page)
    return exported


def resolve_tabs(filter_arg: str | None) -> list[tuple[str, str, Path, int, int]]:
    if not filter_arg:
        return list(TABS)

    key = filter_arg.strip().lower().replace("_", "-").replace(" ", "-")
    aliases = {
        "matchday": "MATCHDAY",
        "taca": "TAÇA",
        "taça": "TAÇA",
        "matchday-taca": "TAÇA",
        "eliminados-taca": "ELIM. TAÇA",
        "elim-taca": "ELIM. TAÇA",
        "resultado": "RESULTADO",
        "grupo-inverno": "GRUPO INVERNO",
        "inverno": "GRUPO INVERNO",
        "dia-de-jogo": "DIA DE JOGO",
        "dia": "DIA DE JOGO",
        "convocados": "CONVOCADOS",
        "recrutamento": "RECRUTAMENTO",
        "guarda-redes": "RECRUTAMENTO",
        "amigavel": "AMIGÁVEL",
        "amigável": "AMIGÁVEL",
        "golos": "GOLOS",
        "golos-jornada": "GOLOS",
        "plantel-capa": "PLANTEL CAPA",
        "capa": "PLANTEL CAPA",
    }
    label = aliases.get(key, filter_arg.upper())
    matches = [t for t in TABS if t[0] == label or t[1].startswith(key)]
    if not matches:
        available = ", ".join(sorted(set(aliases)))
        raise SystemExit(f"Template desconhecido: {filter_arg}. Exemplos: {available}")
    return matches


def main() -> int:
    parser = argparse.ArgumentParser(description="Export preview templates as PNG.")
    parser.add_argument(
        "template",
        nargs="?",
        help="Só exporta um template (ex.: convocados, matchday, resultado)",
    )
    args = parser.parse_args()
    tabs = resolve_tabs(args.template)

    for folder in (OUTPUT_FEED, OUTPUT_STORIES, OUTPUT_PLANTEL):
        folder.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1100, "height": 1100},
            device_scale_factor=DSF,
        )
        page = context.new_page()
        page.goto(BASE_URL, wait_until="networkidle")
        page.wait_for_timeout(1200)

        exported: list[Path] = []
        for label, filename, out_dir, px_w, px_h in tabs:
            if label == "TAÇA":
                for path in export_taca_variants(page):
                    exported.append(path)
                    print(f"  {path.relative_to(ROOT)}")
                continue
            path = export_tab(page, label, filename, out_dir, px_w, px_h)
            exported.append(path)
            print(f"  {path.relative_to(ROOT)}")

        if not args.template:
            for path in export_plantel_jogadores(page):
                exported.append(path)
                print(f"  {path.relative_to(ROOT)}")

        browser.close()

    print(f"\n{len(exported)} imagem(ns) em output/")
    return 0


if __name__ == "__main__":
    sys.exit(main())
