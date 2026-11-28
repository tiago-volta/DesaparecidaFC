import { KIT } from "./kit-tokens";
import { FEED_HEIGHT, FEED_WIDTH } from "./feed-canvas";
import { rodapeRiscas } from "./feed-assets";

/** Área útil dentro das bordas verdes (18px cada lado). */
export const FEED_PAD_X = 40;
export const FEED_BORDER = 18;
export const FEED_CONTENT_LEFT = FEED_BORDER + FEED_PAD_X; // 58
export const FEED_CONTENT_WIDTH = FEED_WIDTH - FEED_CONTENT_LEFT * 2; // 964

export const feedRootStyle: React.CSSProperties = {
  width: FEED_WIDTH,
  height: FEED_HEIGHT,
  background: KIT.offWhite,
  fontFamily: "'Inter', sans-serif",
  position: "relative",
  overflow: "hidden",
};

export function FeedSideBorders() {
  return (
    <>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: FEED_BORDER, background: KIT.verde, zIndex: 10 }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: FEED_BORDER, background: KIT.verde, zIndex: 10 }} />
    </>
  );
}

export function FeedHeader({
  jornada,
  center,
  leagueLogo,
  metaFontSize = 13,
  leagueLogoSize = 44,
}: {
  jornada: string;
  center?: string;
  leagueLogo?: string;
  metaFontSize?: number;
  leagueLogoSize?: number;
}) {
  const feedHeaderMeta: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    letterSpacing: "0.12em",
    color: KIT.preto,
    textTransform: "uppercase",
    fontSize: metaFontSize,
    lineHeight: 1.2,
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
      }}
    >
      <div>
        <div style={feedHeaderMeta}>{jornada}</div>
        <div
          style={{
            width: metaFontSize * 2.8,
            height: 1,
            background: "rgba(17, 17, 17, 0.25)",
            marginTop: 6,
          }}
        />
      </div>
      {center ? <div style={{ ...feedHeaderMeta, textAlign: "center" }}>{center}</div> : <div />}
      <div style={{ justifySelf: "end" }}>
        {leagueLogo ? (
          <img
            src={leagueLogo}
            alt="Liga"
            style={{ width: leagueLogoSize, height: leagueLogoSize, objectFit: "contain", display: "block" }}
          />
        ) : null}
      </div>
    </div>
  );
}

export function FeedTitle({
  children,
  size = 72,
}: {
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <div
      style={{
        fontFamily: "'Anton', sans-serif",
        fontSize: size,
        lineHeight: 0.95,
        letterSpacing: "-0.01em",
        textTransform: "uppercase",
        color: KIT.verde,
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

function MetaRule({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 56, margin: "18px 0" }}>
      <div style={{ flex: 1, height: 1, background: dark ? "rgba(255,255,255,0.15)" : "rgba(4, 106, 56, 0.22)" }} />
      <div style={{ flex: 1, height: 1, background: dark ? "rgba(255,255,255,0.15)" : "rgba(4, 106, 56, 0.22)" }} />
    </div>
  );
}

function IconCalendar() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke={KIT.verde} strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke={KIT.verde} strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke={KIT.verde} strokeWidth="1.8">
      <path d="M12 21s6-5.2 6-10a6 6 0 10-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

export function FeedMetaRow({
  dia,
  hora,
  local,
  iconSize = 28,
  labelFontSize = 13,
  valueFontSize = 17,
  dark = false,
}: {
  dia: string;
  hora: string;
  local: string;
  iconSize?: number;
  labelFontSize?: number;
  valueFontSize?: number;
  dark?: boolean;
}) {
  const labelStyle: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: labelFontSize,
    fontWeight: 700,
    letterSpacing: "0.14em",
    color: dark ? "#4ADE80" : KIT.verde,
    textTransform: "uppercase",
  };

  const valueStyle: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: valueFontSize,
    fontWeight: 800,
    letterSpacing: "0.04em",
    color: dark ? "rgba(255,255,255,0.92)" : KIT.preto,
    textTransform: "uppercase",
    marginTop: 4,
  };

  const cols = [
    { icon: IconCalendar, label: "Dia", value: dia },
    { icon: IconClock, label: "Hora", value: hora },
    { icon: IconPin, label: "Local", value: local },
  ];

  return (
    <div style={{ width: "100%" }}>
      <MetaRule dark={dark} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, padding: "8px 0" }}>
        {cols.map(({ icon: Icon, label, value }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ width: iconSize, height: iconSize, margin: "0 auto 10px", color: dark ? "#4ADE80" : undefined }}>
              <Icon />
            </div>
            <div style={labelStyle}>{label}</div>
            <div style={valueStyle}>{value}</div>
          </div>
        ))}
      </div>
      <MetaRule dark={dark} />
    </div>
  );
}

export function FeedFooterStripes({
  dfcFontSize = 13,
  dfcColor = KIT.verde,
  stripeBlendMode = "lighten" as React.CSSProperties["mixBlendMode"],
}: {
  dfcFontSize?: number;
  dfcColor?: string;
  stripeBlendMode?: React.CSSProperties["mixBlendMode"];
}) {
  return (
    <div style={{ position: "absolute", bottom: 20, left: FEED_BORDER, right: FEED_BORDER, zIndex: 5 }}>
      <img
        src={rodapeRiscas}
        alt=""
        style={{
          width: "100%",
          height: 380,
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          mixBlendMode: stripeBlendMode,
        }}
      />
      <div
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: dfcFontSize,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: dfcColor,
          textTransform: "uppercase",
          textAlign: "center",
          marginTop: 10,
        }}
      >
        DFC
      </div>
    </div>
  );
}

export function FeedVsBlock({
  homeLogo,
  awayLogo,
  homeName = "DESAPARECIDA FC",
  awayName,
  center,
  showTeamNames = true,
  logoSize = 100,
  homeLogoSize,
  awayLogoSize,
  awayLogoScale = 1,
  gap = 36,
  vsFontSize = 64,
  teamNameFontSize = 11,
  teamNameColor = KIT.preto,
}: {
  homeLogo?: string;
  awayLogo?: string;
  homeName?: string;
  awayName: string;
  center?: React.ReactNode;
  showTeamNames?: boolean;
  logoSize?: number;
  homeLogoSize?: number;
  awayLogoSize?: number;
  /** Compensa padding interno do PNG (ex.: logos circulares). */
  awayLogoScale?: number;
  gap?: number;
  vsFontSize?: number;
  teamNameFontSize?: number;
  teamNameColor?: string;
}) {
  const homeSize = homeLogoSize ?? logoSize;
  const awaySize = awayLogoSize ?? logoSize;
  const teamNameStyle: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: teamNameFontSize,
    fontWeight: 700,
    letterSpacing: "0.07em",
    color: teamNameColor,
    textTransform: "uppercase",
    textAlign: "center",
    marginTop: 10,
    maxWidth: 180,
    lineHeight: 1.15,
  };

  const Logo = ({
    src,
    alt,
    fallback,
    size,
    scale = 1,
  }: {
    src?: string;
    alt: string;
    fallback: string;
    size: number;
    scale?: number;
  }) => {
    const inner = src ? (
      <img
        src={src}
        alt={alt}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
        }}
      />
    ) : (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: "2px solid rgba(4, 106, 56, 0.35)",
          background: "rgba(4, 106, 56, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 20,
          color: KIT.verde,
        }}
      >
        {fallback.slice(0, 2)}
      </div>
    );

    if (scale !== 1 && src) {
      return (
        <div
          style={{
            width: size,
            height: size,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {inner}
        </div>
      );
    }
    return inner;
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 170 }}>
        <Logo src={homeLogo} alt={homeName} fallback="DF" size={homeSize} />
        {showTeamNames && <div style={teamNameStyle}>{homeName}</div>}
      </div>

      {center ?? (
        <div
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: vsFontSize,
            lineHeight: 1,
            letterSpacing: "-0.01em",
            color: KIT.verde,
            textTransform: "uppercase",
            flexShrink: 0,
          }}
        >
          VS
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 170 }}>
        <Logo src={awayLogo} alt={awayName} fallback={awayName} size={awaySize} scale={awayLogoScale} />
        {showTeamNames && <div style={teamNameStyle}>{awayName}</div>}
      </div>
    </div>
  );
}

/** Zona de conteúdo posicionada absolutamente (top/left/width em px). */
export function FeedZone({
  top,
  left = FEED_CONTENT_LEFT,
  width = FEED_CONTENT_WIDTH,
  zIndex = 2,
  children,
}: {
  top: number;
  left?: number;
  width?: number;
  zIndex?: number;
  children: React.ReactNode;
}) {
  return (
    <div style={{ position: "absolute", top, left, width, zIndex }}>{children}</div>
  );
}

export function FeedRoot({
  children,
  background = KIT.offWhite,
}: {
  children: React.ReactNode;
  background?: string;
}) {
  return (
    <div style={{ ...feedRootStyle, background }}>
      <FeedSideBorders />
      {children}
    </div>
  );
}
