import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Copy the URL",
    text: "Copy the link of the video or media from a supported platform.",
  },
  {
    title: "Paste the URL",
    text: "Paste the copied URL into the Vidspry downloader.",
  },
  {
    title: "Download",
    text: "Generate the available options and download the media file you need.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="border-y border-line bg-well py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <SectionHeading eyebrow="How it works" title="How It Works" description="Three simple steps from link to file." />
        </Reveal>

        <Reveal as="ol" className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {/* Connector: runs through the step markers on desktop and draws in on scroll. */}
          <li aria-hidden="true" className="absolute left-7 right-7 top-7 hidden h-px bg-line md:block">
            <span className="rail-fill block h-full bg-gold" />
          </li>

          {steps.map((step, index) => (
            <li key={step.title} className="relative flex gap-5 md:block">
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong bg-well font-mono text-sm text-gold">
                0{index + 1}
              </span>
              <div className="md:mt-7">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-paper">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-7 text-mute">{step.text}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
