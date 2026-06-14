---
version: dfc-classificacao-2
name: Desaparecida FC — Classificação
source: DESIGN.md + identidade kit 25/26
updated_at: 2026-06-14
description: |
  Tabela de classificação para Instagram. Feed 1080×1350 (fim época);
  story 1080×1920 (após cada jornada). Fundo off-white DFC.

colors:
  canvas: "#f4f3ee"
  qualify-bar: "#046A38"
  text-primary: "#111111"
  text-muted: "rgba(17,17,17,0.45)"
  text-header: "#046A38"
  border-row: "rgba(4,106,56,0.15)"
  row-alt: "rgba(4,106,56,0.04)"
  row-highlight: "rgba(4,106,56,0.12)"
  form-win: "#046A38"
  form-draw: "rgba(17,17,17,0.2)"
  form-loss: "#C41E3A"

typography:
  feed-title: 56px Barlow Condensed 800
  story-title: "clamp(28px, 7.5%, 52px) Anton"
  col-header: "15px feed / clamp(8px, 1.8%, 12px) story"
  team-name: "24px feed / clamp(10px, 2.4%, 15px) story"
  stat-pts-min: 22px

formats:
  feed: "1080x1350"
  story: "1080x1920"
---

# Classificação — Feed & Story

Spec alinhada com `FeedClassificacao.tsx`, `StoryClassificacao.tsx` e `classificacao-typography.ts`. Tokens globais: `DESIGN.md`.

## Visual Theme

Dashboard desportivo claro. Fundo off-white `{colors.canvas}`, texto escuro, verde kit para qualificação, forma V e destaque DFC.

**Feed:** header partilhado com outros posts (`FeedHeader`, `FeedRoot`) — sem riscas no rodapé.

**Story:** bordas laterais verdes, faixa «Classificação» estilo convocatórias, rodapé «DFC».

## Layout

### Feed (1080×1350)

1. Header — logo APMF, jornada, época curta
2. Título «Classificação»
3. Nome do grupo + legenda qualificação (centrada)
4. Tabela
5. Sem rodapé riscas

### Story (1080×1920)

1. Header — jornada (esq.), escudo DFC (centro), APMF (dir.)
2. Faixa verde + «Classificação» Anton
3. Grupo + época
4. Legenda «Apuramento» alinhada à esquerda (colunas # / Equipa)
5. Tabela + rodapé «DFC»

## Colunas da tabela

| Col | Conteúdo |
|-----|----------|
| Barra | 4–5px verde se `zona: "qualify"` |
| # | Posição; top 3 em verde kit |
| Equipa | Logo 48px feed / clamp 24–36px story + nome truncado |
| Pts | Bold |
| V · E · D | Stats |
| DG | Diferença de golos (`gm - gc`), prefixo `+` se positivo |
| Forma | 5 badges circulares V / E / D / - |

**Removido da v1 (não implementar sem pedido):** PJ, Δ posição, medalhas ouro/prata/bronze, marca de água «LIGA VERÃO».

## Dados

- Fonte: `data/exemplo-classificacao-grupo-b.json`
- Ordem: posições do JSON (`normalizeClassificacao`) — classificação oficial, sem reordenar por stats
- Campo `destaque: true` na linha Desaparecida FC
- Campo `form`: array até 5 entradas `V` | `E` | `D` | `-`

## Do's

- Usar `{colors.canvas}` via `KIT.offWhite`
- Logos de `assets/logos/`; placeholder com iniciais
- Export WYSIWYG — botão «Descarregar PNG»
- Story após jornada; feed só fim de época

## Don'ts

- Bordas laterais verdes no feed classificação
- Bordas laterais no feed matchday Canva (template distinto)
- Inventar equipas
- Pts abaixo de 22px no feed
- Emojis nos badges de forma

## Componentes

| Formato | Componente | Tab preview |
|---------|------------|-------------|
| Story | `StoryClassificacao` | CLASSIFICAÇÃO |
| Feed | `FeedClassificacao` | CLASS. FEED |

## Caption

Story (`story_classificacao`):

```
📊 CLASSIFICAÇÃO · Jornada {jornada}

Assim está o {grupo}.

#DesaparecidaFC #LigaVerão #Classificação
```

Feed (`classificacao`):

```
📊 CLASSIFICAÇÃO · Jornada {jornada} · {grupo}

Assim está o {grupo} após a jornada {jornada}.

#DesaparecidaFC #LigaVerão #MiniFootballPortugal #Classificação
```
