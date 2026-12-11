import type { NextConfig } from "next";

const CANONICAL_HOST = "jptechnologies.co";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  // Keep title/description/canonical/OG tags in <head> for every request.
  // Without this, dynamic routes stream metadata into <body>, which JS-less
  // crawlers and SEO audit tools cannot see.
  htmlLimitedBots: /.*/,
  images: {
    // Cloudflare Workers has no image optimizer in the free plan (Cloudflare
    // Images transformations are billed), so serve the source files as-is.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pinimg.com",
      },
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
      },
    ],
  },
  async redirects() {
    return [
      // One canonical host: apex, no www, no legacy domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: `www.${CANONICAL_HOST}` }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "jptechnology.com" }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.jptechnology.com" }],
        destination: `https://${CANONICAL_HOST}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

// Makes Cloudflare bindings available during `next dev` and hooks the adapter
// into the local development server. No-op during `next build`.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
