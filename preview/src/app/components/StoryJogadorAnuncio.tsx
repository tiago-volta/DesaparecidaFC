import escudoDefault from "@assets/club/escudo-transparente.png";
import { KIT } from "../kit-tokens";

interface StoryJogadorAnuncioProps {
  numero: string;
  nome: string;
  posicao: string;
  foto?: string;
  escudo?: string;
}

const numeroStyle: React.CSSProperties = {
  fontFamily: "'Anton', sans-serif",
  fontSize: "clamp(120px, 34%, 300px)",
  lineHeight: 0.85,
  letterSpacing: "-0.04em",
  color: KIT.offWhite,
  WebkitTextStroke: `clamp(3px, 0.9vw, 8px) ${KIT.verde}`,
  paintOrder: "stroke fill",
  userSelect: "none",
};

const nomeStyle: React.CSSProperties = {
  fontFamily: "'Anton', sans-serif",
  fontSize: "clamp(46px, 12.5%, 96px)",
  lineHeight: 0.95,
  letterSpacing: "-0.01em",
  textTransform: "uppercase",
  color: KIT.preto,
};

const posicaoValorStyle: React.CSSProperties = {
  ...nomeStyle,
};

export function StoryJogadorAnuncio({
  numero,
  nome,
  posicao,
  foto,
  escudo = escudoDefault,
}: StoryJogadorAnuncioProps) {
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
        padding: "clamp(20px, 5%, 36px)",
      }}
    >
      {/* Cabeçalho — escudo + número */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          flexShrink: 0,
          minHeight: "clamp(72px, 16%, 120px)",
        }}
      >
        <img
          src={escudo}
          alt="Desaparecida FC"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "clamp(52px, 13%, 84px)",
            height: "auto",
            objectFit: "contain",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "clamp(14px, 3.5%, 28px)",
            right: "clamp(28px, 8%, 64px)",
            lineHeight: 0,
          }}
        >
          <span style={numeroStyle}>{numero}</span>
        </div>
      </div>

      {/* Foto — faixa verde atrás, como plantel capa */}
      <div
        style={{
          flex: 1,
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 0,
          padding: "clamp(4px, 1%, 10px) 0 clamp(12px, 2.5%, 20px)",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "calc(-1 * clamp(20px, 5%, 36px))",
            right: "calc(-1 * clamp(20px, 5%, 36px))",
            top: "50%",
            transform: "translateY(-50%)",
            height: "clamp(88px, 24%, 180px)",
            background: KIT.verde,
            borderTop: `3px solid ${KIT.preto}`,
            borderBottom: `3px solid ${KIT.preto}`,
            zIndex: 0,
          }}
        />
        {foto ? (
          <img
            src={foto}
            alt={nome}
            style={{
              position: "relative",
              zIndex: 2,
              maxHeight: "150%",
              maxWidth: "90%",
              objectFit: "contain",
              objectPosition: "center center",
              transform: "translateY(-3%)",
            }}
          />
        ) : (
          <div
            style={{
              position: "relative",
              zIndex: 2,
              width: "58%",
              aspectRatio: "3 / 4",
              borderRadius: "4px",
              border: `2px dashed rgba(4, 106, 56, 0.35)`,
              background: "rgba(255, 255, 255, 0.6)",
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
              <br />
              (assets/plantel-anuncio/photos/)
            </span>
          </div>
        )}
      </div>

      {/* Rodapé — nome + posição, riscas, DFC ao centro (como matchday) */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          flexShrink: 0,
          paddingTop: "clamp(8px, 2%, 16px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "clamp(12px, 3%, 24px)",
            marginBottom: "clamp(12px, 3%, 20px)",
          }}
        >
          <div style={nomeStyle}>{nome}</div>

          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(12px, 2.8%, 18px)",
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: KIT.preto,
                textTransform: "uppercase",
                marginBottom: "4px",
              }}
            >
              Posição
            </div>
            <div style={posicaoValorStyle}>{posicao || "—"}</div>
          </div>
        </div>

        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(12px, 2.8%, 18px)",
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: KIT.verde,
            textAlign: "center",
            textTransform: "uppercase",
            marginTop: "clamp(12px, 3%, 20px)",
            paddingTop: "clamp(4px, 1%, 8px)",
          }}
        >
          DFC
        </div>
      </div>
    </div>
  );
}
