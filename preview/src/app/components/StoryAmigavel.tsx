import escudoDefault from "@assets/club/escudo-transparente.png";
import fotoJogoNoiteBanco from "@assets/photos/jogo-noite-banco.png";
import { KIT } from "../kit-tokens";

interface StoryAmigavelProps {
  epoca: string;
  quando: string;
  hora?: string;
  local?: string;
  contacto: string;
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

export function StoryAmigavel({
  epoca,
  quando,
  hora,
  local,
  contacto,
  homeLogo = escudoDefault,
  bgPhoto,
}: StoryAmigavelProps) {
  const photo = bgPhoto || fotoJogoNoiteBanco;
  const headerAlignY = "calc(50% - clamp(6px, 1.5%, 12px))";
  const meta = [hora?.trim(), local?.trim()].filter(Boolean).join(" · ");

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
          objectPosition: "center 40%",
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
              ...headerLabelStyle,
              position: "absolute",
              left: 0,
              top: headerAlignY,
              transform: "translateY(-50%)",
            }}
          >
            AMIGÁVEL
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
            {epoca}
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
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(14px, 3.4%, 24px)",
              fontWeight: 800,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.78)",
              marginBottom: "clamp(8px, 2%, 14px)",
            }}
          >
            Procuramos equipas
          </div>
          <div
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(40px, 10.5%, 80px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: KIT.branco,
              textShadow: "0 4px 28px rgba(0,0,0,0.55)",
              maxWidth: "92%",
            }}
          >
            {quando}
          </div>
          {meta ? (
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(16px, 4%, 28px)",
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#4ADE80",
                marginTop: "clamp(12px, 3%, 20px)",
                textShadow: "0 2px 16px rgba(0,0,0,0.45)",
              }}
            >
              {meta}
            </div>
          ) : null}
        </div>

        <div
          style={{
            marginTop: "auto",
            flexShrink: 0,
            paddingTop: "clamp(14px, 3.5%, 22px)",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(20px, 5.2%, 36px)",
              lineHeight: 1,
              letterSpacing: "0.04em",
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
              fontSize: "clamp(16px, 4%, 26px)",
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
    </div>
  );
}
