import { iniciaisEquipa, logoEquipa, logoLigaApmf } from "../team-logos";
import { epocaCurta, KIT } from "../kit-tokens";

export interface GrupoInvernoEquipa {
  nome: string;
  slug?: string;
  destaque?: boolean;
}

export interface GrupoInvernoData {
  competicao: string;
  epoca: string;
  equipas: GrupoInvernoEquipa[];
}

interface FeedGrupoInvernoProps {
  data: GrupoInvernoData;
  homeLogo: string;
}

const headerMeta: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: KIT.preto,
  fontSize: 17,
  lineHeight: 1.25,
};

function TeamLogo({ equipa }: { equipa: GrupoInvernoEquipa }) {
  const src = logoEquipa(equipa.slug, equipa.nome);
  const size = equipa.slug === "mar-e-pinhal-fc" ? 104 : 88;

  if (src) {
    return <img src={src} alt="" style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }} />;
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "rgba(4,106,56,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: 13,
        fontWeight: 800,
        color: "rgba(17,17,17,0.45)",
        flexShrink: 0,
      }}
    >
      {iniciaisEquipa(equipa.nome)}
    </div>
  );
}

function TeamRow({ equipa, index }: { equipa: GrupoInvernoEquipa; index: number }) {
  const highlight = Boolean(equipa.destaque);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
      <div
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 800,
          fontSize: 28,
          color: KIT.verde,
          width: 36,
          flexShrink: 0,
        }}
      >
        {index}
      </div>
      <TeamLogo equipa={equipa} />
      <span
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: highlight ? 800 : 700,
          fontSize: 28,
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          color: highlight ? KIT.verdeEscuro : KIT.preto,
          lineHeight: 1.1,
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {equipa.nome}
      </span>
    </div>
  );
}

function TrophyMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 4h8v3a4 4 0 01-4 4 4 4 0 01-4-4V4z"
        stroke={KIT.preto}
        strokeWidth="1.6"
      />
      <path d="M8 6H6a2 2 0 000 4h2M16 6h2a2 2 0 010 4h-2" stroke={KIT.preto} strokeWidth="1.6" />
      <path d="M12 11v3M9 20h6M12 14c2 0 3 1.2 3 3H9c0-1.8 1-3 3-3z" stroke={KIT.preto} strokeWidth="1.6" />
    </svg>
  );
}

export function FeedGrupoInverno({ data, homeLogo }: FeedGrupoInvernoProps) {
  const left = data.equipas.slice(0, 5);
  const right = data.equipas.slice(5, 10);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: KIT.offWhite,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 420,
          height: 160,
          background: KIT.verde,
          clipPath: "polygon(20% 0, 100% 0, 100% 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 420,
          height: 130,
          background: KIT.verde,
          clipPath: "polygon(0 0, 0 100%, 80% 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "44px 52px 36px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "relative",
            height: 96,
            flexShrink: 0,
            marginBottom: 52,
          }}
        >
          <div
            style={{
              ...headerMeta,
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 26,
              letterSpacing: "0.06em",
              whiteSpace: "nowrap",
            }}
          >
            Desaparecida FC
          </div>
          <img
            src={homeLogo}
            alt="Desaparecida FC"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 92,
              height: "auto",
              objectFit: "contain",
            }}
          />
          <img
            src={logoLigaApmf}
            alt="Minifutebol"
            style={{
              position: "absolute",
              right: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 108,
              height: 108,
              objectFit: "contain",
            }}
          />
        </div>

        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 72,
              lineHeight: 0.92,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: KIT.preto,
            }}
          >
            Grupo
            <br />
            da Proliga
          </div>
          <div style={{ display: "flex", justifyContent: "center", margin: "14px 0 10px" }}>
            <TrophyMark />
          </div>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: "0.16em",
              color: "rgba(17,17,17,0.45)",
            }}
          >
            {epocaCurta(data.epoca)}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            columnGap: 28,
            alignContent: "stretch",
            marginTop: 28,
            minHeight: 0,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {left.map((equipa, i) => (
              <TeamRow key={equipa.slug ?? equipa.nome} equipa={equipa} index={i + 1} />
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {right.map((equipa, i) => (
              <TeamRow key={equipa.slug ?? equipa.nome} equipa={equipa} index={i + 6} />
            ))}
          </div>
        </div>

        <div
          style={{
            flexShrink: 0,
            fontFamily: "'Great Vibes', cursive",
            fontSize: 56,
            color: KIT.verde,
            textAlign: "center",
            lineHeight: 1,
            paddingTop: 48,
          }}
        >
          Vamos Desaparecida
        </div>
      </div>
    </div>
  );
}
