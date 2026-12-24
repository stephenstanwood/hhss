import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "www\\.helpsouthsudan\\.org" }],
      destination: "https://helpsouthsudan.org/:path*",
      permanent: true,
    }];
  },
  images: { qualities: [70, 75], imageSizes: [32, 48, 64, 96, 128, 240, 256, 384, 480] },
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
