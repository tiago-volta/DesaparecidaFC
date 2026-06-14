---
version: dfc-1
name: Desaparecida FC — Social Media Design System
source: AGENTS.md + kit 25/26 (Pantone 349C) + templates Canva aprovados
description: |
  Identidade visual para posts Instagram do Desaparecida FC.
  Dois contextos: export (PNG estático) e tooling (preview app local).

colors:
  canvas: "#f4f3ee"
  verde-marca: "#0a4d28"
  verde-kit: "#046A38"
  branco: "#ffffff"
  preto: "#111111"
  text-muted: "rgba(17,17,17,0.45)"
  border-subtle: "rgba(4,106,56,0.15)"
  row-alt: "rgba(4,106,56,0.04)"
  row-highlight: "rgba(4,106,56,0.12)"
  form-loss: "#C41E3A"
  tooling-bg: "#0a0f0d"
  tooling-surface: "#0f1a14"

typography:
  display:
    fontFamily: "'Anton', sans-serif"
    usage: "Títulos curtos de impacto — Classificação, números convocados"
  body-condensed:
    fontFamily: "'Barlow Condensed', sans-serif"
    usage: "Meta, tabela, nomes, labels, stats"
  ui:
    fontFamily: "'Inter', sans-serif"
    usage: "Apenas chrome da preview app — nunca em PNG exportado"

spacing:
  feed-pad-x: 58px
  story-pad: "clamp(18px, 4.5%, 32px)"

formats:
  feed: "1080x1350"
  story: "1080x1920"

rounded:
  form-badge: pill
  logo-fallback: pill
---

# Desaparecida FC — Design System

## Visual Theme & Atmosphere

Clube amador de minifutebol, Porto. Kit branco/verde 25/26. Posts limpos, legíveis no telemóvel, energia de equipa local — não estética SaaS.

**Export (Instagram):** fundo `{colors.canvas}` off-white, verde kit para faixas e badges, preto para texto. Matchday Canva usa riscas verde/preto/branco e faixa «NEXT MATCH».

**Tooling (preview app):** fundo escuro `{colors.tooling-bg}` — só para editar, nunca exportar.

## Color Palette & Roles

| Token | Hex | Uso |
|-------|-----|-----|
| `canvas` | `#f4f3ee` | Fundo de stories e feed gerados na preview app |
| `verde-marca` | `#0a4d28` | Texto destaque, bordas story, tabs grupo «jogo» |
| `verde-kit` | `#046A38` | Faixas, badges V, barra qualificação, CTAs preview |
| `branco` | `#ffffff` | Texto sobre verde, equipamento |
| `preto` | `#111111` | Texto principal |
| `form-loss` | `#C41E3A` | Badge forma «D» |

Fonte canónica de cores: `config/brand.json`. Runtime React: `preview/src/app/kit-tokens.ts` (`KIT`).

Mapeamento `KIT`:

- `KIT.offWhite` → `{colors.canvas}`
- `KIT.verdeEscuro` → `{colors.verde-marca}`
- `KIT.verde` → `{colors.verde-kit}`

## Typography Rules

| Nível | Fonte | Onde |
|-------|-------|------|
| Display | Anton | «Classificação», números na lista convocados, títulos matchday preview |
| Condensed | Barlow Condensed 700–800 | Jornada, hora, local, nomes equipas/jogadores, headers tabela |
| UI | Inter | Sidebar e controlos da preview app |

Regras:

- Anton só em headlines curtas (1–2 palavras ou número + nome).
- Barlow Condensed em uppercase para nomes e meta com `letter-spacing: 0.04em–0.14em`.
- Stats da tabela: mínimo 22px feed, `clamp` em stories.

## Component Stylings

### Feed Canva (aprovados — não alterar)

| Post | Template | Formato |
|------|----------|---------|
| Matchday | `templates/feed/approved/matchday.png` | 1080×1350 |
| Resultado | `templates/feed/approved/resultado.png` | 1080×1350 |

### Story — convocados / dia de jogo / classificação

- Fundo `{colors.canvas}`, bordas laterais verdes **só** em classificação story (não em convocados).
- Header: jornada (esq.) · escudo DFC (centro) · logo APMF (dir.).
- Faixa verde com título Anton branco para classificação.

### Classificação (feed + story)

Ver `design/classificacao-feed.md` para detalhe. Colunas: `# · Equipa · Pts · V · E · D · DG · Forma`.

Tokens de implementação: `classificacao-typography.ts`, `classificacao-types.ts`.

### Plantel 25/26

Kit branco/verde. Capa + uma story por jogador. Fotos: `assets/plantel-anuncio/photos/{numero}-{slug}.jpg`.

## Layout Principles

- **Feed:** canvas fixo 1080×1350 via `FeedCanvas`, escala no preview.
- **Story:** altura 100%, medidas `clamp()` para export WYSIWYG.
- Logos adversários: `assets/logos/<slug>.png`, resolução em `team-logos.ts`.
- Ordem classificação: posições do JSON (`normalizeClassificacao`), não reordenar por stats.

## Depth & Elevation

Posts exportados são flat — sem sombras. Preview app pode usar `box-shadow` no frame; removido no export (`export-frame.ts`).

## Do's and Don'ts

### Do

- Usar hex exactos de `config/brand.json` / `KIT`.
- Destacar linha DFC na classificação (`destaque: true`).
- Placeholder de logo: círculo + iniciais da equipa.
- Export PNG via «Descarregar PNG» ou `scripts/export-preview.py`.
- Manter templates Canva matchday/resultado intactos.

### Don't

- Instalar paleta de marcas externas (Linear, Stripe…) nos posts do clube.
- Usar bordas laterais verdes do matchday em templates que não são matchday/classificação story.
- Inventar jogadores ou equipas — dados em `data/`.
- Emojis como substituto de badges V/E/D.
- Misturar fundo escuro da preview app nos PNG exportados.

## Responsive Behavior

Stories usam `clamp(min, %, max)` para tipografia e grid. Feed usa px fixos no canvas 1080×1350. Export captura o frame visível a resolução Instagram (`export-frame.ts`).

## Agent Prompt Guide

1. Ler `DESIGN.md` (visual) + `AGENTS.md` (workflow, paths).
2. Cores: `config/brand.json` → `kit-tokens.ts` — nunca inventar «verde parecido».
3. Novo post story/feed: seguir tipografia Anton + Barlow; fundo `{colors.canvas}`.
4. Classificação: actualizar JSON, depois componente; spec em `design/classificacao-feed.md`.
5. Feed matchday/resultado: Canva only — não recriar em React salvo pedido explícito.
