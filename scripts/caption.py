#!/usr/bin/env python3
"""Gera captions a partir de templates/captions.json."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
CAPTIONS_PATH = ROOT / "templates" / "captions.json"


def load_captions() -> dict[str, str]:
    return json.loads(CAPTIONS_PATH.read_text(encoding="utf-8"))


def render(template_key: str, **fields: str) -> str:
    templates = load_captions()
    if template_key not in templates:
        raise KeyError(f"Template desconhecido: {template_key}")
    return templates[template_key].format(**fields)


def main() -> None:
    parser = argparse.ArgumentParser(description="Gera caption para posts do Desaparecida FC")
    parser.add_argument("tipo", choices=[
        "matchday", "matchday_taca", "resultado_vitoria", "resultado_derrota",
        "resultado_taca_eliminados",
        "story_convocados", "story_dia_jogo", "story_plantel_jogador",
        "story_recrutamento_guarda_redes",
        "story_golos_jornada",
        "story_amigavel",
        "grupo_liga_inverno",
    ])
    parser.add_argument("--data", type=Path, help="Ficheiro JSON com os campos do post")
    args = parser.parse_args()

    fields: dict[str, str] = {}
    if args.data:
        fields = json.loads(args.data.read_text(encoding="utf-8"))
        fields = {k: str(v) for k, v in fields.items() if k != "tipo"}

    print(render(args.tipo, **fields))


if __name__ == "__main__":
    main()
