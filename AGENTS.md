# Desaparecida FC — Social Media Agent

## Identidade

- Clube: Desaparecida FC
- Instagram: @desaparecidafc
- Época: 2025/2026
- Design system: **`DESIGN.md`** (tokens, tipografia, do's/don'ts)
- Cores: verde-marca `#0a4d28`, verde-kit `#046A38`, branco, preto, off-white `#f4f3ee` (`config/brand.json`)

## Assets

| Asset | Caminho |
|-------|---------|
| Logo (sem fundo) | `assets/club/escudo-transparente.png` |
| Escudo | `assets/club/escudo.png` |
| Foto corporização | `assets/photos/equipa-huddle.jpeg` |
| Foto plantel | `assets/photos/plantel-grupo.jpeg` |
| Foto bancada | `assets/photos/bancada.jpeg` |
| Logo adversário | `assets/logos/<slug>.png` |

Logos Grupo B (2025/26): `blue-army`, `olympique-da-invicta`, `gdu-al-espadal`, `old-boys-united`, `mocidade-sangemil`.

## Plantel

Fonte: `data/plantel-2025-2026.json`

Ao gerar convocados, parte desta lista e remove ausentes. Não inventar jogadores.

## Posts — o que usar quando

### Feed (Canva) — APROVADOS, NÃO ALTERAR

| Tipo | Template |
|------|----------|
| Matchday | `templates/feed/approved/matchday.png` |
| Resultado | `templates/feed/approved/resultado.png` |

### Feed (preview app)

| Tipo | Componente | Quando |
|------|------------|--------|
| Classificação | `FeedClassificacao` | Fim de época (post feed) |

### Stories (preview app)

| Tipo | Componente | Quando |
|------|------------|--------|
| Convocados | `StoryConvocados` | Véspera / manhã do jogo |
| Classificação | `StoryClassificacao` | Após cada jornada |
| Dia de jogo | `StoryDiaDeJogo` | Dia do jogo |
| Plantel capa | `StoryPlantelCapa` | Campanha plantel |
| Plantel jogador | `StoryJogadorAnuncio` | Anúncio individual |
| Recrutamento GR | `StoryRecrutamento` | Evergreen · falta guarda-redes |

Dados classificação: `data/exemplo-classificacao-grupo-b.json`

Fotos do anúncio plantel: `assets/plantel-anuncio/photos/{numero}-{slug}.jpg`

## Workflow

1. Confirmar dados do jogo.
2. **Convocados:** plantel → remover ausentes → preview → export.
3. **Feed:** Canva → export → caption.
4. **Classificação story:** atualizar JSON → tab CLASSIFICAÇÃO (jogo) → export PNG.
5. **Classificação feed:** fim de época → tab CLASS. FEED → export PNG.
6. **Story dia de jogo:** escolher foto → preview → export.
7. **Recrutamento:** tab RECRUTAMENTO → ajustar campos → export → caption `story_recrutamento_guarda_redes`.

## Catálogo

Ver `config/post-types.json`.
