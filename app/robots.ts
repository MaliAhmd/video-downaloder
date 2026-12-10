import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Googlebot needs /_next/ (CSS and JavaScript) to render pages the way visitors
// see them, so only the API is blocked.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
