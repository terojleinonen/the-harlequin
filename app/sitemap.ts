import type { MetadataRoute } from "next";
import { getAllRecords } from "@/lib/archive";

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
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const updated = new Date();
  const recordRoutes = getAllRecords().map((record) => `/${record.type}s/${record.id}`);

  return [...primaryRoutes, ...recordRoutes].map((route) => ({
    url: `${origin}${route}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : primaryRoutes.includes(route) ? 0.8 : 0.6,
  }));
}
