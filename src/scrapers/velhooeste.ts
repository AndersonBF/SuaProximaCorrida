import type { Scraper, ScrapedRace } from "./types";

/**
 * Calendário da Velho Oeste Eventos (Cascavel/PR). O site é uma SPA e as provas
 * vêm embutidas no JavaScript, como objetos `{id,name,start,city,kind,...}`.
 * Só entram os de `kind:"corrida"` (o calendário também tem ciclismo e triathlon).
 */
const HOST = "https://www.velhooesteeventos.com";
const SIGNUP = "https://inscricoes.velhooesteeventos.com";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

async function text(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return res.text();
}

const field = (obj: string, key: string) =>
  obj.match(new RegExp(`[{,]${key}:"([^"]*)"`))?.[1];

export function parseBundle(js: string, today: Date): ScrapedRace[] {
  const objects = js.match(/\{id:"[^"]+",[^{}]*\}/g) ?? [];

  // a lista de inscrições traz a cidade de provas sem cidade no calendário
  const cityBySlug = new Map<string, string>();
  for (const o of objects) {
    const slug = field(o, "slug");
    const city = field(o, "city");
    if (slug && city) cityBySlug.set(slug, city);
  }

  const out = new Map<string, ScrapedRace>();
  for (const o of objects) {
    if (field(o, "kind") !== "corrida") continue;
    const id = field(o, "id")!;
    const name = field(o, "name");
    const start = field(o, "start")?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!name || !start) continue; // datas a confirmar ficam de fora

    const [, y, m, d] = start;
    const date = new Date(Number(y), Number(m) - 1, Number(d), 7);
    if (date < today) continue;

    const slug = field(o, "platformSlug");
    const city = field(o, "city") ?? (slug ? cityBySlug.get(slug) : undefined);
    if (!city) {
      console.warn(`[velhooeste] sem cidade, ignorada: ${name} (${start[0]})`);
      continue;
    }

    const distance = field(o, "distance");
    const url = slug ? `${SIGNUP}/${slug}` : `${HOST}/calendario?temporada=${y}`;
    out.set(`${id}-${y}`, {
      externalId: `${id}-${y}`,
      name,
      date,
      state: "PR",
      city,
      distances: distance ? [distance.replace(/\s+/g, "")] : [],
      organizer: "Velho Oeste Eventos",
      registrationUrl: url,
      sourceUrl: url,
      source: "Velho Oeste",
    });
  }
  return Array.from(out.values());
}

export const velhoOesteScraper: Scraper = {
  name: "Velho Oeste",

  async run({ state }) {
    if (state && state.toUpperCase() !== "PR") return [];
    try {
      const page = await text(`${HOST}/calendario`);
      const bundle = page.match(/src="(\/assets\/index-[^"]+\.js)"/)?.[1];
      if (!bundle) throw new Error("script do calendário não encontrado");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return parseBundle(await text(HOST + bundle), today);
    } catch (err) {
      console.warn("[velhooeste] falha:", (err as Error).message);
      return [];
    }
  },
};
