import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /method אוחד לתוך /parents (2026-12-21, בתיאום עם סשן ה-SEO)
      { source: "/method", destination: "/parents", permanent: true },
    ];
  },
};

export default nextConfig;
