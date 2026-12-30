import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api", "/ir/", "/conta", "/minhas-corridas", "/redefinir-senha"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
