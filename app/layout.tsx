import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Instrument_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { platforms } from "@/lib/platforms";
import { siteConfig } from "@/lib/site";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#12141A",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Vidspry – Free Online Video & Audio Downloader (MP4, MP3)",
    template: "%s | Vidspry",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: "Muhammad Ali Ahmad", url: siteConfig.authorUrl }],
  creator: "Muhammad Ali Ahmad",
  publisher: siteConfig.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [
      { url: "/vidspry-logo.svg", type: "image/svg+xml" },
      { url: "/vidspry-icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/vidspry-icon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: "Vidspry – Free Online Video & Audio Downloader (MP4, MP3)",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{
      url: siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: "Vidspry online video and audio downloader",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidspry – Free Online Video & Audio Downloader (MP4, MP3)",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

const platformLinks = platforms.map(({ key, name, slug }) => ({ key, name, slug }));

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `js` is added before first paint so scroll-reveal styles only apply when scripts can run.
    <html lang="en" className={`${instrumentSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen bg-ink font-sans text-paper antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar platformLinks={platformLinks} />
          <ViewTransition>{children}</ViewTransition>
          <Footer />
        </div>
      </body>
    </html>
  );
}
