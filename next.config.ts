import type { NextConfig } from "next";

/**
 * When the public URL uses `www.`, send the bare domain there permanently so
 * Google sees one site instead of two identical copies.
 */
function bareDomainRedirect() {
  const raw = process.env.NEXT_PUBLIC_APP_URL;
  if (!raw) return [];

  try {
    const { hostname } = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (!hostname.startsWith("www.")) return [];

    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: hostname.replace(/^www\./, "") }],
        destination: `https://${hostname}/:path*`,
        permanent: true,
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    // Cross-fades between routes via React's <ViewTransition>.
    viewTransition: true,
  },
  async redirects() {
    return bareDomainRedirect();
  },
};

export default nextConfig;
