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
├── config/
│   ├── brand.json
│   └── post-types.json
├── data/
│   ├── plantel-2025-2026.json   plantel completo da época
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

## Plantel 2025/2026

Fonte única: `data/plantel-2025-2026.json` (14 jogadores).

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
