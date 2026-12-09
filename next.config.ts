import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/*": ["./data/catalog/snapshot.json.gz"] },
  redirects() {
    // Releases was retired on 2026-12-02; Discover sorts and filters by year instead.
    return [
      { source: "/releases", destination: "/discover", permanent: true },
      { source: "/charts", destination: "/discover", permanent: true },
    ];
  },
  headers() {
    // Inline scripts/styles are required by Next's cached server-rendered shell.
    // Keep this compatible with static rendering; do not pretend it is a nonce CSP.
    const csp = [
      "default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'",
      "form-action 'self'", "img-src 'self' data: blob:", "font-src 'self'",
      "style-src 'self' 'unsafe-inline'", "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
      "connect-src 'self'" + (process.env.NODE_ENV === "development" ? " ws: wss:" : ""),
      "worker-src 'self' blob:", ...(process.env.NODE_ENV === "production" ? ["upgrade-insecure-requests"] : []),
    ].join("; ");
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=()" },
    ] }, { source: "/images/catalog/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }, { source: "/reset-password", headers: [{ key: "Referrer-Policy", value: "no-referrer" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  experimental: {
    // Vercel restores .next/cache, and Turbopack's saved build state served
    // stale compiled CSS from @tailwindcss/turbopack twice (2026-12-09).
    // Compile every production build fresh instead.
    turbopackFileSystemCacheForBuild: false,
  },
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  // Lets the end-to-end server run beside a normal dev server.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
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
