import type { MetadataRoute } from "next";
import { GUIDES_UPDATED, guides } from "@/lib/guides";
import { platforms } from "@/lib/platforms";
import { absoluteUrl } from "@/lib/site";

// Real dates, not the build time: a sitemap that claims every page changed
// on every deploy teaches crawlers to ignore `lastmod`. Bump the date of a
// route when its content genuinely changes.
const CONTENT_UPDATED = "2026-12-11";
const LEGAL_UPDATED = "2026-11-21";

interface Route {
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Route[] = [
    { path: "/", lastModified: CONTENT_UPDATED, changeFrequency: "weekly", priority: 1 },
    ...platforms.map((platform): Route => ({
      path: `/${platform.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    })),
    { path: "/guides", lastModified: GUIDES_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...guides.map((guide): Route => ({
      path: `/guides/${guide.slug}`,
      lastModified: GUIDES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    { path: "/about", lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy-policy", lastModified: LEGAL_UPDATED, changeFrequency: "monthly", priority: 0.3 },
    { path: "/terms", lastModified: LEGAL_UPDATED, changeFrequency: "monthly", priority: 0.3 },
    { path: "/copyright", lastModified: LEGAL_UPDATED, changeFrequency: "monthly", priority: 0.3 },
    { path: "/disclaimer", lastModified: LEGAL_UPDATED, changeFrequency: "monthly", priority: 0.3 },
  ];

  return routes.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }));
}
