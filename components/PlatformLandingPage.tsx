import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { PlatformConfig } from "@/lib/platforms";
import { guides } from "@/lib/guides";
import { platforms } from "@/lib/platforms";
import { absoluteUrl } from "@/lib/site";
import { Breadcrumbs } from "./Breadcrumbs";
import { Downloader } from "./Downloader";
import { FAQ } from "./FAQ";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { PlatformIcon } from "./PlatformIcon";
import { Reveal } from "./Reveal";
import { ResponsibleUse } from "./ResponsibleUse";
import { SectionHeading } from "./SectionHeading";

const platformLinks = platforms.map(({ key, name, slug }) => ({ key, name, slug }));

interface PlatformLandingPageProps {
  platform: PlatformConfig;
}

export function PlatformLandingPage({ platform }: PlatformLandingPageProps) {
  const path = `/${platform.slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: platform.title, item: absoluteUrl(path) },
    ],
  };
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: `${platform.title} Online`,
        description: platform.description,
        inLanguage: "en",
        isPartOf: { "@id": `${absoluteUrl("/")}#website` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${absoluteUrl(path)}#application`,
        name: `Vidspry ${platform.name} Downloader`,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires modern web browser",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "HowTo",
        "@id": `${absoluteUrl(path)}#howto`,
        name: `How to Download Videos from ${platform.name}`,
        description: `Step-by-step instructions to download media from ${platform.name} using Vidspry.`,
        step: platform.instructions.map((stepText, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: `Step ${idx + 1}`,
          text: stepText,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl(path)}#faq`,
        mainEntity: platform.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <main className="flex-1">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={pageJsonLd} />

      <Hero
        title={platform.title}
        description={platform.introduction}
        breadcrumb={<Breadcrumbs current={platform.title} />}
      >
        <Downloader platformLinks={platformLinks} ariaLabel={`${platform.name} downloader`} />
      </Hero>

      {/* Why choose */}
      {platform.features && platform.features.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="wrap">
            <Reveal>
              <SectionHeading
                eyebrow="Why Vidspry"
                title={`Why Choose Vidspry for ${platform.name}`}
                description="Designed for speed, visual fidelity, and hassle-free media extraction on any device."
              />
            </Reveal>

            <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {platform.features.map((feature, index) => (
                <Reveal as="li" key={feature.title} delay={index * 70} className="border-t border-line pt-5">
                  <span className="font-mono text-xs text-gold">0{index + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug tracking-[-0.015em] text-paper">{feature.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-mute">{feature.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Device guides */}
      <section className="border-y border-line bg-well py-20 sm:py-28">
        <div className="wrap">
          <Reveal>
            <SectionHeading
              eyebrow="Step by step"
              title={`How to Download ${platform.name} Videos on Any Device`}
              description="Simple step-by-step instructions whether you are using a mobile phone or computer."
            />
          </Reveal>

          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
            <Reveal className="md:pr-12">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-paper">Mobile (Android &amp; iPhone)</h3>
              <p className="mt-1 text-sm text-mute">No extra apps required</p>
              <ol className="mt-7 space-y-5">
                {platform.mobileInstructions.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_1fr] gap-x-2 text-[15px] leading-7 text-mute">
                    <span className="pt-0.5 font-mono text-sm text-gold">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={100} className="md:pl-12">
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-paper">Desktop (PC, Mac &amp; Linux)</h3>
              <p className="mt-1 text-sm text-mute">Works directly in your browser</p>
              <ol className="mt-7 space-y-5">
                {platform.desktopInstructions.map((step, index) => (
                  <li key={step} className="grid grid-cols-[2rem_1fr] gap-x-2 text-[15px] leading-7 text-mute">
                    <span className="pt-0.5 font-mono text-sm text-gold">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Formats */}
      {platform.formatSpecs && platform.formatSpecs.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="wrap">
            <Reveal>
              <SectionHeading
                eyebrow="Formats"
                title="Supported Formats & Quality Specifications"
                description={`Vidspry detects and extracts the highest possible quality parameters provided by ${platform.name}.`}
              />
            </Reveal>

            <Reveal className="mt-12 overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                    <th scope="col" className="px-5 py-4 font-normal sm:px-6">Format</th>
                    <th scope="col" className="px-5 py-4 font-normal sm:px-6">Resolution / Bitrate</th>
                    <th scope="col" className="px-5 py-4 font-normal sm:px-6">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {platform.formatSpecs.map((spec) => (
                    <tr key={`${spec.format}-${spec.resolution}`} className="transition-colors hover:bg-well">
                      <td className="px-5 py-4 font-medium text-paper sm:px-6">{spec.format}</td>
                      <td className="px-5 py-4 font-mono text-gold sm:px-6">
                        {spec.resolution} {spec.audioBitrate ? `(${spec.audioBitrate})` : ""}
                      </td>
                      <td className="px-5 py-4 leading-6 text-mute sm:px-6">{spec.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      )}

      {/* Supported content + troubleshooting */}
      <section className="border-t border-line py-20 sm:py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading title="Supported Content Types" />
            <ul className="mt-8 border-t border-line">
              {platform.supportedContent.map((item) => (
                <li key={item} className="flex items-start gap-3.5 border-b border-line py-4 text-[15px] leading-7 text-mute">
                  <Check size={17} className="mt-1.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading title={`${platform.name} Troubleshooting`} />
            <div className="mt-8 border-t border-line">
              {platform.troubleshooting.map((item) => (
                <article key={item.title} className="border-b border-line py-5">
                  <h3 className="text-base font-semibold text-paper">{item.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-7 text-mute">{item.text}</p>
                </article>
              ))}
            </div>
            {guides.some((guide) => guide.platform === platform.key) && (
              <p className="mt-6 text-[15px] leading-7 text-mute">
                Want a full walkthrough?{" "}
                {guides
                  .filter((guide) => guide.platform === platform.key)
                  .map((guide, index) => (
                    <span key={guide.slug}>
                      {index > 0 && " · "}
                      <Link href={`/guides/${guide.slug}`} className="text-link">
                        {guide.title}
                      </Link>
                    </span>
                  ))}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <FAQ items={platform.faqs} title={`${platform.name} Downloader Frequently Asked Questions`} />

      {/* Other platforms: hairline grid */}
      <section className="py-20 sm:py-28" aria-labelledby="other-platforms">
        <div className="wrap">
          <Reveal>
            <h2 id="other-platforms" className="text-balance text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-paper sm:text-4xl">
              Explore Other Video Downloaders
            </h2>
          </Reveal>

          <Reveal className="mt-10 overflow-hidden rounded-xl border border-line">
            <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {platforms
                .filter((item) => item.key !== platform.key)
                .map((item) => (
                  <li key={item.key} className="bg-ink">
                    <Link
                      href={`/${item.slug}`}
                      className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-surface active:bg-surface sm:p-6"
                    >
                      <span className="flex items-center justify-between text-mute transition-colors group-hover:text-gold">
                        <PlatformIcon platform={item.key} size={22} />
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                      <span className="text-base font-semibold text-paper">{item.name} Downloader</span>
                      <span className="line-clamp-3 text-sm leading-6 text-mute">{item.cardDescription}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ResponsibleUse />
    </main>
  );
}
