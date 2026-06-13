import escudoDefault from "@assets/club/escudo-transparente.png";
import { KIT } from "../kit-tokens";

interface Player {
  numero: string;
  nome: string;
}

interface StoryConvocadosProps {
  jornada: string;
  season: string;
  local: string;
  hora: string;
  adversario?: string;
  players: Player[];
  homeLogo?: string;
}

const labelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "clamp(9px, 2%, 13px)",
  fontWeight: 700,
  letterSpacing: "0.14em",
  color: KIT.verde,
  textTransform: "uppercase",
};

const metaValueStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "clamp(12px, 2.8%, 20px)",
  fontWeight: 800,
  letterSpacing: "0.04em",
  color: KIT.preto,
  textTransform: "uppercase",
};

function PlayerRow({ numero, nome }: Player) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "clamp(8px, 2%, 12px)",
        padding: "clamp(5px, 1.2%, 9px) 0",
        borderBottom: `1px solid rgba(4, 106, 56, 0.12)`,
      }}
    >
      <span
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(18px, 4.5%, 32px)",
          lineHeight: 1,
          color: KIT.verde,
          minWidth: "clamp(22px, 5%, 36px)",
          flexShrink: 0,
        }}
      >
        {numero}
      </span>
      <span
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: "clamp(11px, 2.6%, 17px)",
          fontWeight: 800,
          letterSpacing: "0.05em",
          color: KIT.preto,
          textTransform: "uppercase",
          lineHeight: 1.1,
        }}
      >
        {nome}
      </span>
    </div>
  );
}

export function StoryConvocados({
  jornada,
  season,
  local,
  hora,
  adversario,
  players,
  homeLogo = escudoDefault,
}: StoryConvocadosProps) {
  const half = Math.ceil(players.length / 2);
  const col1 = players.slice(0, half);
  const col2 = players.slice(half);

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
      {/* Bordas laterais — eco matchday */}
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
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
        }}
      >
        {/* Cabeçalho — jornada · escudo · liga */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "start",
            gap: "8px",
            marginBottom: "clamp(14px, 3.5%, 24px)",
          }}
        >
          <div>
            <div style={labelStyle}>{jornada}</div>
            <div
              style={{
                width: "clamp(28px, 8%, 48px)",
                height: "2px",
                background: KIT.verde,
                marginTop: "6px",
              }}
            />
          </div>
          <img
            src={homeLogo}
            alt="Desaparecida FC"
            style={{
              width: "clamp(44px, 11%, 68px)",
              height: "auto",
              objectFit: "contain",
              justifySelf: "center",
            }}
          />
          <div style={{ ...labelStyle, textAlign: "right", alignSelf: "start", justifySelf: "end" }}>
            Liga Verão
          </div>
        </div>

        {/* Título + faixa verde */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            padding: "clamp(10px, 2.5%, 16px) 0",
            marginBottom: "clamp(10px, 2.5%, 16px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "calc(-1 * clamp(18px, 4.5%, 32px))",
              right: "calc(-1 * clamp(18px, 4.5%, 32px))",
              top: "50%",
              transform: "translateY(-50%)",
              height: "clamp(44px, 11%, 72px)",
              background: KIT.verde,
              borderTop: `3px solid ${KIT.preto}`,
              borderBottom: `3px solid ${KIT.preto}`,
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(36px, 10%, 72px)",
              lineHeight: 0.88,
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              color: KIT.branco,
              textAlign: "center",
            }}
          >
            CONVOCADOS
          </div>
        </div>

        {adversario && (
          <div
            style={{
              ...metaValueStyle,
              textAlign: "center",
              fontSize: "clamp(11px, 2.5%, 16px)",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: KIT.verde,
              marginBottom: "clamp(8px, 2%, 14px)",
            }}
          >
            VS {adversario}
          </div>
        )}

        <div
          style={{
            width: "100%",
            height: "1px",
            background: "rgba(4, 106, 56, 0.2)",
            marginBottom: "clamp(8px, 2%, 14px)",
          }}
        />

        {/* Lista — 2 colunas */}
        <div
          style={{
            flex: 1,
            display: "flex",
            gap: "clamp(12px, 3%, 20px)",
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          {[col1, col2].map((col, ci) => (
            <div
              key={ci}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
              }}
            >
              {col.map((p, i) => (
                <PlayerRow key={`${p.numero}-${i}`} {...p} />
              ))}
            </div>
          ))}
        </div>

        {/* Meta jogo — local · hora */}
        <div
          style={{
            marginTop: "clamp(10px, 2.5%, 16px)",
            paddingTop: "clamp(10px, 2.5%, 16px)",
            borderTop: `1px solid rgba(4, 106, 56, 0.2)`,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(8px, 2%, 16px)",
              marginBottom: "clamp(10px, 2.5%, 16px)",
            }}
          >
            <div>
              <div style={labelStyle}>Local</div>
              <div style={{ ...metaValueStyle, marginTop: "4px", fontSize: "clamp(10px, 2.3%, 15px)" }}>
                {local}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={labelStyle}>Hora</div>
              <div style={{ ...metaValueStyle, marginTop: "4px" }}>{hora}</div>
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
            }}
          >
            DFC
          </div>
        </div>
      </div>
    </div>
  );
}
