import logoLigaApmf from "@assets/logos/liga-apmf.png";
import logoOlympique from "@assets/logos/olympique-da-invicta.png";
import rodapeRiscas from "@assets/feed/rodape-riscas.png";

export { logoLigaApmf, logoOlympique, rodapeRiscas };

export function slugAdversario(nome: string) {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .replace(/\s+/g, "-");
}

const ADVERSARIO_LOGOS: Record<string, string> = {
  "olympique-da-invicta": logoOlympique,
};

export function logoAdversario(nome: string) {
  return ADVERSARIO_LOGOS[slugAdversario(nome)];
}
