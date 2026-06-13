import escudoDefault from "@assets/club/escudo-transparente.png";
import { logoLigaApmf, logoEquipa, iniciaisEquipa } from "../classificacao-assets";
import { KIT, epocaCurta } from "../kit-tokens";
import {
  dg,
  normalizeClassificacao,
  type ClassificacaoData,
  type ClassificacaoEquipa,
  type FormResult,
} from "../classificacao-types";

interface StoryClassificacaoProps {
  data: ClassificacaoData;
  leagueLogo?: string;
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

const colHeader: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "clamp(8px, 1.8%, 12px)",
  fontWeight: 700,
  letterSpacing: "0.1em",
  color: KIT.verde,
  textTransform: "uppercase",
  textAlign: "center",
};

const STORY_GRID =
  "4px clamp(22px, 5.5%, 34px) minmax(0, 1fr) clamp(34px, 8%, 48px) clamp(26px, 6%, 36px) clamp(26px, 6%, 36px) clamp(26px, 6%, 36px) clamp(30px, 7%, 42px) clamp(58px, 14%, 82px)";

function FormBadge({ result }: { result: FormResult }) {
  const styles: Record<FormResult, { bg: string; fg: string }> = {
    V: { bg: KIT.verde, fg: "#fff" },
    E: { bg: "rgba(17,17,17,0.18)", fg: KIT.preto },
    D: { bg: "#C41E3A", fg: "#fff" },
    "-": { bg: "rgba(17,17,17,0.08)", fg: "rgba(17,17,17,0.35)" },
  };
  const { bg, fg } = styles[result];

  return (
    <div
      style={{
        width: "clamp(11px, 2.8%, 16px)",
        height: "clamp(11px, 2.8%, 16px)",
        borderRadius: "50%",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: "clamp(6px, 1.3%, 8px)",
        fontWeight: 800,
        color: fg,
        flexShrink: 0,
      }}
    >
      {result}
    </div>
  );
}

function TeamLogo({ equipa }: { equipa: ClassificacaoEquipa }) {
  const src = logoEquipa(equipa.slug, equipa.nome);

  if (src) {
    return (
      <img
        src={src}
        alt=""
        style={{
          width: "clamp(24px, 6%, 36px)",
          height: "clamp(24px, 6%, 36px)",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />
    );
  }

  return (
    <div
      style={{
        width: "clamp(24px, 6%, 36px)",
        height: "clamp(24px, 6%, 36px)",
        borderRadius: "50%",
        background: "rgba(4,106,56,0.08)",
        border: "1px solid rgba(4,106,56,0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: "clamp(7px, 1.6%, 10px)",
        fontWeight: 800,
        color: "rgba(17,17,17,0.45)",
        flexShrink: 0,
      }}
    >
      {iniciaisEquipa(equipa.nome)}
    </div>
  );
}

function Stat({ value, bold = false }: { value: number | string; bold?: boolean }) {
  return (
    <div
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: bold ? "clamp(13px, 3.2%, 20px)" : "clamp(11px, 2.6%, 16px)",
        fontWeight: bold ? 800 : 700,
        color: bold ? KIT.preto : "rgba(17,17,17,0.5)",
        textAlign: "center",
      }}
    >
      {value}
    </div>
  );
}

function TableRow({ equipa }: { equipa: ClassificacaoEquipa }) {
  const highlight = equipa.destaque;
  const form = [...equipa.form];
  while (form.length < 5) form.push("-");
  const goalDiff = dg(equipa);
  const topThree = equipa.posicao <= 3;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: STORY_GRID,
        alignItems: "center",
        flex: 1,
        minHeight: 0,
        background: highlight ? "rgba(4,106,56,0.12)" : "transparent",
        borderBottom: "1px solid rgba(4,106,56,0.12)",
      }}
    >
      <div
        style={{
          background: equipa.zona ? KIT.verde : "transparent",
          alignSelf: "stretch",
        }}
      />
      <div
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: "clamp(12px, 3%, 18px)",
          fontWeight: 800,
          color: topThree ? KIT.verde : "rgba(17,17,17,0.45)",
          textAlign: "center",
        }}
      >
        {equipa.posicao}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "clamp(6px, 1.5%, 10px)",
          minWidth: 0,
          paddingRight: "clamp(4px, 1%, 8px)",
        }}
      >
        <TeamLogo equipa={equipa} />
        <span
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(10px, 2.4%, 15px)",
            fontWeight: highlight ? 800 : 700,
            color: highlight ? KIT.verdeEscuro : KIT.preto,
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {equipa.nome}
        </span>
      </div>
      <Stat value={equipa.pts} bold />
      <Stat value={equipa.v} />
      <Stat value={equipa.e} />
      <Stat value={equipa.d} />
      <Stat value={goalDiff > 0 ? `+${goalDiff}` : goalDiff} bold />
      <div
        style={{
          display: "flex",
          gap: "clamp(1px, 0.35%, 2px)",
          justifyContent: "center",
          paddingLeft: "clamp(6px, 1.5%, 10px)",
        }}
      >
        {form.slice(0, 5).map((f, i) => (
          <FormBadge key={i} result={f} />
        ))}
      </div>
    </div>
  );
}

export function StoryClassificacao({
  data,
  leagueLogo = logoLigaApmf,
  homeLogo = escudoDefault,
}: StoryClassificacaoProps) {
  const equipas = normalizeClassificacao(data).equipas;
  const jornadaLabel = String(data.jornada).toUpperCase().startsWith("JORNADA")
    ? String(data.jornada)
    : `JORNADA ${data.jornada}`;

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
        <div
          style={{
            position: "relative",
            minHeight: "clamp(44px, 11%, 68px)",
            marginBottom: "clamp(12px, 3%, 20px)",
          }}
        >
          <div style={{ position: "absolute", left: 0, top: 0 }}>
            <div style={labelStyle}>{jornadaLabel}</div>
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
              position: "absolute",
              left: "50%",
              top: 0,
              transform: "translateX(-50%)",
              width: "clamp(44px, 11%, 64px)",
              height: "auto",
              objectFit: "contain",
            }}
          />
          <img
            src={leagueLogo}
            alt="Minifootball"
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "clamp(40px, 10%, 56px)",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            padding: "clamp(8px, 2%, 14px) 0",
            marginBottom: "clamp(6px, 1.5%, 10px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "calc(-1 * clamp(18px, 4.5%, 32px))",
              right: "calc(-1 * clamp(18px, 4.5%, 32px))",
              top: "50%",
              transform: "translateY(-50%)",
              height: "clamp(40px, 10%, 64px)",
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
              fontSize: "clamp(28px, 7.5%, 52px)",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              color: KIT.branco,
              textAlign: "center",
            }}
          >
            Classificação
          </div>
        </div>

        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(16px, 4%, 26px)",
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: KIT.preto,
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: "clamp(4px, 1%, 8px)",
          }}
        >
          {data.grupo}
        </div>

        <div
          style={{
            ...labelStyle,
            textAlign: "center",
            marginBottom: "clamp(10px, 2.5%, 16px)",
          }}
        >
          {epocaCurta(data.epoca)}
        </div>

        {data.legenda && data.legenda.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: STORY_GRID,
              marginBottom: "clamp(4px, 1%, 6px)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                gridColumn: "1 / 4",
                display: "flex",
                alignItems: "center",
                gap: 6,
                paddingLeft: "clamp(2px, 0.5%, 4px)",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  background: KIT.verde,
                  borderRadius: 2,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(8px, 1.8%, 11px)",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "rgba(17,17,17,0.45)",
                  textTransform: "uppercase",
                }}
              >
                {data.legenda[0].label}
              </span>
            </div>
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: STORY_GRID,
            alignItems: "center",
            paddingBottom: "clamp(6px, 1.5%, 10px)",
            borderBottom: "2px solid rgba(4,106,56,0.15)",
            flexShrink: 0,
          }}
        >
          <div />
          <div style={colHeader}>#</div>
          <div style={{ ...colHeader, textAlign: "left" }}>Equipa</div>
          <div style={colHeader}>Pts</div>
          <div style={colHeader}>V</div>
          <div style={colHeader}>E</div>
          <div style={colHeader}>D</div>
          <div style={colHeader}>DG</div>
          <div style={colHeader}>Forma</div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
          {equipas.map((eq) => (
            <TableRow key={`${eq.posicao}-${eq.slug ?? eq.nome}`} equipa={eq} />
          ))}
        </div>

        <div
          style={{
            marginTop: "auto",
            paddingTop: "clamp(10px, 2.5%, 16px)",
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
  );
}
