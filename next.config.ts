import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve next-gen formats; AVIF first, WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images aggressively (1 year).
    minimumCacheTTL: 31536000,
  },
  // Lighter, faster production output.
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
