import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";
import { PlatformIcon } from "@/components/PlatformIcon";
import { guides } from "@/lib/guides";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Video Downloader Guides for YouTube, TikTok & More",
  description:
    "Practical guides for saving public videos and audio from YouTube, Instagram, TikTok, Facebook and X, with troubleshooting for the most common problems.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <InfoPage
      title="Video Downloader Guides"
      introduction="Short, practical guides for saving public videos and audio from the platforms Vidspry supports, including what works, what does not, and how to fix common problems."
      path="/guides"
    >
      <ul className="border-b border-line">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 border-t border-line py-6 transition-colors active:bg-surface/60 sm:gap-x-8 sm:py-7"
            >
              <span className="text-mute transition-colors group-hover:text-gold">
                <PlatformIcon platform={guide.platform} size={22} />
              </span>
              <span className="block min-w-0">
                <span className="block text-lg font-semibold tracking-[-0.015em] text-paper sm:text-xl">
                  {guide.title}
                </span>
                <span className="mt-1.5 block max-w-2xl text-[15px] leading-7 text-mute">{guide.description}</span>
              </span>
              <ArrowUpRight
                size={20}
                aria-hidden="true"
                className="text-mute transition-[color,transform] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
              />
            </Link>
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}
