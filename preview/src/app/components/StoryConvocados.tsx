interface Player {
  numero: string;
  nome: string;
}

interface StoryConvocadosProps {
  jornada: string;
  season: string;
  local: string;
  hora: string;
  players: Player[];
  homeLogo?: string;
}

export function StoryConvocados({ jornada, season, local, hora, players, homeLogo }: StoryConvocadosProps) {
  const half = Math.ceil(players.length / 2);
  const col1 = players.slice(0, half);
  const col2 = players.slice(half);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#004D24",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        padding: "8% 7%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG texture dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}
      />
      {/* Accent line left */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "5px",
          background: "#006E35",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "5%" }}>
          <div>
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(36px, 10%, 80px)",
                color: "#ffffff",
                textTransform: "uppercase",
                lineHeight: 0.9,
                letterSpacing: "-0.01em",
              }}
            >
              CONVO
            </div>
            <div
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(36px, 10%, 80px)",
                color: "#4ADE80",
                textTransform: "uppercase",
                lineHeight: 0.9,
                letterSpacing: "-0.01em",
              }}
            >
              CADOS
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
            <div
              style={{
                width: "clamp(40px, 9%, 65px)",
                height: "clamp(40px, 9%, 65px)",
                borderRadius: "8px",
                background: "rgba(255,255,255,0.1)",
                border: "2px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {homeLogo ? (
                <img src={homeLogo} alt="Logo" style={{ width: "85%", height: "85%", objectFit: "contain" }} />
              ) : (
                <span style={{ color: "#fff", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(8px, 1.8%, 13px)" }}>DFC</span>
              )}
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(8px, 1.6%, 11px)", fontWeight: 700, letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
                {jornada}
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(8px, 1.6%, 11px)", fontWeight: 700, letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
                {season}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.18)", marginBottom: "4%" }} />

        {/* Players grid */}
        <div style={{ flex: 1, display: "flex", gap: "6%" }}>
          {[col1, col2].map((col, ci) => (
            <div key={ci} style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0" }}>
              {col.map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "clamp(8px, 2%, 14px)",
                    padding: "clamp(7px, 1.8%, 13px) 0",
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "clamp(10px, 2.2%, 16px)",
                      fontWeight: 700,
                      color: "#4ADE80",
                      minWidth: "clamp(18px, 4%, 28px)",
                    }}
                  >
                    {p.numero}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "clamp(11px, 2.5%, 18px)",
                      fontWeight: 800,
                      color: "#ffffff",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.nome}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ marginTop: "4%" }}>
          <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.18)", marginBottom: "3%" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(10px, 2.2%, 16px)",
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
                fontSize: "clamp(10px, 2.2%, 16px)",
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
