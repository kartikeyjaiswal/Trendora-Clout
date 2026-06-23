import type { MetadataRoute } from "next";

const BASE = "https://trendoraclout.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/discovery", "/onboarding", "/contact"];
  return routes.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
