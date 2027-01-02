import type { NextConfig } from "next";
import { DEFAULT_SITE_URL, LEGACY_VERCEL_HOST, isProductionDeployment } from "./lib/site";
import { MERGED_REDIRECTS } from "./lib/consolidation";

const NOINDEX = { key: "X-Robots-Tag", value: "noindex, nofollow" };

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      // Preview deployments: never indexable.
      ...(isProductionDeployment() ? [] : [{ source: "/:path*", headers: [NOINDEX] }]),
      // Any *.vercel.app hostname (including per-deployment URLs of production builds).
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "(?<vhost>.*\\.vercel\\.app)" }],
        headers: [NOINDEX],
      },
    ];
  },
  async redirects() {
    return [
      // Only the production Vercel alias. Preview hosts do not match.
      {
        source: '/:path*',
        has: [{ type: 'host', value: LEGACY_VERCEL_HOST }],
        destination: `${DEFAULT_SITE_URL}/:path*`,
        permanent: true,
      },
      // statusCode 301 (not permanent:true, which Next.js emits as 308).
      {
        source: '/reviews/eight-sleep-pod-4',
        destination: '/reviews/eight-sleep-pod-6',
        statusCode: 301,
      },
      // Product model updates
      {
        source: '/reviews/oura-ring-gen3',
        destination: '/reviews/oura-ring-4',
        statusCode: 301,
      },
      // 2027 refresh redirects from 2026 slugs
      {
        source: '/blog/best-mouth-tape-2026',
        destination: '/mouth-tape',
        statusCode: 301,
      },
      {
        source: '/blog/sleep-hygiene-2026',
        destination: '/blog/bedtime-routine-uk',
        statusCode: 301,
      },
      {
        source: '/blog/sleep-supplements-stack-2026',
        destination: '/blog/sleep-supplements-stack-2027',
        statusCode: 301,
      },
      {
        source: '/blog/mouth-taping-mistakes-2026',
        destination: '/blog/is-mouth-tape-safe',
        statusCode: 301,
      },
      {
        source: '/blog/sleep-myths-debunked-2026',
        destination: '/blog/sleep-myths-debunked-2027',
        statusCode: 301,
      },
      // 28 Dec 2026 recovery plan: 29 thin/overlapping URLs merged into their stronger page.
      ...Object.entries(MERGED_REDIRECTS).map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301,
      })),
    ];
  },
};

export default nextConfig;
