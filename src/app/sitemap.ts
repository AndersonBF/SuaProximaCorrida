import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic"; // as corridas mudam a cada coleta

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "",
    "/perto",
    "/resultados",
    "/treinos",
    "/assessorias",
    "/contato",
    "/privacidade",
  ].map((path) => ({ url: `${base}${path}` }));

  const races = await prisma.race.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true, updatedAt: true },
    orderBy: { date: "desc" },
    take: 5000,
  });

  return [
    ...pages,
    ...races.map((r) => ({ url: `${base}/corrida/${r.slug}`, lastModified: r.updatedAt })),
  ];
}
