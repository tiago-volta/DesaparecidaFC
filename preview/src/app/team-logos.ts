import escudoDfc from "@assets/club/escudo-transparente.png";
import logoLigaApmf from "@assets/logos/liga-apmf.png";

const logoFiles = import.meta.glob<string>("@assets/logos/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

function slugFromLogoPath(path: string) {
  const file = path.split(/[/\\]/).pop() ?? "";
  return file.replace(/\.png$/i, "");
}

const LOGOS_BY_SLUG: Record<string, string> = {
  "desaparecida-fc": escudoDfc,
};

for (const [path, url] of Object.entries(logoFiles)) {
  const slug = slugFromLogoPath(path);
  if (slug && slug !== "liga-apmf") {
    LOGOS_BY_SLUG[slug] = url;
  }
}

/** Aliases — nomes/slugs alternativos que apontam ao mesmo ficheiro. */
const SLUG_ALIASES: Record<string, string> = {
  "blue-army-fc": "blue-army",
  "blue-army-football-club": "blue-army",
  "g-d-u-al-espadal": "gdu-al-espadal",
  "mocidade-sangemil-s-a": "mocidade-sangemil",
  "msgac": "mocidade-sangemil",
  "squadra-04": "squadrazzurra-04",
  "squadrazzurra": "squadrazzurra-04",
  "beltic-fc": "beltic-futebol-clube",
  "celtic-fc": "beltic-futebol-clube",
  "celtic-futebol-clube": "beltic-futebol-clube",
  "duas-ilhas": "fc-duas-ilhas",
  "g-d-c-s-santo-eugenio": "gdcs-santo-eugenio",
  "maestros-f-f-c": "maestros-ffc",
  "mar-e-pinhal": "mar-e-pinhal-fc",
  "finino-fc": "fino-fc",
  "rodelo-fc": "rodolelo-fc",
  "rodelo": "rodolelo-fc",
};

export { logoLigaApmf };

export function slugEquipa(nome: string) {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\./g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function logoEquipa(slug: string | undefined, nome: string): string | undefined {
  const candidates = [slug, slug && SLUG_ALIASES[slug], slugEquipa(nome)].filter(Boolean) as string[];

  for (const key of candidates) {
    const alias = SLUG_ALIASES[key];
    if (alias && LOGOS_BY_SLUG[alias]) return LOGOS_BY_SLUG[alias];
    if (LOGOS_BY_SLUG[key]) return LOGOS_BY_SLUG[key];
  }

  return undefined;
}

export function logoAdversario(nome: string) {
  return logoEquipa(undefined, nome);
}

export function iniciaisEquipa(nome: string) {
  return nome
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}
