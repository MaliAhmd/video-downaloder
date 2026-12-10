import type { CSSProperties, ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { absoluteUrl } from "@/lib/site";

interface InfoPageProps {
  title: string;
  introduction: string;
  path?: string;
  /** Optional middle breadcrumb level, e.g. Guides. */
  parent?: { label: string; href: string };
  children: ReactNode;
}

export function InfoPage({ title, introduction, path, parent, children }: InfoPageProps) {
  const breadcrumbJsonLd = path
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.label, item: absoluteUrl(parent.href) }] : []),
          { "@type": "ListItem", position: parent ? 3 : 2, name: title, item: absoluteUrl(path) },
        ],
      }
    : null;

  const webpageJsonLd = path
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name: title,
        description: introduction,
        inLanguage: "en",
        isPartOf: { "@id": `${absoluteUrl("/")}#website` },
      }
    : null;

  return (
    <main className="flex-1">
      {breadcrumbJsonLd && <JsonLd data={breadcrumbJsonLd} />}
      {webpageJsonLd && <JsonLd data={webpageJsonLd} />}

      <header className="border-b border-line">
        <div className="wrap pb-12 pt-10 sm:pb-16 sm:pt-16">
          <Breadcrumbs current={title} parent={parent} />
          <h1
            className="rise max-w-3xl text-balance text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-paper"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            {title}
          </h1>
          <p
            className="rise mt-5 max-w-2xl text-pretty text-base leading-7 text-mute sm:text-lg sm:leading-8"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            {introduction}
          </p>
        </div>
      </header>

      <article className="wrap py-14 sm:py-20">
        <div className="prose-shell space-y-12">{children}</div>
      </article>
    </main>
  );
}
