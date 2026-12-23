import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { WRITING } from "@/data/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/research", "/writing", "/cv"].flatMap((p) => [`/zh${p}`, `/en${p}`]);
  return [
    ...[...pages, "/resume.md", "/cv.pdf"].map((path) => ({ url: `${SITE}${path}`, changeFrequency: "monthly" as const })),
    ...WRITING.map((a) => ({ url: `${SITE}/zh/writing/${a.slug}` })),
  ];
}
