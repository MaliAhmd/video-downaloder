import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/InfoPage";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES_UPDATED, getGuideBySlug, guides } from "@/lib/guides";
import { platforms } from "@/lib/platforms";
import { absoluteUrl, createMetadata, siteConfig } from "@/lib/site";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return createMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const platform = platforms.find((item) => item.key === guide.platform);
  const related = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline: guide.title,
    description: guide.description,
    inLanguage: "en",
    datePublished: GUIDES_UPDATED,
    dateModified: GUIDES_UPDATED,
    mainEntityOfPage: absoluteUrl(path),
    author: { "@type": "Person", name: "Muhammad Ali Ahmad", url: siteConfig.authorUrl },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    image: absoluteUrl(siteConfig.ogImage),
  };

  return (
    <InfoPage
      title={guide.title}
      introduction={guide.introduction}
      path={path}
      parent={{ label: "Guides", href: "/guides" }}
    >
      <JsonLd data={articleJsonLd} />

      {guide.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
          {section.steps && (
            <ol className="list-decimal space-y-2.5 pl-5 marker:font-mono marker:text-gold">
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          )}
          {section.bullets && (
            <ul className="list-disc space-y-2.5 pl-5 marker:text-gold">
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {platform && (
        <div className="callout">
          <p>Ready to try it? Open the {platform.name} downloader and paste your link.</p>
          <Link href={`/${platform.slug}`} className="text-link">
            Open the {platform.title}
          </Link>
        </div>
      )}

      <section>
        <h2>More guides</h2>
        <ul className="space-y-2.5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/guides/${item.slug}`} className="text-link">
                {item.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/guides" className="text-link">
              All guides
            </Link>
          </li>
        </ul>
      </section>
    </InfoPage>
  );
}
