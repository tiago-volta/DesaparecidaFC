# Desaparecida FC — Social Media Agent

## Identidade

- Clube: Desaparecida FC
- Instagram: @desaparecidafc
- Época: 2026/2027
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
| Foto jogo noite (banco) | `assets/photos/jogo-noite-banco.png` |
| Foto banco de jogo | `assets/photos/banco-jogo.png` |
| Foto ação em jogo | `assets/photos/acao-ferro.png` |
| Logo adversário | `assets/logos/<slug>.png` |

Logos Grupo B (2025/26): `blue-army`, `olympique-da-invicta`, `gdu-al-espadal`, `old-boys-united`, `mocidade-sangemil`. Taça: `squadrazzurra-04`.

Liga de inverno: `beltic-futebol-clube`, `fc-duas-ilhas`, `fino-fc`, `gdcs-santo-eugenio`, `maestros-ffc`, `mar-e-pinhal-fc`, `rodolelo-fc`, `santo-eugenio-fc`, `v-legacy`.

## Plantel

Fonte: `data/plantel-2026-2027.json`

Afonso usa o #16 (antes #67). Não alterar números em conteúdos já publicados.

Ao gerar convocados, parte desta lista e remove ausentes. Não inventar jogadores.

## Posts — o que usar quando

### Feed (Canva) — APROVADOS, NÃO ALTERAR

| Tipo | Template |
|------|----------|
| Matchday | `templates/feed/approved/matchday.png` |
| Matchday taça | `FeedMatchdayTaca` (tab **TAÇA** · variantes classic/photo/block) |
| Eliminação taça | `FeedEliminadosTaca` (tab **ELIM. TAÇA** · pós-jogo eliminatória) |
| Resultado | `templates/feed/approved/resultado.png` |

### Feed (preview app)

| Tipo | Componente | Quando |
|------|------------|--------|
| Classificação | `FeedClassificacao` | Fim de época (post feed) |
| Grupo inverno | `FeedGrupoInverno` | Sorteio / anúncio do grupo |

### Stories (preview app)

| Tipo | Componente | Quando |
|------|------------|--------|
| Convocados | `StoryConvocados` | Véspera / manhã do jogo |
| Classificação | `StoryClassificacao` | Após cada jornada |
| Golos (capa) | `StoryGolosJornada` | Capa antes dos vídeos dos golos |
| Dia de jogo | `StoryDiaDeJogo` | Dia do jogo |
| Plantel capa | `StoryPlantelCapa` | Campanha plantel |
| Plantel jogador | `StoryJogadorAnuncio` | Anúncio individual |
| Recrutamento GR | `StoryRecrutamento` | Evergreen · falta guarda-redes |
| Amigável | `StoryAmigavel` | Pedir adversário para jogo treino |

Dados classificação: `data/exemplo-classificacao-grupo-b.json`

Fotos do anúncio plantel: `assets/plantel-anuncio/photos/{numero}-{slug}.jpg`

## Captions / legendas

- Voz: **`templates/VOICE.md`** (ler sempre antes de escrever)
- Templates: `templates/captions.json` (base — adaptar ao jogo)
- Skill: `.cursor/skills/desaparecida-captions`
- Não usar tom Canva (“Todos juntos”, “Força Desaparecida”, headers com emoji)
- **Notas do Tiago para o jogo:** antes de escrever a legenda de resultado ou de golos, procura em `data/` o JSON desse jogo (`data/AAAA-MM-DD-<jornada>-<adversario>.json`). Se tiver `notas_legenda`, são factos dados pelo Tiago: usa-os na legenda como fizer mais sentido (tom leve, nunca maldoso com o adversário nem com o árbitro) e não acrescentes factos que não estejam lá nem no mygol. Se `fotos_jogo.usar_no_post` for `false`, não uses fotos desse jogo; usa as de `assets/photos`.
- **Post de resultado aprovado pelo Tiago:** se o JSON do jogo em `data/` tiver `post_resultado`, usa a foto de `post_resultado.foto` (botão «Carregar foto do jogo…» na tab RESULTADO) e publica com `post_resultado.legenda_aprovada` tal e qual, sem reescrever. Confirma o resultado e os marcadores no mygol; se não baterem certo com a legenda, não publiques e diz porquê.

## Workflow

1. Confirmar dados do jogo.
2. **Convocados:** plantel → remover ausentes → preview → export.
3. **Feed:** preview/Canva → export → caption (seguir `VOICE.md`).
4. **Classificação story:** atualizar JSON → tab CLASSIFICAÇÃO (jogo) → export PNG.
5. **Classificação feed:** fim de época → tab CLASS. FEED → export PNG.
6. **Story dia de jogo:** escolher foto → preview → export.
7. **Recrutamento:** tab RECRUTAMENTO → ajustar campos → export → caption `story_recrutamento_guarda_redes`.
8. **Golos:** tab GOLOS → export capa → publicar → vídeos dos golos em stories seguintes **sem template**.
9. **Amigável:** tab AMIGÁVEL → quando / hora / local → export → caption `story_amigavel`.
10. **Grupo inverno:** tab GRUPO INVERNO → export PNG → caption `grupo_liga_inverno`.

## Catálogo

Ver `config/post-types.json`.
