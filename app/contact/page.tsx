import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InfoPage } from "@/components/InfoPage";
import { createMetadata, siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact Vidspry Support & Inquiries",
  description: "Get in touch with the Vidspry team for technical support, feedback, DMCA inquiries, or business questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact Vidspry"
      introduction="Have a question, feedback, or need help with a supported link? Reach out to us through our direct contact channels."
      path="/contact"
    >
      <ul>
        <ContactRow
          title="Direct Email Support"
          description="Send an email to our support team for general inquiries, bug reports, and assistance."
          href="mailto:support@vidspry.site"
          label="support@vidspry.site"
          external
        />
        <ContactRow
          title="Project & Developer Support"
          description="Report technical issues, track fixes, or inspect public repository updates on GitHub."
          href={siteConfig.githubUrl}
          label="Open GitHub Repository"
          external
        />
        <ContactRow
          title="Developer Portfolio"
          description="Visit the creator's portfolio website for direct networking and developer info."
          href={siteConfig.authorUrl}
          label="Visit devaalley.me"
          external
        />
        <ContactRow
          title="DMCA & Copyright"
          description="Review our DMCA policy or email our copyright compliance agent directly at dmca@vidspry.site."
          href="/copyright"
          label="View DMCA Policy"
        />
      </ul>

      <section>
        <h2>Technical Support Guidelines</h2>
        <p>
          To help us resolve link processing issues quickly, please include:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-mute">
          <li>The platform (YouTube, Instagram, TikTok, Facebook, or X) and the exact public URL you attempted to download.</li>
          <li>The error message or symptom displayed (e.g., &quot;Stream extraction failed&quot; or timeout).</li>
          <li>Your operating system (Android, iOS, Windows, macOS) and browser name (Chrome, Safari, Firefox).</li>
        </ul>
        <p className="mt-3 text-xs text-mute">
          <em>Note: Never send passwords, private account credentials, payment information, or confidential media.</em>
        </p>
      </section>
    </InfoPage>
  );
}

function ContactRow({
  title,
  description,
  href,
  label,
  external = false,
}: {
  title: string;
  description: string;
  href: string;
  label: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="text-lg font-semibold tracking-[-0.015em] text-paper md:pt-0.5">{title}</span>
      <span className="block">
        <span className="block max-w-xl text-[15px] leading-7 text-mute">{description}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-gold">{label}</span>
      </span>
      <ArrowUpRight
        size={22}
        aria-hidden="true"
        className="hidden text-mute transition-[color,transform] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold md:block"
      />
    </>
  );

  const className =
    "group grid gap-2 border-t border-line py-7 no-underline transition-colors active:bg-surface/60 md:grid-cols-[16rem_1fr_auto] md:gap-10";

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <Link href={href} className={className}>
          {content}
        </Link>
      )}
    </li>
  );
}
