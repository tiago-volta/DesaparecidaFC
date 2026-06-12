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

const numeroStyle: React.CSSProperties = {
  fontFamily: "'Anton', sans-serif",
  fontSize: "clamp(180px, 48%, 420px)",
  lineHeight: 0.85,
  letterSpacing: "-0.04em",
  color: KIT.branco,
  WebkitTextStroke: `clamp(4px, 1.2vw, 10px) ${KIT.verde}`,
  paintOrder: "stroke fill",
  userSelect: "none",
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
      {/* Número grande atrás */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <span style={numeroStyle}>{numero}</span>
      </div>

      {/* Faixa verde — detalhe camisola */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: 0,
          right: 0,
          height: "clamp(36px, 6%, 56px)",
          background: KIT.verde,
          borderTop: `2px solid ${KIT.preto}`,
          borderBottom: `2px solid ${KIT.preto}`,
          zIndex: 1,
          opacity: 0.92,
        }}
      />

      {/* Zona da foto */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: "22%",
        }}
      >
        {foto ? (
          <img
            src={foto}
            alt={nome}
            style={{
              maxHeight: "72%",
              maxWidth: "88%",
              objectFit: "contain",
              objectPosition: "bottom center",
              filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.15))",
            }}
          />
        ) : (
          <div
            style={{
              width: "55%",
              aspectRatio: "3 / 4",
              borderRadius: "8px",
              border: `2px dashed ${KIT.verde}`,
              background: "rgba(4, 106, 56, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "8%",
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
              <br />
              (upload ou assets/plantel-anuncio/photos/)
            </span>
          </div>
        )}
      </div>

      {/* Nome */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 3,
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
