import Link from "next/link";
import { Github } from "lucide-react";
import { Logo } from "./Logo";
import { platforms } from "@/lib/platforms";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-deep">
      <div className="wrap py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" className="press inline-flex items-center gap-2.5">
              <Logo size={28} />
              <span className="text-lg font-semibold tracking-[-0.02em] text-paper">Vidspry</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-mute">
              An online video and audio downloader for supported public media links.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            <FooterLinks
              title="Platforms"
              links={platforms.map((platform) => ({ label: `${platform.name} Downloader`, href: `/${platform.slug}` }))}
            />
            <FooterLinks
              title="Information"
              links={[
                { label: "Guides", href: "/guides" },
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ]}
            />
            <FooterLinks
              title="Legal"
              links={[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Copyright / DMCA", href: "/copyright" },
                { label: "Disclaimer", href: "/disclaimer" },
              ]}
            />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Vidspry. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-paper"
            >
              Built by Muhammad Ali Ahmad
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vidspry on GitHub"
              className="transition-colors hover:text-paper"
            >
              <Github size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="eyebrow mb-4 text-paper/60">{title}</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group relative inline-block text-sm text-mute transition-colors hover:text-paper"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out-expo group-hover:scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
