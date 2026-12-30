import { z } from "zod";
import corridas from "../../data/corridas-manuais.json";
import type { Scraper } from "./types";

/**
 * Corridas que nenhuma fonte traz (inscrição em site de prefeitura ou página
 * própria). Para incluir uma, acrescente um item em data/corridas-manuais.json.
 * O arquivo vence: o que foi editado no admin é sobrescrito na próxima coleta.
 */
const schema = z.array(
  z.object({
    id: z.string().min(1),
    nome: z.string().min(1),
    data: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    cidade: z.string().min(1),
    uf: z.string().length(2),
    local: z.string().optional(),
    distancias: z.array(z.string()).default([]),
    precoDe: z.number().positive().optional(),
    precoAte: z.number().positive().optional(),
    organizador: z.string().optional(),
    link: z.string().url(),
  })
);

export const manualScraper: Scraper = {
  name: "Cadastro manual",

  async run({ state }) {
    return schema
      .parse(corridas)
      .filter((c) => !state || c.uf === state.toUpperCase())
      .map((c) => {
        const [ano, mes, dia] = c.data.split("-").map(Number);
        return {
          externalId: c.id,
          name: c.nome,
          date: new Date(ano, mes - 1, dia, 7),
          state: c.uf,
          city: c.cidade,
          location: c.local,
          distances: c.distancias,
          priceFrom: c.precoDe,
          priceTo: c.precoAte,
          organizer: c.organizador,
          registrationUrl: c.link,
        };
      });
  },
};
