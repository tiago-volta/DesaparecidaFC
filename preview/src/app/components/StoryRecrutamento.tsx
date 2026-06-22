import escudoDefault from "@assets/club/escudo-transparente.png";
import { KIT } from "../kit-tokens";

interface StoryRecrutamentoProps {
  epoca: string;
  headlinePrefix: string;
  posicao: string;
  contacto: string;
  homeLogo?: string;
}

const labelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "clamp(10px, 2.4%, 15px)",
  fontWeight: 700,
  letterSpacing: "0.14em",
  color: KIT.preto,
  textTransform: "uppercase",
};

export function StoryRecrutamento({
  epoca,
  headlinePrefix,
  posicao,
  contacto,
  homeLogo = escudoDefault,
}: StoryRecrutamentoProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: KIT.offWhite,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: "clamp(18px, 4.5%, 32px)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "clamp(6px, 1.5%, 12px)",
          background: KIT.verde,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "clamp(6px, 1.5%, 12px)",
          background: KIT.verde,
        }}
      />

      <div
        style={{
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "clamp(12px, 3%, 24px)",
          marginBottom: "clamp(72px, 18%, 140px)",
        }}
      >
        <img
          src={homeLogo}
          alt="Desaparecida FC"
          style={{
            width: "clamp(72px, 18%, 120px)",
            height: "auto",
            objectFit: "contain",
          }}
        />
        <div
          style={{
            ...labelStyle,
            marginTop: "clamp(10px, 2.5%, 16px)",
            letterSpacing: "0.12em",
          }}
        >
          {epoca}
        </div>
      </div>

      <div
        style={{
          background: KIT.verde,
          marginLeft: "calc(-1 * clamp(18px, 4.5%, 32px))",
          marginRight: "calc(-1 * clamp(18px, 4.5%, 32px))",
          padding: "clamp(18px, 4.5%, 32px) clamp(24px, 6%, 40px)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(16px, 4%, 28px)",
            fontWeight: 800,
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.85)",
            textTransform: "uppercase",
            marginBottom: "clamp(4px, 1%, 8px)",
          }}
        >
          {headlinePrefix}
        </div>
        <div
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(42px, 11%, 80px)",
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            color: KIT.offWhite,
            textTransform: "uppercase",
          }}
        >
          {posicao}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          flexShrink: 0,
          background: KIT.preto,
          marginLeft: "calc(-1 * clamp(18px, 4.5%, 32px))",
          marginRight: "calc(-1 * clamp(18px, 4.5%, 32px))",
          marginBottom: "calc(-1 * clamp(18px, 4.5%, 32px))",
          padding: "clamp(18px, 4.5%, 28px) clamp(24px, 6%, 40px)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(22px, 6%, 40px)",
            lineHeight: 1,
            letterSpacing: "0.02em",
            color: KIT.offWhite,
            textTransform: "uppercase",
            marginBottom: "clamp(4px, 1%, 8px)",
          }}
        >
          Envia DM
        </div>
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(16px, 4%, 28px)",
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#4ADE80",
            textTransform: "uppercase",
          }}
        >
          {contacto}
        </div>
      </div>
    </div>
  );
}
