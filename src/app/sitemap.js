import { SITE } from "@/lib/site";

// Solo paginas publicas; el panel admin no se indexa
export default function sitemap() {
  const pages = ["", "/privacidad", "/terminos", "/desregistro", "/soporte"];
  return pages.map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date("2026-12-08"),
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.6,
  }));
}
