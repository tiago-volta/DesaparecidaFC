import escudoDefault from "@assets/club/escudo-transparente.png";
import { KIT, epocaCurta } from "../kit-tokens";

interface StoryPlantelCapaProps {
  epoca: string;
  escudo?: string;
}

const titleStyle = (size: string): React.CSSProperties => ({
  fontFamily: "'Anton', sans-serif",
  fontSize: size,
  lineHeight: 0.92,
  letterSpacing: "-0.01em",
  textTransform: "uppercase",
  color: KIT.branco,
  WebkitTextStroke: `clamp(2px, 0.5vw, 5px) ${KIT.verde}`,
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
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Faixa horizontal estilo camisola */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          left: 0,
          right: 0,
          height: "clamp(48px, 8%, 72px)",
          background: KIT.verde,
          borderTop: `3px solid ${KIT.preto}`,
          borderBottom: `3px solid ${KIT.preto}`,
        }}
      />

      {/* Listras rodapé — eco do escudo */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "14%",
          display: "flex",
        }}
      >
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              background: i % 2 === 0 ? KIT.verde : KIT.preto,
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "clamp(8px, 2%, 16px)",
          marginTop: "-8%",
        }}
      >
        <div style={titleStyle("clamp(56px, 16%, 120px)")}>PLANTEL</div>
        <div style={titleStyle("clamp(40px, 11%, 88px)")}>{ano}</div>
        <img
          src={escudoSrc}
          alt="Desaparecida FC"
          style={{
            width: "clamp(100px, 22%, 180px)",
            height: "auto",
            marginTop: "clamp(16px, 4%, 32px)",
            filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.12))",
          }}
        />
      </div>
    </div>
  );
}
