import type { NextConfig } from "next";

/** Pages that were folded into the single home page keep working as links. */
const FOLDED: Record<string, string> = { about: "", updates: "", experience: "#work", projects: "#projects" };

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(FOLDED).map(([path, hash]) => ({
      source: `/:locale(zh|en)/${path}`,
      destination: `/:locale${hash}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
