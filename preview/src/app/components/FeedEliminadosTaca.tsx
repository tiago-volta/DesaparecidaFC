import { KIT } from "../kit-tokens";
import { FEED_WIDTH } from "../feed-canvas";
import {
  FeedFooterStripes,
  FeedRoot,
  FeedSideBorders,
  FeedVsBlock,
  FeedZone,
  FEED_CONTENT_LEFT,
  FEED_CONTENT_WIDTH,
} from "../feed-shared";
import { FEED_LAYOUT, FEED_TYPO } from "../feed-typography";
import type { Marcador } from "./FeedResultado";

export interface FeedEliminadosTacaProps {
  competicao?: string;
  fase?: string;
  season: string;
  adversario: string;
  marcadores?: Marcador[];
  tagline?: string;
  homeLogo?: string;
  awayLogo?: string;
  leagueLogo?: string;
}

const ACCENT = "#4ADE80";

const ELIM_LAYOUT = {
  vsTop: 500,
  marcadorTop: 740,
  taglineTop: 860,
} as const;

function TrophyIcon({ size = 28, color = ACCENT }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 4h12v2a4 4 0 01-4 4h-.5M6 4H4a2 2 0 000 4h2M18 4h2a2 2 0 010 4h-2M10 10v2a2 2 0 004 0v-2M8 18h8v2H8v-2z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.55}
      />
    </svg>
  );
}

function EliminadosTitle() {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: FEED_TYPO.matchdayTitle,
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
          color: KIT.branco,
        }}
      >
        ELIMINADOS
      </div>
      <div
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: FEED_TYPO.matchdayTitle * 0.72,
          lineHeight: 0.95,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.42)",
          marginTop: 4,
        }}
      >
        DA TAÇA
      </div>
    </div>
  );
}

export function FeedEliminadosTaca({
  competicao = "TAÇA PORTO",
  fase,
  season,
  adversario,
  marcadores = [],
  tagline = "O #11 MARCOU. PARA NÓS, VITÓRIA.",
  homeLogo,
  awayLogo,
  leagueLogo,
}: FeedEliminadosTacaProps) {
  const meta: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: "rgba(255,255,255,0.88)",
    textTransform: "uppercase",
    fontSize: FEED_TYPO.headerMeta,
    lineHeight: 1.2,
  };

  return (
    <FeedRoot background={KIT.verdeEscuro}>
      <FeedSideBorders />

      <FeedZone top={FEED_LAYOUT.headerTop}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <TrophyIcon size={32} />
            <div>
              <div style={{ ...meta, color: ACCENT }}>{competicao}</div>
              {fase ? (
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "rgba(255,255,255,0.45)",
                    textTransform: "uppercase",
                    marginTop: 6,
                  }}
                >
                  {fase}
                </div>
              ) : null}
            </div>
          </div>
          <div style={{ ...meta, textAlign: "center" }}>{season}</div>
          <div style={{ justifySelf: "end" }}>
            {leagueLogo ? (
              <img
                src={leagueLogo}
                alt=""
                style={{
                  width: FEED_TYPO.leagueLogo,
                  height: FEED_TYPO.leagueLogo,
                  objectFit: "contain",
                  opacity: 0.65,
                }}
              />
            ) : null}
          </div>
        </div>
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.titleTop - 20}>
        <EliminadosTitle />
      </FeedZone>

      <FeedZone top={ELIM_LAYOUT.vsTop} left={0} width={FEED_WIDTH} zIndex={4}>
        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <FeedVsBlock
            homeLogo={homeLogo}
            awayLogo={awayLogo}
            awayName={adversario}
            homeLogoSize={FEED_TYPO.logoSize}
            awayLogoSize={FEED_TYPO.logoSize}
            awayLogoScale={FEED_TYPO.awayLogoScale}
            gap={FEED_TYPO.logoGap}
            teamNameFontSize={FEED_TYPO.teamName}
            teamNameColor="rgba(255,255,255,0.75)"
            center={
              <div
                style={{
                  fontFamily: "'Anton', sans-serif",
                  fontSize: FEED_TYPO.vs,
                  lineHeight: 1,
                  letterSpacing: "-0.01em",
                  color: "rgba(255,255,255,0.35)",
                  textTransform: "uppercase",
                  flexShrink: 0,
                }}
              >
                VS
              </div>
            }
          />
        </div>
      </FeedZone>

      {marcadores.length > 0 ? (
        <FeedZone top={ELIM_LAYOUT.marcadorTop} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH} zIndex={6}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px 20px",
            }}
          >
            {marcadores.map((m, i) => (
              <div
                key={`${m.numero}-${i}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  border: `1px solid ${ACCENT}`,
                  background: "rgba(74, 222, 128, 0.08)",
                }}
              >
                <span style={{ fontSize: 22, lineHeight: 1 }} aria-hidden>
                  ⚽
                </span>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: ACCENT,
                    textTransform: "uppercase",
                  }}
                >
                  {m.numero} {m.nome}
                </span>
              </div>
            ))}
          </div>
        </FeedZone>
      ) : null}

      <FeedZone top={ELIM_LAYOUT.taglineTop} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH} zIndex={6}>
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.55)",
            textTransform: "uppercase",
            textAlign: "center",
            lineHeight: 1.35,
          }}
        >
          {tagline}
        </div>
      </FeedZone>

      <FeedFooterStripes
        dfcFontSize={FEED_TYPO.footerDfc}
        dfcColor="rgba(255,255,255,0.35)"
        stripeBlendMode="soft-light"
      />
    </FeedRoot>
  );
}
