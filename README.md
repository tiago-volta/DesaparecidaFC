# Desaparecida FC — Social Media

Posts de Instagram para o Desaparecida FC: feed (Canva) + stories (preview app).

Repositório: [github.com/tiago-volta/DesaparecidaFC](https://github.com/tiago-volta/DesaparecidaFC)

## Estrutura

```
DesaparecidaFC/
├── assets/
│   ├── club/                    escudos DFC
│   ├── photos/                  fotos para stories
│   │   ├── equipa-huddle.jpeg   corporização
│   │   ├── plantel-grupo.jpeg   foto de equipa no relvado
│   │   └── bancada.jpeg         bancada / dugout
│   ├── equipamento/
│   └── logos/                   logos adversários (<slug>.png)
├── DESIGN.md                    design system (tokens, tipografia, regras)
├── config/
│   ├── brand.json               cores canónicas (espelhadas em kit-tokens.ts)
│   └── post-types.json
├── data/
│   ├── plantel-2026-2027.json   plantel completo da época
│   └── exemplo-*.json           exemplos de jogos / convocados
├── output/
│   ├── feed/
│   └── stories/
├── preview/                     app React para stories
├── scripts/caption.py
└── templates/
    ├── feed/approved/           ⛔ templates Canva — NÃO ALTERAR
    └── captions.json
```

## Plantel 2026/2027

Fonte única: `data/plantel-2026-2027.json` (17 jogadores; número do Lucena n/d). O de 2025/26 fica como histórico.

O preview app carrega este ficheiro automaticamente. Na story de convocados, clica **Plantel completo** e apaga quem não joga.

## Feed (Canva) — aprovados

| Template | Ficheiro | Formato |
|----------|----------|---------|
| Pré-jogo | `templates/feed/approved/matchday.png` | 1080×1350 |
| Resultado | `templates/feed/approved/resultado.png` | 1080×1350 |

## Stories — preview app

| Story | Uso |
|-------|-----|
| **Convocados** | Lista + local e hora |
| **Dia de jogo** | Story do dia (escolhe foto de fundo) |

```powershell
cd preview
npm run dev
```

Fotos disponíveis no painel: Corporização, Plantel, Bancada.

## Anúncio plantel — novo equipamento 25/26

Templates branco/verde (Pantone 349C) inspirados no anúncio anterior, adaptados ao kit novo.

| Story | Uso |
|-------|-----|
| **Plantel capa** | Abertura — PLANTEL + 25/26 + escudo |
| **Jogador** | Uma story por jogador — número, foto, nome |

**Quando tiveres as fotos:**

1. Guarda em `assets/plantel-anuncio/photos/` como `4-tiago.jpg`, `2-ricardo.jpg`, etc.
2. No preview → tab **JOGADOR** → escolhe jogador → **Carregar foto**
3. Screenshot 1080×1920 → `output/stories/`

Ordem sugerida: capa → jogadores por número → caption com `story_plantel_jogador`.

Ver `config/plantel-anuncio-template.json`.

## Captions

```powershell
python scripts/caption.py matchday --data data/exemplo-jornada-5.json
python scripts/caption.py story_convocados --data data/exemplo-convocados.json
```

## Calendário sugerido

- **-3 dias** → post matchday (feed)
- **-1 dia** → story convocados
- **Dia do jogo** → story dia de jogo
- **Pós-jogo** → post resultado (feed)

Ver `config/post-types.json` para detalhes.
