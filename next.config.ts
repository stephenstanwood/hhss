import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www\\.helpsouthsudan\\.org" }],
      destination: "https://helpsouthsudan.org/:path*",
      permanent: true,
    }];
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
