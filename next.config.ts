import type { NextConfig } from "next";

/**
 * Security headers for every response.
 * frame-ancestors allows Prismic's editor to show live previews of the site and nobody else to embed it.
 * A full script/style Content-Security-Policy is deliberately left for the production launch:
 * it needs per-request nonces and testing against the Prismic preview toolbar.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://*.prismic.io; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
