import { KIT } from "../kit-tokens";

interface StoryJogadorAnuncioProps {
  numero: string;
  nome: string;
  foto?: string;
}

const nomeStyle: React.CSSProperties = {
  fontFamily: "'Anton', sans-serif",
  fontSize: "clamp(44px, 12%, 96px)",
  lineHeight: 0.95,
  letterSpacing: "-0.01em",
  textTransform: "uppercase",
  color: KIT.branco,
  WebkitTextStroke: `clamp(2px, 0.45vw, 4px) ${KIT.verde}`,
  paintOrder: "stroke fill",
  textAlign: "center",
  width: "100%",
};

export function StoryJogadorAnuncio({ numero, nome, foto }: StoryJogadorAnuncioProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: KIT.branco,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Número discreto atrás da foto */}
      <div
        style={{
          position: "absolute",
          bottom: "18%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 0,
          pointerEvents: "none",
          opacity: 0.14,
        }}
      >
        <span
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: "clamp(100px, 28%, 220px)",
            lineHeight: 0.85,
            letterSpacing: "-0.04em",
            color: KIT.verde,
            userSelect: "none",
          }}
        >
          {numero}
        </span>
      </div>

      {/* Foto — elemento principal */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "stretch",
          justifyContent: "center",
          minHeight: 0,
          padding: foto ? "0" : "8% 6% 0",
        }}
      >
        {foto ? (
          <img
            src={foto}
            alt={nome}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 18%",
              filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.1))",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              flex: 1,
              borderRadius: "8px",
              border: `2px dashed ${KIT.verde}`,
              background: "rgba(4, 106, 56, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(10px, 2.2%, 14px)",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: KIT.verde,
                textTransform: "uppercase",
                textAlign: "center",
                padding: "0 12px",
                lineHeight: 1.5,
              }}
            >
              Foto do jogador
            </span>
          </div>
        )}
      </div>

      {/* Nome + número */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          flexShrink: 0,
          background: KIT.branco,
          padding: "clamp(16px, 4%, 28px) clamp(12px, 3%, 24px) clamp(20px, 5%, 36px)",
          borderTop: `4px solid ${KIT.verde}`,
        }}
      >
        <div style={nomeStyle}>{nome}</div>
        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(11px, 2.4%, 16px)",
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: KIT.verde,
            textAlign: "center",
            marginTop: "6px",
            textTransform: "uppercase",
          }}
        >
          #{numero}
        </div>
      </div>
    </div>
  );
}
