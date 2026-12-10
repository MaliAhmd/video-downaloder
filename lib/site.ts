import type { Metadata } from "next";

const deploymentHost =
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  process.env.VERCEL_URL ||
  process.env.RAILWAY_PUBLIC_DOMAIN;

function getSiteUrl() {
  if (!deploymentHost) return "https://www.vidspry.site";

  const value = deploymentHost.startsWith("http")
    ? deploymentHost
    : `https://${deploymentHost}`;

  try {
    return new URL(value).origin;
  } catch {
    return "https://www.vidspry.site";
  }
}

export const siteConfig = {
  name: "Vidspry",
  url: getSiteUrl(),
  description:
    "Free online video downloader for public YouTube, Instagram, TikTok, Facebook and X links. Save videos as MP4 or extract MP3 audio. No app, no sign-up.",
  ogImage: "/vidspry-og.png",
  githubUrl: "https://github.com/MaliAhmd",
  authorUrl: "https://www.devaalley.me/",
  supportEmail: "support@vidspry.site",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[] | string[];
}

export function createMetadata({
  title,
  description,
  path,
  keywords,
}: MetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      images: [{
        url: absoluteUrl(siteConfig.ogImage),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} online video and audio downloader`,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [absoluteUrl(siteConfig.ogImage)],
    },
  };
}
