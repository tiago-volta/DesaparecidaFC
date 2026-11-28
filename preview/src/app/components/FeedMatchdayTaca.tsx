import { KIT } from "../kit-tokens";
import { FEED_HEIGHT, FEED_WIDTH } from "../feed-canvas";
import {
  FeedFooterStripes,
  FeedMetaRow,
  FeedRoot,
  FeedSideBorders,
  FeedVsBlock,
  FeedZone,
  FEED_CONTENT_LEFT,
  FEED_CONTENT_WIDTH,
} from "../feed-shared";
import { FEED_LAYOUT, FEED_TYPO } from "../feed-typography";
import fotoBancada from "@assets/photos/bancada.jpeg";

export type TacaVariant = "classic" | "photo" | "block";
export type FeedBgTone = "light" | "verde" | "preto";

export interface FeedTacaProps {
  competicao?: string;
  fase?: string;
  season: string;
  adversario: string;
  dia: string;
  hora: string;
  local: string;
  homeLogo?: string;
  awayLogo?: string;
  leagueLogo?: string;
  bgPhoto?: string;
  tagline?: string;
  bgTone?: FeedBgTone;
}

const FEED_BG_THEMES = {
  light: {
    bg: KIT.offWhite,
    meta: KIT.preto,
    accent: KIT.verde,
    title: KIT.verde,
    titleLine2: KIT.verde,
    vs: KIT.verde,
    teamName: KIT.preto,
    tagline: KIT.verde,
    dfc: KIT.verde,
    trophy: KIT.verde,
    headerRule: KIT.verde,
    metaDark: false,
    stripeBlend: "lighten" as React.CSSProperties["mixBlendMode"],
  },
  verde: {
    bg: KIT.verdeEscuro,
    meta: "rgba(255,255,255,0.92)",
    accent: "#4ADE80",
    title: KIT.branco,
    titleLine2: "#4ADE80",
    vs: "#4ADE80",
    teamName: "rgba(255,255,255,0.88)",
    tagline: "rgba(255,255,255,0.55)",
    dfc: "#4ADE80",
    trophy: "#4ADE80",
    headerRule: "#4ADE80",
    metaDark: true,
    stripeBlend: "soft-light" as React.CSSProperties["mixBlendMode"],
  },
  preto: {
    bg: KIT.preto,
    meta: "rgba(255,255,255,0.92)",
    accent: KIT.verde,
    title: KIT.branco,
    titleLine2: KIT.verde,
    vs: KIT.verde,
    teamName: "rgba(255,255,255,0.88)",
    tagline: "rgba(255,255,255,0.5)",
    dfc: KIT.verde,
    trophy: KIT.verde,
    headerRule: KIT.verde,
    metaDark: true,
    stripeBlend: "soft-light" as React.CSSProperties["mixBlendMode"],
  },
} satisfies Record<
  FeedBgTone,
  {
    bg: string;
    meta: string;
    accent: string;
    title: string;
    titleLine2: string;
    vs: string;
    teamName: string;
    tagline: string;
    dfc: string;
    trophy: string;
    headerRule: string;
    metaDark: boolean;
    stripeBlend: React.CSSProperties["mixBlendMode"];
  }
>;

function TrophyIcon({ size = 28, color = KIT.verde }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 4h12v2a4 4 0 01-4 4h-.5M6 4H4a2 2 0 000 4h2M18 4h2a2 2 0 010 4h-2M10 10v2a2 2 0 004 0v-2M8 18h8v2H8v-2z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TacaHeaderClassic({
  competicao,
  season,
  leagueLogo,
  theme = FEED_BG_THEMES.light,
}: Pick<FeedTacaProps, "competicao" | "season" | "leagueLogo"> & {
  theme?: (typeof FEED_BG_THEMES)[FeedBgTone];
}) {
  const meta: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: theme.meta,
    textTransform: "uppercase",
    fontSize: FEED_TYPO.headerMeta,
    lineHeight: 1.2,
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <TrophyIcon size={32} color={theme.trophy} />
        <div>
          <div style={meta}>{competicao ?? "TAÇA APMF"}</div>
          <div
            style={{
              width: 56,
              height: 2,
              background: theme.headerRule,
              marginTop: 8,
            }}
          />
        </div>
      </div>
      <div style={{ ...meta, textAlign: "center" }}>{season}</div>
      <div style={{ justifySelf: "end" }}>
        {leagueLogo ? (
          <img
            src={leagueLogo}
            alt=""
            style={{ width: FEED_TYPO.leagueLogo, height: FEED_TYPO.leagueLogo, objectFit: "contain" }}
          />
        ) : null}
      </div>
    </div>
  );
}

function DiaDeTacaTitle({
  color = KIT.verde,
  size = FEED_TYPO.matchdayTitle,
  line2Color,
}: {
  color?: string;
  size?: number;
  line2Color?: string;
}) {
  const line2 = line2Color ?? color;
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: size,
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
          textTransform: "uppercase",
          color,
        }}
      >
        DIA DE
      </div>
      <div
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: size * 0.72,
          lineHeight: 0.95,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: line2,
          marginTop: 4,
        }}
      >
        TAÇA
      </div>
    </div>
  );
}

function Tagline({ text, color = KIT.verde }: { text: string; color?: string }) {
  return (
    <div
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: "0.2em",
        color,
        textTransform: "uppercase",
        textAlign: "center",
      }}
    >
      {text}
    </div>
  );
}

/** Variante A — layout matchday, fundo configurável. */
export function FeedTacaClassic({
  competicao = "TAÇA APMF",
  season,
  adversario,
  dia,
  hora,
  local,
  homeLogo,
  awayLogo,
  leagueLogo,
  tagline = "UMA TAÇA · UM OBJETIVO",
  bgTone = "light",
}: FeedTacaProps) {
  const theme = FEED_BG_THEMES[bgTone];

  return (
    <FeedRoot background={theme.bg}>
      <FeedZone top={FEED_LAYOUT.headerTop}>
        <TacaHeaderClassic competicao={competicao} season={season} leagueLogo={leagueLogo} theme={theme} />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.titleTop - 20}>
        <DiaDeTacaTitle color={theme.title} line2Color={theme.titleLine2} />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.vsTop}>
        <FeedVsBlock
          homeLogo={homeLogo}
          awayLogo={awayLogo}
          awayName={adversario}
          homeLogoSize={FEED_TYPO.logoSize}
          awayLogoSize={FEED_TYPO.logoSize}
          awayLogoScale={FEED_TYPO.awayLogoScale}
          gap={FEED_TYPO.logoGap}
          vsFontSize={FEED_TYPO.vs}
          teamNameFontSize={FEED_TYPO.teamName}
          teamNameColor={theme.teamName}
          center={
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: FEED_TYPO.vs,
                lineHeight: 1,
                letterSpacing: "-0.01em",
                color: theme.vs,
                textTransform: "uppercase",
                flexShrink: 0,
              }}
            >
              VS
            </div>
          }
        />
      </FeedZone>

      <FeedZone top={FEED_LAYOUT.metaTop}>
        <FeedMetaRow
          dia={dia}
          hora={hora}
          local={local}
          iconSize={FEED_TYPO.metaIcon}
          labelFontSize={FEED_TYPO.metaLabel}
          valueFontSize={FEED_TYPO.metaValue}
          dark={theme.metaDark}
        />
      </FeedZone>

      <FeedZone top={868} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH} zIndex={6}>
        <Tagline text={tagline} color={theme.tagline} />
      </FeedZone>

      <FeedFooterStripes
        dfcFontSize={FEED_TYPO.footerDfc}
        dfcColor={theme.dfc}
        stripeBlendMode={theme.stripeBlend}
      />
    </FeedRoot>
  );
}

/** Variante B — foto escura, tipografia grande (estilo golos, formato feed). */
export function FeedTacaPhoto({
  competicao = "TAÇA APMF",
  season,
  adversario,
  dia,
  hora,
  local,
  homeLogo,
  awayLogo,
  bgPhoto,
  tagline = "UMA TAÇA · UM OBJETIVO",
}: FeedTacaProps) {
  const photo = bgPhoto || fotoBancada;

  return (
    <div
      style={{
        width: FEED_WIDTH,
        height: FEED_HEIGHT,
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <img
        src={photo}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.78) 0%, rgba(4,40,22,0.5) 40%, rgba(0,10,6,0.72) 70%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, height: "100%" }}>
        <FeedZone top={48} left={58} width={964}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <TrophyIcon size={28} color="#4ADE80" />
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: "#4ADE80",
                  textTransform: "uppercase",
                }}
              >
                {competicao}
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.9)",
                textTransform: "uppercase",
              }}
            >
              {season}
            </span>
          </div>
        </FeedZone>

        <FeedZone top={200} left={58} width={964}>
          <DiaDeTacaTitle color={KIT.branco} size={108} line2Color="#4ADE80" />
        </FeedZone>

        <FeedZone top={480} left={0} width={FEED_WIDTH}>
          <FeedVsBlock
            homeLogo={homeLogo}
            awayLogo={awayLogo}
            awayName={adversario}
            homeLogoSize={150}
            awayLogoSize={150}
            awayLogoScale={1.12}
            gap={56}
            vsFontSize={72}
            teamNameFontSize={16}
            teamNameColor="rgba(255,255,255,0.85)"
          />
        </FeedZone>

        <FeedZone top={720} left={58} width={964}>
          <div style={{ opacity: 0.95 }}>
            <FeedMetaRow
              dia={dia}
              hora={hora}
              local={local}
              iconSize={40}
              labelFontSize={18}
              valueFontSize={26}
              dark
            />
          </div>
          <div style={{ marginTop: 28 }}>
            <Tagline text={tagline} color="rgba(255,255,255,0.55)" />
          </div>
        </FeedZone>

        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: "#4ADE80",
            textTransform: "uppercase",
          }}
        >
          DFC
        </div>
      </div>
    </div>
  );
}

/** Variante C — bloco verde escuro em cima, conteúdo claro em baixo. */
export function FeedTacaBlock({
  competicao = "TAÇA APMF",
  fase,
  season,
  adversario,
  dia,
  hora,
  local,
  homeLogo,
  awayLogo,
  leagueLogo,
  tagline = "HONRA · GARRA · DESAPARECIDA",
}: FeedTacaProps) {
  const blockH = 480;

  return (
    <div
      style={{
        width: FEED_WIDTH,
        height: FEED_HEIGHT,
        position: "relative",
        overflow: "hidden",
        background: KIT.offWhite,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <FeedSideBorders />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 18,
          right: 18,
          height: blockH,
          background: KIT.verdeEscuro,
          zIndex: 1,
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <FeedZone top={52} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <TrophyIcon size={28} color="#4ADE80" />
              <div>
                <div
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "#4ADE80",
                    textTransform: "uppercase",
                  }}
                >
                  {competicao}
                </div>
                {fase ? (
                  <div
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: "rgba(255,255,255,0.55)",
                      textTransform: "uppercase",
                      marginTop: 4,
                    }}
                  >
                    {fase}
                  </div>
                ) : null}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.85)",
                  textTransform: "uppercase",
                }}
              >
                {season}
              </span>
              {leagueLogo ? (
                <img src={leagueLogo} alt="" style={{ width: 56, height: 56, objectFit: "contain", opacity: 0.9 }} />
              ) : null}
            </div>
          </div>
        </FeedZone>

        <FeedZone top={160} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH}>
          <DiaDeTacaTitle color={KIT.branco} size={100} line2Color="#4ADE80" />
        </FeedZone>

        <FeedZone top={blockH + 28}>
          <FeedVsBlock
            homeLogo={homeLogo}
            awayLogo={awayLogo}
            awayName={adversario}
            homeLogoSize={130}
            awayLogoSize={130}
            awayLogoScale={FEED_TYPO.awayLogoScale}
            gap={44}
            vsFontSize={64}
            teamNameFontSize={16}
          />
        </FeedZone>

        <FeedZone top={blockH + 248} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH}>
          <FeedMetaRow
            dia={dia}
            hora={hora}
            local={local}
            iconSize={36}
            labelFontSize={18}
            valueFontSize={24}
          />
        </FeedZone>

        <FeedZone top={blockH + 400} left={FEED_CONTENT_LEFT} width={FEED_CONTENT_WIDTH} zIndex={6}>
          <Tagline text={tagline} />
        </FeedZone>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: 18,
          right: 18,
          height: 72,
          display: "flex",
          gap: 0,
          zIndex: 3,
        }}
      >
        {[KIT.verde, KIT.preto, KIT.verde, KIT.preto, KIT.verde].map((c, i) => (
          <div key={i} style={{ flex: 1, background: c }} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: 0,
          right: 0,
          zIndex: 6,
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: FEED_TYPO.footerDfc,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: KIT.branco,
          textTransform: "uppercase",
          textAlign: "center",
          textShadow: "0 1px 4px rgba(0,0,0,0.4)",
        }}
      >
        DFC
      </div>
    </div>
  );
}

export function FeedMatchdayTaca({ variant, ...props }: FeedTacaProps & { variant: TacaVariant }) {
  if (variant === "photo") return <FeedTacaPhoto {...props} />;
  if (variant === "block") return <FeedTacaBlock {...props} />;
  return <FeedTacaClassic {...props} />;
}
