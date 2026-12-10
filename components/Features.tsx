import Link from "next/link";
import { guides } from "@/lib/guides";
import { platforms } from "@/lib/platforms";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const features = [
  { title: "Multiple Platforms", text: "Use supported links from five popular media platforms." },
  { title: "Video & Audio", text: "Choose from the video and audio options detected for a link." },
  { title: "Browser Based", text: "The workflow runs from a modern web browser." },
  { title: "Mobile Friendly", text: "The interface adapts to phones, tablets, and larger screens." },
  { title: "Simple Interface", text: "One input keeps the process focused and easy to follow." },
  { title: "No App Install", text: "No separate desktop or mobile application is required." },
] as const;

const formats = [
  {
    tag: "MP4",
    title: "MP4 video",
    text: "Video selections are prepared as MP4 files for broad playback compatibility.",
  },
  {
    tag: "MP3",
    title: "MP3 audio",
    text: "Audio-only selections are extracted and prepared as MP3 files.",
  },
  {
    tag: "JPG",
    title: "Photo option",
    text: "A JPG photo option may appear when suitable image metadata is detected for a supported post.",
  },
  {
    tag: "Q",
    title: "Source-dependent quality",
    text: "Resolution choices are generated from the streams available for each URL and can vary by post.",
  },
] as const;

const guide = [
  {
    title: "Online video downloads",
    text: "Submit one supported public media URL and Vidspry displays the compatible video choices detected for that specific post.",
  },
  {
    title: "Audio-only options",
    text: "When the source exposes a suitable audio stream, Vidspry can prepare an MP3 option for offline listening.",
  },
  {
    title: "No separate application",
    text: "The downloader works in a modern browser on mobile and desktop, so there is no extension or standalone app to install.",
  },
] as const;

export function Features() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap space-y-24 sm:space-y-32">
        {/* Why Vidspry: heading pins on the left while the list scrolls */}
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why Vidspry"
              title="Why Use Vidspry?"
              description="A focused downloader built around a straightforward browser workflow."
            />
          </Reveal>

          <ul className="border-t border-line">
            {features.map((feature, index) => (
              <Reveal as="li" key={feature.title} delay={index * 50} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-line py-6">
                <span className="pt-1 font-mono text-xs text-gold">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-paper">{feature.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-7 text-mute">{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Formats: mirrored layout for rhythm */}
        <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <dl className="overflow-hidden rounded-xl border border-line bg-surface">
              {formats.map((format, index) => (
                <div
                  key={format.title}
                  className={`grid grid-cols-[4.5rem_1fr] items-baseline gap-4 p-5 sm:grid-cols-[5.5rem_1fr] sm:p-6 ${
                    index > 0 ? "border-t border-line" : ""
                  }`}
                >
                  <dt className="font-mono text-2xl tracking-tight text-gold sm:text-3xl">{format.tag}</dt>
                  <dd>
                    <h3 className="text-base font-semibold text-paper">{format.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-mute">{format.text}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="order-1 lg:order-2 lg:self-start">
            <SectionHeading
              eyebrow="Formats"
              title="Supported Media and Formats"
              description="Vidspry shows only the options it can detect for the submitted URL; not every source offers every format or quality."
            />
          </Reveal>
        </div>

        {/* Guide: plain columns, no containers */}
        <div>
          <Reveal>
            <SectionHeading
              title="Online Video Downloader for Supported Platforms"
              description="Vidspry provides one straightforward place to inspect public media links and download the formats that are available from the source."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-8">
            {guide.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <h3 className="text-lg font-semibold tracking-[-0.015em] text-paper">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-mute">{item.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <p className="max-w-3xl border-l-2 border-gold pl-5 text-[15px] leading-8 text-mute">
              Available formats and resolutions depend on the submitted post. For source-specific instructions, open the{" "}
              {platforms.map((platform, index) => (
                <span key={platform.key}>
                  {index > 0 && (index === platforms.length - 1 ? ", or " : ", ")}
                  <Link href={`/${platform.slug}`} className="text-link">
                    {platform.name} video downloader
                  </Link>
                </span>
              ))}
              . Only download media you own or are authorized to use.
            </p>
            <p className="mt-6 max-w-3xl pl-5 text-[15px] leading-8 text-mute">
              Need step-by-step help? Read our guides:{" "}
              {guides.map((guide, index) => (
                <span key={guide.slug}>
                  {index > 0 && (index === guides.length - 1 ? ", and " : ", ")}
                  <Link href={`/guides/${guide.slug}`} className="text-link">
                    {guide.title.replace(/^How to /, "").replace(/^./, (c) => c.toLowerCase())}
                  </Link>
                </span>
              ))}
              .
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
