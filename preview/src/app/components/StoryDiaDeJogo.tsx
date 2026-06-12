interface StoryDiaDeJogoProps {
  jornada: string;
  season: string;
  hora: string;
  adversario: string;
  local: string;
  bgPhoto?: string;
  homeLogo?: string;
}

export function StoryDiaDeJogo({ jornada, season, hora, adversario, local, bgPhoto, homeLogo }: StoryDiaDeJogoProps) {
  const photo = bgPhoto || "https://images.unsplash.com/photo-1762742228148-f38c34ea7f1b?w=1080&h=1920&fit=crop&auto=format";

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
        alt="Background"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,20,10,0.45) 30%, rgba(0,10,5,0.55) 60%, rgba(0,0,0,0.9) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "8% 7%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(9px, 2%, 14px)", fontWeight: 700, letterSpacing: "0.15em", color: "rgba(255,255,255,0.55)", textTransform: "uppercase" }}>
              {jornada}
            </div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(9px, 2%, 14px)", fontWeight: 700, letterSpacing: "0.15em", color: "rgba(255,255,255,0.55)", textTransform: "uppercase" }}>
              {season}
            </div>
          </div>
          <div
            style={{
              width: "clamp(40px, 9%, 70px)",
              height: "clamp(40px, 9%, 70px)",
              borderRadius: "8px",
              background: "#006E35",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {homeLogo ? (
              <img src={homeLogo} alt="Logo" style={{ width: "85%", height: "85%", objectFit: "contain" }} />
            ) : (
              <span style={{ color: "#fff", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(9px, 2%, 14px)" }}>DFC</span>
            )}
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "4%" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#006E35",
              padding: "clamp(4px, 1%, 8px) clamp(12px, 2.5%, 18px)",
              borderRadius: "3px",
              alignSelf: "flex-start",
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff" }} />
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(10px, 2.2%, 16px)", fontWeight: 700, letterSpacing: "0.15em", color: "#fff", textTransform: "uppercase" }}>
              HOJE
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(48px, 14%, 110px)",
                color: "#ffffff",
                textTransform: "uppercase",
                lineHeight: 0.88,
                letterSpacing: "-0.01em",
              }}
            >
              DIA DE
            </div>
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(48px, 14%, 110px)",
                color: "#006E35",
                textTransform: "uppercase",
                lineHeight: 0.88,
                letterSpacing: "-0.01em",
              }}
            >
              JOGO
            </div>
          </div>

          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "clamp(12px, 2.8%, 22px)",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "rgba(255,255,255,0.65)",
              textTransform: "uppercase",
              marginTop: "2%",
            }}
          >
            VS {adversario}
          </div>
        </div>

        <div>
          <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.15)", marginBottom: "4%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(11px, 2.5%, 18px)",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.7)",
                textTransform: "uppercase",
              }}
            >
              {local}
            </span>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(11px, 2.5%, 18px)",
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: "#fff",
              }}
            >
              {hora}
            </span>
          </div>
          <div style={{ width: "100%", height: "4px", background: "#006E35", marginTop: "3%", borderRadius: "1px" }} />
        </div>
      </div>
    </div>
  );
}
