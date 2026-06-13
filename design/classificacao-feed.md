---
version: anydesign-1
name: Desaparecida FC — Classificação Feed
source: referência Liga Verão Grupo B + identidade DFC (AGENTS.md)
captured_at: 2026-06-13
description: |
  Tabela de classificação clara para feed Instagram 1080×1350, pós-jornada.
  Fundo branco, texto escuro, verde DFC para qualificação e destaque DFC.

colors:
  canvas: "#FFFFFF"
  surface-row: "rgba(0,0,0,0.02)"
  surface-row-highlight: "rgba(4,106,56,0.14)"
  qualify-bar: "#046A38"
  qualify-bar-alt: "#4ADE80"
  text-primary: "#0a0f0d"
  text-muted: "rgba(0,0,0,0.5)"
  text-header: "rgba(0,0,0,0.45)"
  border-row: "rgba(0,0,0,0.1)"
  rank-gold: "#FFD700"
  rank-silver: "#C0C0C0"
  rank-bronze: "#CD7F32"
  form-win: "#046A38"
  form-draw: "rgba(255,255,255,0.25)"
  form-loss: "#DC2626"
  delta-up: "#22C55E"
  delta-down: "#EF4444"
  watermark: "rgba(4,106,56,0.05)"

typography:
  title-grupo:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 52px
    fontWeight: 800
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 22px
    fontWeight: 700
    letterSpacing: "0.12em"
  col-header:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 11px
    fontWeight: 700
    letterSpacing: "0.14em"
  team-name:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 15px
    fontWeight: 700
  stat:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 14px
    fontWeight: 700
  stat-pts:
    fontFamily: "'Barlow Condensed', sans-serif"
    fontSize: 16px
    fontWeight: 800

spacing:
  pad-x: 36px
  row-height: 52px
  header-top: 48px

components:
  qualify-legend-pill:
    backgroundColor: "{colors.qualify-bar}"
    size: 10px
  form-badge:
    size: 18px
    rounded: pill
  team-logo:
    size: 28px
    rounded: pill

format: "1080x1350"
---

# Classificação — Feed Instagram

## Visual Theme

Dashboard desportivo claro. Fundo branco, texto escuro, verde `#046A38` para zonas de qualificação e destaque da linha DFC. Linhas expandem para preencher o canvas.

Marca de água tipográfica «LIGA VERÃO» ou «MINIFOOTBALL» a 4% opacidade no fundo — eco da referência, sem competir com a tabela.

## Layout (1080×1350)

1. **Topo** — logo AP MF, «JORNADA X · 25/26», título «CLASSIFICAÇÃO»
2. **Grupo** — «Grupo B» grande + legenda de qualificação (quadrados verdes)
3. **Tabela** — colunas: `#`, Equipa, PTS, PJ, V, E, D, DG, Form, Δ
4. **Rodapé** — «DFC» centrado, verde muted

## Colunas

| Col | Conteúdo |
|-----|----------|
| Barra | 4px verde se `qualifica` |
| # | Medalhas ouro/prata/bronce top 3 |
| Equipa | Logo 28px + nome truncado |
| PTS | Bold, destaque |
| PJ V E D DG | Stats compactos |
| Form | 5 círculos V/E/D/- |
| Δ | Pill ▲/▼ posição |

## Do's

- Usar fundo branco `{colors.canvas}`
- Ordenar por PTS → DG → GM (automático no componente)
- Destacar sempre a linha do Desaparecida FC (`destaque: true`)
- Manter logos circulares; placeholder com iniciais se faltar PNG
- Exportar via botão «Descarregar PNG» na preview (WYSIWYG)

## Don'ts

- Não usar bordas verdes laterais do matchday (template distinto)
- Não inventar equipas — dados em `data/classificacao-*.json`
- Não reduzir PTS abaixo de 16px — legibilidade no telemóvel
- Não usar emojis como ícones de forma (V/E/D em texto)

## Dados

Fonte: `data/exemplo-classificacao-grupo-b.json`  
Componente: `FeedClassificacao` em `preview/src/app/components/`

## Caption sugerida

```
📊 CLASSIFICAÇÃO · Jornada {j} · {grupo}

Assim está o {grupo} após a jornada {j}.

#DesaparecidaFC #LigaVerão #MiniFootballPortugal #Classificação
```
