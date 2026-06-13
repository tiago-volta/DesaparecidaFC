import rodapeRiscas from "@assets/feed/rodape-riscas.png";
import { logoAdversario, logoLigaApmf } from "./team-logos";

export { logoLigaApmf, logoAdversario, rodapeRiscas };

export function slugAdversario(nome: string) {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .replace(/\s+/g, "-");
}
