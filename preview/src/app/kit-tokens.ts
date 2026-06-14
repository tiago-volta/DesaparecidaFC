/**
 * Cores do kit 25/26 — fonte canónica: config/brand.json + DESIGN.md
 * KIT.verde = verde-kit (#046A38) · KIT.verdeEscuro = verde-marca (#0a4d28)
 */
export const KIT = {
  verde: "#046A38",
  verdeEscuro: "#0a4d28",
  branco: "#ffffff",
  preto: "#111111",
  offWhite: "#f4f3ee",
} as const;

export function epocaCurta(epoca: string) {
  const parts = epoca.split("/");
  if (parts.length === 2) {
    return `${parts[0].slice(-2)}/${parts[1].slice(-2)}`;
  }
  return epoca;
}
