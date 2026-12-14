import { KIT } from "../kit-tokens";
import { FEED_HEIGHT, FEED_WIDTH } from "../feed-canvas";
import {
  FEED_BORDER,
  FEED_CONTENT_LEFT,
  FEED_CONTENT_WIDTH,
  FeedHeader,
  FeedRoot,
  FeedTitle,
  FeedVsBlock,
  FeedZone,
} from "../feed-shared";
import { FEED_LAYOUT, FEED_TYPO } from "../feed-typography";

export interface Marcador {
  numero: string;
  nome: string;
  golos: number;
}

interface FeedResultadoProps {
  jornada: string;
  season: string;
  adversario: string;
  golosDfc: number;
  golosAdversario: number;
  marcadores: Marcador[];
  fotoJogo?: string;
  homeLogo?: string;
  awayLogo?: string;
  leagueLogo?: string;
}

function GolIcon() {
  return (
    <span
      aria-hidden
      style={{
        fontSize: FEED_TYPO.marcadorBall,
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      ⚽
    </span>
  );
}

export function FeedResultado({
  jornada,
  season,
  adversario,
  golosDfc,
  golosAdversario,
  marcadores,
  fotoJogo,
  homeLogo,
  awayLogo,
  leagueLogo,
}: FeedResultadoProps) {
  const photoLeft = FEED_BORDER;
  const photoWidth = FEED_WIDTH - FEED_BORDER * 2;

  return (
    <FeedRoot>
      {fotoJogo && (
        <img
          src={fotoJogo}
          alt="Jogo"
          style={{
            position: "absolute",
            top: 0,
            left: photoLeft,
            width: photoWidth,
            height: FEED_HEIGHT,
            objectFit: "cover",
            objectPosition: "center 30%",
            zIndex: 0,
          }}
        />
      )}

      {/* Fade curto no topo — legibilidade do header, sem faixa branca grande */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: photoLeft,
          width: photoWidth,
          height: 200,
          zIndex: 1,
          background: `linear-gradient(to bottom,
            ${KIT.offWhite} 0px,
            ${KIT.offWhite} 48px,
            rgba(247,247,245,0.55) 110px,
            rgba(247,247,245,0.15) 160px,
            transparent 200px)`,
          pointerEvents: "none",
        }}
      />

      {/* Escurecer fundo para marcadores */}
      <div
        style={{
          position: "absolute",
          left: photoLeft,
          width: photoWidth,
          bottom: 0,
          height: 160,
          zIndex: 2,
          background: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
        }}
      />

      <FeedZone top={FEED_LAYOUT.headerTop} zIndex={3}>
        <FeedHeader
          jornada={jornada}
          center={season}
          leagueLogo={leagueLogo}
          metaFontSize={FEED_TYPO.headerMeta}
          leagueLogoSize={FEED_TYPO.leagueLogo}
        />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.titleTop} zIndex={3}>
        <FeedTitle size={FEED_TYPO.title}>RESULTADO FINAL</FeedTitle>
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.vsTop} zIndex={3}>
        <FeedVsBlock
          homeLogo={homeLogo}
          awayLogo={awayLogo}
          awayName={adversario}
          showTeamNames={false}
          homeLogoSize={FEED_TYPO.logoSize}
          awayLogoSize={FEED_TYPO.logoSize}
          awayLogoScale={FEED_TYPO.awayLogoScale}
          gap={FEED_TYPO.logoGap}
          center={
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: FEED_TYPO.score,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                color: KIT.verde,
                flexShrink: 0,
              }}
            >
              {golosDfc}-{golosAdversario}
            </div>
          }
        />
      </FeedZone>

      <div
        style={{
          position: "absolute",
          bottom: FEED_LAYOUT.resultadoMarcadoresBottom,
          left: FEED_CONTENT_LEFT,
          width: FEED_CONTENT_WIDTH,
          zIndex: 4,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px 24px",
          padding: "0 8px",
        }}
      >
        {marcadores.length === 0 ? (
          <span
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: FEED_TYPO.marcador,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: KIT.branco,
              textTransform: "uppercase",
              opacity: 0.7,
            }}
          >
            Marcadores
          </span>
        ) : (
          marcadores.map((m, i) => (
            <div key={`${m.numero}-${i}`} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {Array.from({ length: m.golos }).map((_, gi) => (
                <GolIcon key={gi} />
              ))}
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: FEED_TYPO.marcador,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: KIT.branco,
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {m.numero ? `${m.numero} ${m.nome}` : m.nome}
              </span>
            </div>
          ))
        )}
      </div>
    </FeedRoot>
  );
}

export function parseMarcadores(raw: string): Marcador[] {
  return raw
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(\d+)\s+(.+?)(?:\s+[x×]\s*(\d+)|\s+(\d+))?$/i);
      if (match) {
        const golos = Number(match[3] || match[4] || 1);
        return {
          numero: match[1],
          nome: match[2].trim(),
          golos: golos > 0 ? golos : 1,
        };
      }
      const noNumMatch = line.match(/^(.+?)(?:\s+[x×]\s*(\d+)|\s+(\d+))$/i);
      if (noNumMatch) {
        const golos = Number(noNumMatch[2] || noNumMatch[3] || 1);
        return {
          numero: "",
          nome: noNumMatch[1].trim(),
          golos: golos > 0 ? golos : 1,
        };
      }
      return {
        numero: "",
        nome: line,
        golos: 1,
      };
    });
}
