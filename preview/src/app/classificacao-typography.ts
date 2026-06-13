import { KIT } from "./kit-tokens";

/** Tipografia — classificação feed DFC (branco/verde 25/26). */
export const CLASS_TYPO = {
  title: 56,
  grupo: 36,
  colHeader: 15,
  teamName: 24,
  stat: 22,
  statPts: 28,
  rank: 22,
  form: 11,
  logoSize: 48,
  formSize: 22,
  legend: 13,
} as const;

export const CLASS_LAYOUT = {
  padX: 58,
  padTop: 52,
  padBottom: 52,
  qualifyBarWidth: 5,
} as const;

export const CLASS_COLORS = {
  canvas: KIT.offWhite,
  row: "transparent",
  rowAlt: "rgba(4,106,56,0.04)",
  rowHighlight: "rgba(4,106,56,0.12)",
  qualifyBar: KIT.verde,
  text: KIT.preto,
  textHighlight: KIT.verdeEscuro,
  textMuted: "rgba(17,17,17,0.45)",
  textHeader: KIT.verde,
  border: "rgba(4,106,56,0.15)",
  rankTop: KIT.verde,
  formWin: KIT.verde,
  formDraw: "rgba(17,17,17,0.2)",
  formDrawText: KIT.preto,
  formLoss: "#C41E3A",
  formEmpty: "rgba(17,17,17,0.08)",
  formEmptyText: "rgba(17,17,17,0.35)",
} as const;

/** bar | # | equipa | pts | v | e | d | dg | form */
export const CLASS_GRID =
  "5px 48px minmax(0,1fr) 68px 52px 52px 52px 60px 130px";
