import { useEffect, useRef, useState } from "react";
import { StoryDiaDeJogo } from "./components/StoryDiaDeJogo";
import { StoryConvocados } from "./components/StoryConvocados";
import { StoryPlantelCapa } from "./components/StoryPlantelCapa";
import { StoryJogadorAnuncio } from "./components/StoryJogadorAnuncio";
import { FeedMatchday } from "./components/FeedMatchday";
import { FeedResultado, parseMarcadores } from "./components/FeedResultado";
import { FeedClassificacao } from "./components/FeedClassificacao";
import { StoryClassificacao } from "./components/StoryClassificacao";
import { StoryRecrutamento } from "./components/StoryRecrutamento";
import { FeedCanvas } from "./feed-canvas";
import { logoAdversario, logoLigaApmf } from "./feed-assets";
import { normalizeClassificacao, type ClassificacaoData } from "./classificacao-types";
import { exportPreviewFrame, FEED_EXPORT, STORY_EXPORT } from "./export-frame";
import escudo from "@assets/club/escudo-transparente.png";
import fotoHuddle from "@assets/photos/equipa-huddle.jpeg";
import fotoPlantel from "@assets/photos/plantel-grupo.jpeg";
import fotoBancada from "@assets/photos/bancada.jpeg";
import fotoTiago from "@assets/plantel-anuncio/photos/4-tiago.png";
import plantel from "@data/plantel-2025-2026.json";
import classificacaoExemplo from "@data/exemplo-classificacao-grupo-b.json";

const CLASSIFICACAO_DATA = normalizeClassificacao(classificacaoExemplo as ClassificacaoData);

type Tab =
  | "feed-matchday"
  | "feed-resultado"
  | "feed-classificacao"
  | "story-dia"
  | "story-convocados"
  | "story-classificacao"
  | "plantel-capa"
  | "plantel-jogador"
  | "story-recrutamento";
type PhotoId = "huddle" | "plantel" | "bancada";
type TabGroup = "feed" | "jogo" | "plantel" | "club";

interface Jogador {
  numero: string;
  nome: string;
  posicao?: string;
}

const TABS: { id: Tab; label: string; desc: string; group: TabGroup }[] = [
  { id: "feed-matchday", label: "MATCHDAY", desc: "Post feed pré-jogo · 1080×1350", group: "feed" },
  { id: "feed-resultado", label: "RESULTADO", desc: "Post feed pós-jogo · 1080×1350", group: "feed" },
  { id: "feed-classificacao", label: "CLASS. FEED", desc: "Post feed · fim de época · 1080×1350", group: "feed" },
  { id: "story-dia", label: "DIA DE JOGO", desc: "Story para o dia do jogo", group: "jogo" },
  { id: "story-convocados", label: "CONVOCADOS", desc: "Lista de convocados para story", group: "jogo" },
  { id: "story-classificacao", label: "CLASSIFICAÇÃO", desc: "Story após jornada · stats em data/exemplo-classificacao-grupo-b.json", group: "jogo" },
  { id: "plantel-capa", label: "PLANTEL CAPA", desc: "Abertura da campanha — novo equipamento 25/26", group: "plantel" },
  { id: "plantel-jogador", label: "JOGADOR", desc: "Anúncio individual com foto, número e nome", group: "plantel" },
  { id: "story-recrutamento", label: "RECRUTAMENTO", desc: "Story de recrutamento · guarda-redes", group: "club" },
];

const EXPORT_FILENAMES: Record<Tab, string> = {
  "feed-matchday": "matchday.png",
  "feed-resultado": "resultado.png",
  "feed-classificacao": "classificacao-feed.png",
  "story-dia": "dia-de-jogo.png",
  "story-convocados": "convocados.png",
  "story-classificacao": "classificacao.png",
  "plantel-capa": "plantel-capa.png",
  "plantel-jogador": "jogador.png",
  "story-recrutamento": "recrutamento-guarda-redes.png",
};
const TAB_ACCENT: Record<TabGroup, string> = {
  feed: "#046A38",
  jogo: "#0a4d28",
  plantel: "#046A38",
  club: "#4ADE80",
};

const PHOTOS: { id: PhotoId; label: string; src: string }[] = [
  { id: "huddle", label: "Corporização", src: fotoHuddle },
  { id: "plantel", label: "Plantel", src: fotoPlantel },
  { id: "bancada", label: "Bancada", src: fotoBancada },
];

function plantelToRaw(jogadores: Jogador[]) {
  return jogadores.map((j) => `${j.numero} ${j.nome.toUpperCase()}`).join("\n");
}

function slugNome(nome: string) {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .replace(/\s+/g, "-");
}

const PLANTEL_FOTOS: Record<string, string> = {
  "4-tiago": fotoTiago,
};

function fotoPlantelParaJogador(j: Jogador) {
  return PLANTEL_FOTOS[`${j.numero}-${slugNome(j.nome)}`];
}

export default function App() {
  const [tab, setTab] = useState<Tab>("feed-matchday");
  const [photoId, setPhotoId] = useState<PhotoId>("huddle");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultadoFotoInputRef = useRef<HTMLInputElement>(null);
  const previewFrameRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const [jornada, setJornada] = useState("JORNADA 2");
  const [season, setSeason] = useState(plantel.epoca);
  const [adversario, setAdversario] = useState("OLYMPIQUE DA INVICTA");
  const [hora, setHora] = useState("20:00");
  const [local, setLocal] = useState("D7 PEDROUÇOS");
  const [dia, setDia] = useState("14/06");
  const [golosDfc, setGolosDfc] = useState("5");
  const [golosAdversario, setGolosAdversario] = useState("0");
  const [marcadoresRaw, setMarcadoresRaw] = useState("4 TIAGO 3\n9 JAIME 1\n7 RICARDO 1");
  const [playersRaw, setPlayersRaw] = useState(plantelToRaw(plantel.jogadores));
  const [classificacaoJornada, setClassificacaoJornada] = useState(String(CLASSIFICACAO_DATA.jornada));

  const [jogadorIdx, setJogadorIdx] = useState(
    plantel.jogadores.findIndex((j) => j.numero === "4") >= 0
      ? plantel.jogadores.findIndex((j) => j.numero === "4")
      : 0
  );
  const [jogadorFotoUpload, setJogadorFotoUpload] = useState<string | undefined>();
  const [resultadoFotoUpload, setResultadoFotoUpload] = useState<string | undefined>();
  const [posicaoOverrides, setPosicaoOverrides] = useState<Record<string, string>>({});

  const [recrutamentoHeadline, setRecrutamentoHeadline] = useState("PROCURAMOS");
  const [recrutamentoPosicao, setRecrutamentoPosicao] = useState("GUARDA-REDES");
  const [recrutamentoContacto, setRecrutamentoContacto] = useState("@desaparecidafc");

  const selectedJogador = plantel.jogadores[jogadorIdx] ?? plantel.jogadores[0];
  const jogadorKey = selectedJogador
    ? `${selectedJogador.numero}-${slugNome(selectedJogador.nome)}`
    : "";
  const jogadorPosicao =
    posicaoOverrides[jogadorKey] ?? selectedJogador?.posicao ?? "";
  const jogadorFoto = jogadorFotoUpload ?? fotoPlantelParaJogador(selectedJogador);
  const selectedPhoto = PHOTOS.find((p) => p.id === photoId)?.src ?? fotoHuddle;
  const resultadoFoto = resultadoFotoUpload ?? selectedPhoto;

  useEffect(() => {
    return () => {
      if (jogadorFotoUpload?.startsWith("blob:")) URL.revokeObjectURL(jogadorFotoUpload);
    };
  }, [jogadorFotoUpload]);

  useEffect(() => {
    return () => {
      if (resultadoFotoUpload?.startsWith("blob:")) URL.revokeObjectURL(resultadoFotoUpload);
    };
  }, [resultadoFotoUpload]);

  const players = playersRaw
    .split("\n")
    .filter((l) => l.trim())
    .map((line) => {
      const parts = line.trim().split(/\s+/);
      return { numero: parts[0] || "", nome: parts.slice(1).join(" ") };
    });

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "6px",
    color: "#fff",
    padding: "8px 12px",
    fontSize: "13px",
    fontFamily: "'Inter', sans-serif",
    width: "100%",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.14em",
    color: "rgba(255,255,255,0.4)",
    textTransform: "uppercase",
    marginBottom: "4px",
    display: "block",
  };

  function handleFotoUpload(file: File | undefined) {
    if (!file) return;
    setJogadorFotoUpload((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }

  function handleResultadoFotoUpload(file: File | undefined) {
    if (!file) return;
    setResultadoFotoUpload((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }

  const fotoEsperada = selectedJogador
    ? `${selectedJogador.numero}-${slugNome(selectedJogador.nome)}.jpg`
    : "";

  const isFeed =
    tab === "feed-matchday" || tab === "feed-resultado" || tab === "feed-classificacao";

  const storyClassificacaoData: ClassificacaoData = {
    ...CLASSIFICACAO_DATA,
    jornada: classificacaoJornada,
  };

  const marcadores = parseMarcadores(marcadoresRaw);
  const awayLogo = logoAdversario(adversario);

  async function handleExport() {
    const frame = previewFrameRef.current;
    if (!frame || exporting) return;

    const exportSize = isFeed ? FEED_EXPORT : STORY_EXPORT;
    let filename = EXPORT_FILENAMES[tab];
    if (tab === "plantel-jogador" && selectedJogador) {
      filename = `jogador-${selectedJogador.numero}-${slugNome(selectedJogador.nome)}.png`;
    }

    setExporting(true);
    try {
      await exportPreviewFrame(frame, exportSize.width, exportSize.height, filename);
    } catch (err) {
      console.error(err);
      window.alert("Não foi possível exportar. Tenta outra vez.");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0f0d",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "#046A38",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "11px" }}>DFC</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: 700, letterSpacing: "0.1em", color: "#fff", textTransform: "uppercase" }}>
              DESAPARECIDA FC
            </div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>
              Preview feed + stories · equipamento branco/verde 25/26
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0", flexWrap: "wrap" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "12px 14px",
                borderBottom: tab === t.id ? `2px solid ${TAB_ACCENT[t.group]}` : "2px solid transparent",
              }}
            >
              <span
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: tab === t.id ? "#fff" : "rgba(255,255,255,0.45)",
                  textTransform: "uppercase",
                }}
              >
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px", overflow: "auto" }}>
          <div
            ref={previewFrameRef}
            data-preview-frame
            style={{
              position: "relative",
              aspectRatio: isFeed ? "4 / 5" : "9 / 16",
              maxHeight: "calc(100vh - 120px)",
              maxWidth: isFeed
                ? "calc((100vh - 120px) * 4 / 5)"
                : "calc((100vh - 120px) * 9 / 16)",
              width: "100%",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            {tab === "feed-matchday" && (
              <FeedCanvas>
                <FeedMatchday
                  jornada={jornada}
                  season={season}
                  adversario={adversario}
                  dia={dia}
                  hora={hora}
                  local={local}
                  homeLogo={escudo}
                  awayLogo={awayLogo}
                  leagueLogo={logoLigaApmf}
                />
              </FeedCanvas>
            )}
            {tab === "story-classificacao" && (
              <StoryClassificacao data={storyClassificacaoData} leagueLogo={logoLigaApmf} homeLogo={escudo} />
            )}
            {tab === "feed-classificacao" && (
              <FeedCanvas>
                <FeedClassificacao data={CLASSIFICACAO_DATA} leagueLogo={logoLigaApmf} />
              </FeedCanvas>
            )}
            {tab === "feed-resultado" && (
              <FeedCanvas>
                <FeedResultado
                  jornada={jornada}
                  season={season}
                  adversario={adversario}
                  golosDfc={Number(golosDfc) || 0}
                  golosAdversario={Number(golosAdversario) || 0}
                  marcadores={marcadores}
                  fotoJogo={resultadoFoto}
                  homeLogo={escudo}
                  awayLogo={awayLogo}
                  leagueLogo={logoLigaApmf}
                />
              </FeedCanvas>
            )}
            {tab === "story-dia" && (
              <StoryDiaDeJogo
                jornada={jornada}
                season={season}
                hora={hora}
                adversario={adversario}
                local={local}
                bgPhoto={selectedPhoto}
                homeLogo={escudo}
              />
            )}
            {tab === "story-convocados" && (
              <StoryConvocados
                jornada={jornada}
                season={season}
                local={local}
                hora={hora}
                adversario={adversario}
                players={players}
                homeLogo={escudo}
              />
            )}
            {tab === "plantel-capa" && <StoryPlantelCapa epoca={season} escudo={escudo} />}
            {tab === "plantel-jogador" && (
              <StoryJogadorAnuncio
                numero={selectedJogador.numero}
                nome={selectedJogador.nome.toUpperCase()}
                posicao={jogadorPosicao}
                foto={jogadorFoto}
                escudo={escudo}
              />
            )}
            {tab === "story-recrutamento" && (
              <StoryRecrutamento
                epoca={season}
                headlinePrefix={recrutamentoHeadline}
                posicao={recrutamentoPosicao}
                contacto={recrutamentoContacto}
                homeLogo={escudo}
              />
            )}
          </div>
        </div>

        <div
          style={{
            width: "300px",
            flexShrink: 0,
            borderLeft: "1px solid rgba(255,255,255,0.08)",
            background: "#0d1511",
            overflowY: "auto",
            padding: "24px 20px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", color: "#4ADE80", textTransform: "uppercase", marginBottom: "8px" }}>
              {TABS.find((t) => t.id === tab)?.label}
            </div>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", lineHeight: 1.5, marginBottom: "16px" }}>
              {TABS.find((t) => t.id === tab)?.desc}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {tab === "story-classificacao" && (
                <div>
                  <label style={labelStyle}>Jornada</label>
                  <input
                    style={inputStyle}
                    value={classificacaoJornada}
                    onChange={(e) => setClassificacaoJornada(e.target.value)}
                    placeholder="1"
                  />
                </div>
              )}

              {(tab === "feed-matchday" || tab === "feed-resultado") && (
                <>
                  <div>
                    <label style={labelStyle}>Jornada</label>
                    <input style={inputStyle} value={jornada} onChange={(e) => setJornada(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Época</label>
                    <input style={inputStyle} value={season} onChange={(e) => setSeason(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Adversário</label>
                    <input style={inputStyle} value={adversario} onChange={(e) => setAdversario(e.target.value)} />
                  </div>
                </>
              )}

              {tab === "feed-matchday" && (
                <>
                  <div>
                    <label style={labelStyle}>Dia</label>
                    <input style={inputStyle} value={dia} onChange={(e) => setDia(e.target.value)} placeholder="14/06" />
                  </div>
                  <div>
                    <label style={labelStyle}>Hora</label>
                    <input style={inputStyle} value={hora} onChange={(e) => setHora(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Local</label>
                    <input style={inputStyle} value={local} onChange={(e) => setLocal(e.target.value)} />
                  </div>
                </>
              )}

              {tab === "feed-resultado" && (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <div>
                      <label style={labelStyle}>Golos DFC</label>
                      <input style={inputStyle} value={golosDfc} onChange={(e) => setGolosDfc(e.target.value)} />
                    </div>
                    <div>
                      <label style={labelStyle}>Golos adv.</label>
                      <input
                        style={inputStyle}
                        value={golosAdversario}
                        onChange={(e) => setGolosAdversario(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label style={labelStyle}>Foto do jogo</label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {PHOTOS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setPhotoId(p.id);
                            setResultadoFotoUpload(undefined);
                          }}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border:
                              photoId === p.id && !resultadoFotoUpload
                                ? "1px solid #0a4d28"
                                : "1px solid rgba(255,255,255,0.1)",
                            background:
                              photoId === p.id && !resultadoFotoUpload
                                ? "rgba(10,77,40,0.25)"
                                : "rgba(255,255,255,0.05)",
                            color:
                              photoId === p.id && !resultadoFotoUpload
                                ? "#4ADE80"
                                : "rgba(255,255,255,0.5)",
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontWeight: 700,
                            fontSize: "12px",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          {p.label}
                        </button>
                      ))}
                      <input
                        ref={resultadoFotoInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          handleResultadoFotoUpload(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => resultadoFotoInputRef.current?.click()}
                        style={{
                          padding: "8px 12px",
                          borderRadius: "6px",
                          border: resultadoFotoUpload
                            ? "1px solid #0a4d28"
                            : "1px solid rgba(255,255,255,0.1)",
                          background: resultadoFotoUpload
                            ? "rgba(10,77,40,0.25)"
                            : "rgba(255,255,255,0.05)",
                          color: resultadoFotoUpload ? "#4ADE80" : "rgba(255,255,255,0.5)",
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontWeight: 700,
                          fontSize: "12px",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          cursor: "pointer",
                          textAlign: "left",
                        }}
                      >
                        {resultadoFotoUpload ? "Foto carregada ✓" : "Carregar foto do jogo…"}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {(tab === "plantel-capa" || tab === "plantel-jogador" || tab === "story-recrutamento") && (
                <div>
                  <label style={labelStyle}>Época</label>
                  <input style={inputStyle} value={season} onChange={(e) => setSeason(e.target.value)} />
                </div>
              )}

              {tab === "story-recrutamento" && (
                <>
                  <div>
                    <label style={labelStyle}>Título (linha 1)</label>
                    <input
                      style={inputStyle}
                      value={recrutamentoHeadline}
                      onChange={(e) => setRecrutamentoHeadline(e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Posição</label>
                    <input
                      style={inputStyle}
                      value={recrutamentoPosicao}
                      onChange={(e) => setRecrutamentoPosicao(e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Contacto</label>
                    <input
                      style={inputStyle}
                      value={recrutamentoContacto}
                      onChange={(e) => setRecrutamentoContacto(e.target.value)}
                    />
                  </div>
                </>
              )}

              {tab === "plantel-jogador" && (
                <>
                  <div>
                    <label style={labelStyle}>Jogador</label>
                    <select
                      value={jogadorIdx}
                      onChange={(e) => {
                        setJogadorIdx(Number(e.target.value));
                        setJogadorFotoUpload(undefined);
                      }}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      {plantel.jogadores.map((j, i) => (
                        <option key={j.numero} value={i} style={{ background: "#111" }}>
                          {j.numero} — {j.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Posição</label>
                    <input
                      style={inputStyle}
                      list="posicoes-plantel"
                      value={jogadorPosicao}
                      placeholder="Ex: Defesa"
                      onChange={(e) =>
                        setPosicaoOverrides((prev) => ({
                          ...prev,
                          [jogadorKey]: e.target.value,
                        }))
                      }
                    />
                    <datalist id="posicoes-plantel">
                      <option value="Guarda-Redes" />
                      <option value="Defesa" />
                      <option value="Médio" />
                      <option value="Avançado" />
                    </datalist>
                  </div>
                  <div>
                    <label style={labelStyle}>Foto</label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => handleFotoUpload(e.target.files?.[0])}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        ...inputStyle,
                        cursor: "pointer",
                        textAlign: "left",
                        borderColor: "rgba(4, 106, 56, 0.5)",
                        color: "#4ADE80",
                      }}
                    >
                      Carregar foto…
                    </button>
                    <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.3)", marginTop: "6px", lineHeight: 1.5 }}>
                      Guarda como: <code style={{ color: "#4ADE80" }}>{fotoEsperada}</code>
                      <br />
                      em assets/plantel-anuncio/photos/
                    </div>
                  </div>
                </>
              )}

              {(tab === "story-dia" || tab === "story-convocados") && (
                <>
                  <div>
                    <label style={labelStyle}>Jornada</label>
                    <input style={inputStyle} value={jornada} onChange={(e) => setJornada(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Época</label>
                    <input style={inputStyle} value={season} onChange={(e) => setSeason(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Adversário</label>
                    <input style={inputStyle} value={adversario} onChange={(e) => setAdversario(e.target.value)} />
                  </div>
                </>
              )}

              {tab === "story-dia" && (
                <>
                  <div>
                    <label style={labelStyle}>Foto de fundo</label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {PHOTOS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPhotoId(p.id)}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "6px",
                            border: photoId === p.id ? "1px solid #0a4d28" : "1px solid rgba(255,255,255,0.1)",
                            background: photoId === p.id ? "rgba(10,77,40,0.25)" : "rgba(255,255,255,0.05)",
                            color: photoId === p.id ? "#4ADE80" : "rgba(255,255,255,0.5)",
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontWeight: 700,
                            fontSize: "12px",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {(tab === "story-dia" || tab === "story-convocados") && (
                <>
                  <div>
                    <label style={labelStyle}>Hora</label>
                    <input style={inputStyle} value={hora} onChange={(e) => setHora(e.target.value)} />
                  </div>
                  <div>
                    <label style={labelStyle}>Local</label>
                    <input style={inputStyle} value={local} onChange={(e) => setLocal(e.target.value)} />
                  </div>
                </>
              )}
            </div>
          </div>

          {tab === "feed-resultado" && (
            <div>
              <label style={labelStyle}>Marcadores</label>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", marginBottom: "6px", lineHeight: 1.5 }}>
                Uma linha por jogador: <code style={{ color: "#4ADE80" }}>4 TIAGO 3</code>
              </div>
              <textarea
                style={{ ...inputStyle, minHeight: "100px", resize: "vertical", lineHeight: 1.7 }}
                value={marcadoresRaw}
                onChange={(e) => setMarcadoresRaw(e.target.value)}
              />
            </div>
          )}

          {tab === "story-convocados" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <label style={{ ...labelStyle, marginBottom: 0 }}>Convocados</label>
                <button
                  type="button"
                  onClick={() => setPlayersRaw(plantelToRaw(plantel.jogadores))}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#4ADE80",
                    fontSize: "10px",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  Plantel completo
                </button>
              </div>
              <textarea
                style={{ ...inputStyle, minHeight: "220px", resize: "vertical", lineHeight: 1.7 }}
                value={playersRaw}
                onChange={(e) => setPlayersRaw(e.target.value)}
              />
            </div>
          )}

          <div
            style={{
              marginTop: "auto",
              padding: "14px",
              background: "rgba(4, 106, 56, 0.15)",
              border: "1px solid rgba(4, 106, 56, 0.35)",
              borderRadius: "6px",
            }}
          >
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "9px", fontWeight: 700, letterSpacing: "0.16em", color: "#4ADE80", textTransform: "uppercase", marginBottom: "8px" }}>
              Exportar
            </div>
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "6px",
                border: "none",
                cursor: exporting ? "wait" : "pointer",
                background: exporting ? "rgba(4, 106, 56, 0.35)" : "#046A38",
                color: "#fff",
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {exporting ? "A exportar…" : "Descarregar PNG"}
            </button>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", lineHeight: 1.5, marginTop: "8px" }}>
              {isFeed
                ? "1080×1350 · igual ao preview"
                : "1080×1920 · igual ao preview"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
