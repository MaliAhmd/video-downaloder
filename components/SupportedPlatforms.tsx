import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { platforms } from "@/lib/platforms";
import { PlatformIcon } from "./PlatformIcon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function SupportedPlatforms() {
  return (
    <section id="platforms" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <SectionHeading
            eyebrow="Platforms"
            title="Download From Your Favorite Platforms"
            description="Open a focused guide for the platform you are using, with relevant steps and troubleshooting."
          />
        </Reveal>

        <ul className="mt-12 border-t border-line">
          {platforms.map((platform, index) => (
            <Reveal as="li" key={platform.key} delay={index * 70}>
              <Link
                href={`/${platform.slug}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 border-b border-line py-6 transition-colors active:bg-surface/60 sm:gap-x-8 sm:py-8"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mute transition-[color,border-color,background-color,transform] duration-300 group-hover:border-gold group-hover:bg-gold/10 group-hover:text-gold sm:h-14 sm:w-14">
                  <PlatformIcon platform={platform.key} size={22} />
                </span>

                <span className="block min-w-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                  <span className="block text-xl font-semibold tracking-[-0.025em] text-paper sm:text-3xl">
                    {platform.title}
                  </span>
                  <span className="mt-1.5 block max-w-xl text-pretty text-sm leading-6 text-mute sm:text-[15px]">
                    {platform.cardDescription}
                  </span>
                </span>

                <span className="flex items-center gap-2 text-sm text-mute transition-colors group-hover:text-gold">
                  <span className="hidden sm:inline">Open {platform.name} downloader</span>
                  <span className="sr-only sm:hidden">Open {platform.name} downloader</span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
