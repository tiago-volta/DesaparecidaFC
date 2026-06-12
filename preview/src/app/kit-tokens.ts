/** Cores do novo equipamento 25/26 — branco + Pantone 349C */
export const KIT = {
  verde: "#046A38",
  verdeEscuro: "#0a4d28",
  branco: "#ffffff",
  preto: "#111111",
  offWhite: "#f7f7f5",
} as const;

export function epocaCurta(epoca: string) {
  const parts = epoca.split("/");
  if (parts.length === 2) {
    return `${parts[0].slice(-2)}/${parts[1].slice(-2)}`;
  }
  return epoca;
}
