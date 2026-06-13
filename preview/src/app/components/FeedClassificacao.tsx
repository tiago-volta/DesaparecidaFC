import {
  FeedHeader,
  FeedRoot,
  FeedTitle,
} from "../feed-shared";
import { FEED_TYPO } from "../feed-typography";
import { logoLigaApmf, logoEquipa, iniciaisEquipa } from "../classificacao-assets";
import {
  CLASS_COLORS,
  CLASS_GRID,
  CLASS_LAYOUT,
  CLASS_TYPO,
} from "../classificacao-typography";
import { epocaCurta } from "../kit-tokens";
import {
  dg,
  normalizeClassificacao,
  type ClassificacaoData,
  type ClassificacaoEquipa,
  type FormResult,
} from "../classificacao-types";

interface FeedClassificacaoProps {
  data: ClassificacaoData;
  leagueLogo?: string;
}

const colHeader: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: CLASS_TYPO.colHeader,
  fontWeight: 700,
  letterSpacing: "0.12em",
  color: CLASS_COLORS.textHeader,
  textTransform: "uppercase",
  textAlign: "center",
};

function FormBadge({ result }: { result: FormResult }) {
  const styles: Record<FormResult, { bg: string; fg: string }> = {
    V: { bg: CLASS_COLORS.formWin, fg: "#fff" },
    E: { bg: CLASS_COLORS.formDraw, fg: CLASS_COLORS.formDrawText },
    D: { bg: CLASS_COLORS.formLoss, fg: "#fff" },
    "-": { bg: CLASS_COLORS.formEmpty, fg: CLASS_COLORS.formEmptyText },
  };
  const { bg, fg } = styles[result];

  return (
    <div
      style={{
        width: CLASS_TYPO.formSize,
        height: CLASS_TYPO.formSize,
        borderRadius: "50%",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: CLASS_TYPO.form,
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
  const size = CLASS_TYPO.logoSize;

  if (src) {
    return (
      <img
        src={src}
        alt=""
        style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "rgba(4,106,56,0.08)",
        border: `1px solid ${CLASS_COLORS.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 13,
        fontWeight: 800,
        color: CLASS_COLORS.textMuted,
        flexShrink: 0,
      }}
    >
      {iniciaisEquipa(equipa.nome)}
    </div>
  );
}

function statCell(value: number | string, bold = false) {
  return (
    <div
      style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: bold ? CLASS_TYPO.statPts : CLASS_TYPO.stat,
        fontWeight: bold ? 800 : 700,
        color: bold ? CLASS_COLORS.text : CLASS_COLORS.textMuted,
        textAlign: "center",
      }}
    >
      {value}
    </div>
  );
}

function TableRow({ equipa, alt }: { equipa: ClassificacaoEquipa; alt: boolean }) {
  const highlight = equipa.destaque;
  const form = [...equipa.form];
  while (form.length < 5) form.push("-");
  const goalDiff = dg(equipa);
  const topThree = equipa.posicao <= 3;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: CLASS_GRID,
        alignItems: "center",
        flex: 1,
        minHeight: 0,
        background: highlight ? CLASS_COLORS.rowHighlight : alt ? CLASS_COLORS.rowAlt : CLASS_COLORS.row,
        borderBottom: `1px solid ${CLASS_COLORS.border}`,
      }}
    >
      <div
        style={{
          background: equipa.zona ? CLASS_COLORS.qualifyBar : "transparent",
          alignSelf: "stretch",
        }}
      />
      <div
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: CLASS_TYPO.rank,
          fontWeight: 800,
          color: topThree ? CLASS_COLORS.rankTop : CLASS_COLORS.textMuted,
          textAlign: "center",
        }}
      >
        {equipa.posicao}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0, paddingRight: 12 }}>
        <TeamLogo equipa={equipa} />
        <span
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: CLASS_TYPO.teamName,
            fontWeight: highlight ? 800 : 700,
            color: highlight ? CLASS_COLORS.textHighlight : CLASS_COLORS.text,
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
      {statCell(equipa.pts, true)}
      {statCell(equipa.v)}
      {statCell(equipa.e)}
      {statCell(equipa.d)}
      {statCell(goalDiff > 0 ? `+${goalDiff}` : goalDiff, true)}
      <div style={{ display: "flex", gap: 4, justifyContent: "center", paddingLeft: 10 }}>
        {form.slice(0, 5).map((f, i) => (
          <FormBadge key={i} result={f} />
        ))}
      </div>
    </div>
  );
}

export function FeedClassificacao({ data, leagueLogo = logoLigaApmf }: FeedClassificacaoProps) {
  const equipas = normalizeClassificacao(data).equipas;
  const jornadaLabel = String(data.jornada).toUpperCase().startsWith("JORNADA")
    ? String(data.jornada)
    : `JORNADA ${data.jornada}`;

  return (
    <FeedRoot>
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: `${CLASS_LAYOUT.padTop}px ${CLASS_LAYOUT.padX}px ${CLASS_LAYOUT.padBottom}px`,
          boxSizing: "border-box",
        }}
      >
        <FeedHeader
          jornada={jornadaLabel}
          center={epocaCurta(data.epoca)}
          leagueLogo={leagueLogo}
          metaFontSize={FEED_TYPO.headerMeta}
          leagueLogoSize={FEED_TYPO.leagueLogo}
        />

        <div style={{ marginTop: 36, marginBottom: 8 }}>
          <FeedTitle size={CLASS_TYPO.title}>Classificação</FeedTitle>
        </div>

        <div
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: CLASS_TYPO.grupo,
            fontWeight: 800,
            letterSpacing: "0.04em",
            color: CLASS_COLORS.text,
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {data.grupo}
        </div>

        {data.legenda && data.legenda.length > 0 && (
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 16 }}>
            {data.legenda.map((item) => (
              <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    background: CLASS_COLORS.qualifyBar,
                    borderRadius: 2,
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: CLASS_TYPO.legend,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: CLASS_COLORS.textMuted,
                    textTransform: "uppercase",
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: CLASS_GRID,
            alignItems: "center",
            paddingBottom: 12,
            borderBottom: `2px solid ${CLASS_COLORS.border}`,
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
          {equipas.map((eq, i) => (
            <TableRow key={`${eq.posicao}-${eq.slug ?? eq.nome}`} equipa={eq} alt={i % 2 === 1} />
          ))}
        </div>
      </div>
    </FeedRoot>
  );
}
