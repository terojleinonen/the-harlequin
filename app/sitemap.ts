import type { MetadataRoute } from "next";
import { getAllRecords } from "@/lib/archive";
import { getSiteUrl } from "@/lib/site-url";

const primaryRoutes = [
  "",
  "/story",
  "/mercy-harbor",
  "/mythology",
  "/archive",
  "/evidence",
  "/dossier",
  "/grand-meridian",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl().origin;
  const updated = new Date();
  const recordRoutes = getAllRecords().map((record) => `/${record.type}s/${record.id}`);

  return [...primaryRoutes, ...recordRoutes].map((route) => ({
    url: `${origin}${route}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : primaryRoutes.includes(route) ? 0.8 : 0.6,
  }));
}
