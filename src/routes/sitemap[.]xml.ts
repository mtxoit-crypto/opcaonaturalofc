import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { isWithdrawnProduct } from "@/lib/catalog-exclusions";
import { SITE_ORIGIN } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/produtos", changefreq: "weekly", priority: "0.9" },
          { path: "/kits", changefreq: "weekly", priority: "0.8" },
          { path: "/nossa-historia", changefreq: "monthly", priority: "0.4" },
          { path: "/privacidade", changefreq: "yearly", priority: "0.3" },
          { path: "/termos", changefreq: "yearly", priority: "0.3" },
          { path: "/trocas", changefreq: "yearly", priority: "0.3" },
          { path: "/entrega", changefreq: "yearly", priority: "0.3" },
        ];

        const { data } = await supabase
          .from("products")
          .select("slug,is_active")
          .order("sort_order", { ascending: true });

        for (const p of data ?? []) {
          if (p.is_active && !isWithdrawnProduct(p.slug)) {
            entries.push({ path: `/produtos/${p.slug}`, changefreq: "weekly", priority: "0.7" });
          }
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${SITE_ORIGIN}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
