# Desaparecida FC — Social Media Agent

## Identidade

- Clube: Desaparecida FC
- Instagram: @desaparecidafc
- Época: 2025/2026
- Verde `#0a4d28`, branco, preto, off-white `#f4f3ee`

## Assets

| Asset | Caminho |
|-------|---------|
| Logo (sem fundo) | `assets/club/escudo-transparente.png` |
| Escudo | `assets/club/escudo.png` |
| Foto corporização | `assets/photos/equipa-huddle.jpeg` |
| Foto plantel | `assets/photos/plantel-grupo.jpeg` |
| Foto bancada | `assets/photos/bancada.jpeg` |
| Logo adversário | `assets/logos/<slug>.png` |

## Plantel

Fonte: `data/plantel-2025-2026.json`

Ao gerar convocados, parte desta lista e remove ausentes. Não inventar jogadores.

## Posts — o que usar quando

### Feed (Canva) — APROVADOS, NÃO ALTERAR

| Tipo | Template |
|------|----------|
| Matchday | `templates/feed/approved/matchday.png` |
| Resultado | `templates/feed/approved/resultado.png` |

### Stories (preview app)

| Tipo | Componente |
|------|------------|
| Convocados | `StoryConvocados` |
| Dia de jogo | `StoryDiaDeJogo` |
| Plantel capa | `StoryPlantelCapa` |
| Plantel jogador | `StoryJogadorAnuncio` |

Fotos do anúncio plantel: `assets/plantel-anuncio/photos/{numero}-{slug}.jpg`

## Workflow

1. Confirmar dados do jogo.
2. **Convocados:** plantel → remover ausentes → preview → export.
3. **Feed:** Canva → export → caption.
4. **Story dia de jogo:** escolher foto → preview → export.

## Catálogo

Ver `config/post-types.json`.
