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
  fontSize: "clamp(120px, 32%, 260px)",
  lineHeight: 0.85,
  letterSpacing: "-0.04em",
  color: KIT.branco,
  WebkitTextStroke: `clamp(2px, 0.6vw, 5px) ${KIT.verde}`,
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
      {/* Área central: número atrás + foto */}
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 0,
          padding: "2% 4% 0",
        }}
      >
        {/* Número atrás — mais pequeno que o original */}
        <div
          style={{
            position: "absolute",
            top: "10%",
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
            top: "46%",
            left: 0,
            right: 0,
            height: "clamp(32px, 5.5%, 48px)",
            background: KIT.verde,
            borderTop: `2px solid ${KIT.preto}`,
            borderBottom: `2px solid ${KIT.preto}`,
            zIndex: 1,
          }}
        />

        {/* Foto centrada como no exemplo */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
          }}
        >
          {foto ? (
            <img
              src={foto}
              alt={nome}
              style={{
                maxHeight: "84%",
                maxWidth: "90%",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                objectPosition: "center center",
                filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.12))",
              }}
            />
          ) : (
            <div
              style={{
                width: "58%",
                aspectRatio: "3 / 4",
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
