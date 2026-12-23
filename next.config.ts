import type { NextConfig } from "next";
import { MOVED } from "./src/data/writing";

/** Pages of earlier versions of the site keep working as links. */
const FOLDED: Record<string, string> = {
  about: "", agent: "", experience: "/cv", projects: "#projects", updates: "/writing", blog: "/writing", fieldnotes: "/writing",
};

const nextConfig: NextConfig = {
  async redirects() {
    const rules = [
      ...Object.entries(FOLDED).map(([path, target]) => [`/:locale(zh|en)/${path}`, `/:locale${target}`]),
      ...MOVED.map((slug) => [`/:locale(zh|en)/fieldnotes/${slug}`, `/zh/writing/${slug}`]),
      ["/:locale(zh|en)/fieldnotes/:slug", "/:locale/writing"],
      ["/en/writing/:slug", "/zh/writing/:slug"],
    ];
    return rules.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
