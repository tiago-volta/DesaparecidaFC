import escudoDefault from "@assets/club/escudo-transparente.png";
import { KIT, epocaCurta } from "../kit-tokens";

interface StoryPlantelCapaProps {
  epoca: string;
  escudo?: string;
}

const titleOnBand = (size: string): React.CSSProperties => ({
  position: "relative",
  zIndex: 2,
  fontFamily: "'Anton', sans-serif",
  fontSize: size,
  lineHeight: 0.92,
  letterSpacing: "-0.01em",
  textTransform: "uppercase",
  color: KIT.branco,
  WebkitTextStroke: `clamp(1px, 0.25vw, 2px) ${KIT.preto}`,
  paintOrder: "stroke fill",
});

export function StoryPlantelCapa({ epoca, escudo }: StoryPlantelCapaProps) {
  const escudoSrc = escudo ?? escudoDefault;
  const ano = epocaCurta(epoca);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: KIT.branco,
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(24px, 6%, 48px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Texto + faixa verde agrupados */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(4px, 1%, 8px)",
          width: "100%",
          padding: "clamp(12px, 3%, 20px) 0",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            height: "100%",
            background: KIT.verde,
            borderTop: `3px solid ${KIT.preto}`,
            borderBottom: `3px solid ${KIT.preto}`,
            zIndex: 1,
          }}
        />
        <div style={titleOnBand("clamp(56px, 16%, 120px)")}>PLANTEL</div>
        <div style={titleOnBand("clamp(40px, 11%, 88px)")}>{ano}</div>
      </div>

      <img
        src={escudoSrc}
        alt="Desaparecida FC"
        style={{
          position: "relative",
          zIndex: 2,
          width: "clamp(100px, 22%, 180px)",
          height: "auto",
          filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.12))",
        }}
      />
    </div>
  );
}
