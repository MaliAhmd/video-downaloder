import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { platforms } from "@/lib/platforms";
import { PlatformIcon } from "@/components/PlatformIcon";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-16 sm:py-24">
      <div className="wrap">
        <p className="rise font-mono text-[clamp(5rem,22vw,12rem)] font-medium leading-none tracking-[-0.06em] text-line-strong">
          404
        </p>

        <h1 className="rise mt-6 text-3xl font-semibold tracking-[-0.035em] text-paper sm:text-5xl" style={{ "--d": "100ms" } as React.CSSProperties}>
          Page Not Found
        </h1>

        <p className="rise mt-4 max-w-xl text-base leading-7 text-mute" style={{ "--d": "180ms" } as React.CSSProperties}>
          The link you followed may be broken or the page may have been moved. Return to the homepage to download videos or choose one of the supported platforms below.
        </p>

        <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "260ms" } as React.CSSProperties}>
          <Link
            href="/"
            className="press inline-flex h-12 items-center gap-2 rounded-lg bg-gold px-6 text-sm font-semibold text-ink hover:bg-gold-hot active:bg-gold-press"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="press inline-flex h-12 items-center rounded-lg border border-line px-6 text-sm font-medium text-paper hover:border-line-strong"
          >
            Report an Issue
          </Link>
        </div>

        <div className="rise mt-16 max-w-3xl" style={{ "--d": "340ms" } as React.CSSProperties}>
          <h2 className="eyebrow mb-4">Supported Downloaders</h2>
          <ul className="border-t border-line">
            {platforms.map((platform) => (
              <li key={platform.key}>
                <Link
                  href={`/${platform.slug}`}
                  className="group flex items-center gap-4 border-b border-line py-4 text-paper transition-colors active:bg-surface/60"
                >
                  <span className="text-mute transition-colors group-hover:text-gold">
                    <PlatformIcon platform={platform.key} size={18} />
                  </span>
                  <span className="flex-1 text-[15px] font-medium transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
                    {platform.name} Downloader
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" className="text-mute transition-colors group-hover:text-gold" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
