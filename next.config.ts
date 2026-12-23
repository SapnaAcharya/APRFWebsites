import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    serverActions: {
      // Uploads in the admin Media library send images of up to 5 MB and PDFs
      // of up to 20 MB (MAX_UPLOAD_BYTES / MAX_PDF_BYTES in
      // src/lib/media/storage.ts). The extra room covers the multipart form
      // overhead. Default would be 1 MB.
      bodySizeLimit: "21mb",
    },
    // The admin proxy (src/proxy.ts) sees /admin requests, including uploads.
    // Let it pass the whole 20 MB PDF through (default: 10 MB).
    proxyClientMaxBodySize: "21mb",
  },
  images: {
    // AVIF first, WebP next: the smallest file each browser understands.
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 85 is used by the large hero photos so they stay sharp.
    qualities: [75, 85],
    // Only these local paths may go through the image optimiser: photos
    // shipped with the site and images uploaded in the admin (served by
    // src/app/media/[file]/route.ts). Query strings are not allowed.
    localPatterns: [
      { pathname: "/images/**", search: "" },
      { pathname: "/media/**", search: "" },
    ],
  },
  async headers() {
    // Files in /public are not cached for long by default. Fonts never change,
    // so they are kept for a year; photos keep a week and refresh quietly.
    return [
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
