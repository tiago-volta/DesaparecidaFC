export type FormResult = "V" | "E" | "D" | "-";
export type ZonaQualificacao = "qualify" | "wildcard";

export interface ClassificacaoEquipa {
  posicao: number;
  nome: string;
  slug?: string;
  pts: number;
  pj: number;
  v: number;
  e: number;
  d: number;
  gm: number;
  gc: number;
  form: FormResult[];
  posDelta?: number;
  zona?: ZonaQualificacao;
  destaque?: boolean;
}

export interface ClassificacaoData {
  grupo: string;
  jornada: number | string;
  epoca: string;
  legenda?: { label: string; tipo: ZonaQualificacao }[];
  equipas: ClassificacaoEquipa[];
}

export function dg(e: ClassificacaoEquipa) {
  return e.gm - e.gc;
}

export function parseClassificacao(raw: string): ClassificacaoData {
  const parsed = JSON.parse(raw) as ClassificacaoData;
  if (!parsed.grupo || !parsed.equipas?.length) {
    throw new Error("JSON inválido: falta grupo ou equipas");
  }
  return normalizeClassificacao(parsed);
}

/** Mantém a ordem/posições do JSON (classificação oficial). */
export function normalizeClassificacao(data: ClassificacaoData): ClassificacaoData {
  return {
    ...data,
    equipas: [...data.equipas].sort((a, b) => a.posicao - b.posicao),
  };
}
