import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.dariolink.com";
  return ["/zh", "/en", "/resume.md", "/cv.pdf"].map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const }));
}
