import escudoDefault from "@assets/club/escudo-transparente.png";
import fotoBancada from "@assets/photos/bancada.jpeg";
import { KIT } from "../kit-tokens";

interface StoryGolosJornadaProps {
  jornada: string;
  season: string;
  adversario?: string;
  homeLogo?: string;
  bgPhoto?: string;
}

const headerLabelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "clamp(13px, 3.2%, 20px)",
  fontWeight: 700,
  letterSpacing: "0.12em",
  color: "#4ADE80",
  textTransform: "uppercase",
};

function parseJornada(jornada: string) {
  const trimmed = jornada.trim();
  const match = trimmed.match(/^jornada\s*(.+)$/i);
  if (match) return { label: "JORNADA", numero: match[1].trim() };
  if (/^\d+$/.test(trimmed)) return { label: "JORNADA", numero: trimmed };
  return { label: trimmed.toUpperCase(), numero: null as string | null };
}

function JornadaHeader({ jornada }: { jornada: string }) {
  const { label, numero } = parseJornada(jornada);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "0.35em",
        flexWrap: "nowrap",
        whiteSpace: "nowrap",
      }}
    >
      <span style={headerLabelStyle}>{label}</span>
      {numero ? <span style={headerLabelStyle}>{numero}</span> : null}
    </div>
  );
}

export function StoryGolosJornada({
  jornada,
  season,
  adversario,
  homeLogo = escudoDefault,
  bgPhoto,
}: StoryGolosJornadaProps) {
  const photo = bgPhoto || fotoBancada;
  const headerAlignY = "calc(50% - clamp(6px, 1.5%, 12px))";

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <img
        src={photo}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 35%",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(4,40,22,0.55) 35%, rgba(0,15,8,0.65) 55%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "clamp(18px, 4.5%, 32px)",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "clamp(58px, 15%, 92px)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: headerAlignY,
              transform: "translateY(-50%)",
            }}
          >
            <JornadaHeader jornada={jornada} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: headerAlignY,
              marginTop: "clamp(11px, 2.8%, 17px)",
              width: "clamp(36px, 10%, 56px)",
              height: "2px",
              background: KIT.verde,
            }}
          />
          <img
            src={homeLogo}
            alt="Desaparecida FC"
            style={{
              position: "absolute",
              left: "50%",
              top: headerAlignY,
              transform: "translate(-50%, -50%)",
              width: "clamp(58px, 15%, 92px)",
              height: "auto",
              objectFit: "contain",
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.45))",
            }}
          />
          <div
            style={{
              ...headerLabelStyle,
              position: "absolute",
              right: 0,
              top: headerAlignY,
              transform: "translateY(-50%)",
              textAlign: "right",
              color: "rgba(255,255,255,0.92)",
              letterSpacing: "0.08em",
            }}
          >
            {season}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            right: 0,
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "0 clamp(12px, 3%, 24px)",
          }}
        >
          <div
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(72px, 20%, 148px)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: KIT.branco,
              textShadow: "0 4px 28px rgba(0,0,0,0.55)",
            }}
          >
            GOLOS
          </div>
          <div
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(22px, 5.5%, 40px)",
              lineHeight: 1,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: KIT.verde,
              marginTop: "clamp(6px, 1.5%, 12px)",
              textShadow: "0 2px 16px rgba(0,0,0,0.45)",
            }}
          >
            DA JORNADA
          </div>
          <div
            style={{
              width: "min(72%, 520px)",
              height: "2px",
              margin: "clamp(18px, 4.5%, 28px) auto clamp(14px, 3.5%, 22px)",
              background:
                "linear-gradient(90deg, transparent, rgba(4,106,56,0.2), #4ADE80, rgba(4,106,56,0.2), transparent)",
              boxShadow: "0 0 14px rgba(74, 222, 128, 0.35)",
            }}
          />
          {adversario && (
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(12px, 2.8%, 18px)",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.72)",
              }}
            >
              VS {adversario}
            </div>
          )}
        </div>

        <div
          style={{
            marginTop: "auto",
            flexShrink: 0,
            paddingTop: "clamp(10px, 2.5%, 16px)",
            borderTop: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(12px, 2.8%, 18px)",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#4ADE80",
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
