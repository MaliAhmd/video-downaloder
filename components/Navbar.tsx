"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Github } from "lucide-react";
import { Logo } from "./Logo";
import { PlatformIcon } from "./PlatformIcon";
import { siteConfig } from "@/lib/site";

interface NavbarProps {
  platformLinks: readonly { key: string; name: string; slug: string }[];
}

const links = [
  { label: "Home", href: "/" },
  { label: "Platforms", href: "/#platforms" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar({ platformLinks }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Remember which page the menu was opened on, so navigating closes it
  // without needing an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape while the sheet is open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenedOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const close = () => setOpenedOn(null);
  const stagger = (index: number): CSSProperties => ({ "--i": index }) as CSSProperties;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled || isOpen
            ? "border-line bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-ink/0"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between">
          <Link href="/" onClick={close} className="press group flex items-center gap-2.5">
            <Logo size={30} className="transition-transform duration-500 ease-spring group-hover:rotate-[-6deg]" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-paper">Vidspry</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            <nav aria-label="Primary" className="flex items-center">
              {links.map((link) => {
                const current = link.href === pathname || (link.href === "/guides" && pathname.startsWith("/guides"));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={`group relative px-3.5 py-2 text-sm transition-colors ${
                      current ? "text-paper" : "text-mute hover:text-paper"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-0.5 h-px origin-left bg-gold transition-transform duration-300 ease-out-expo ${
                        current ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vidspry on GitHub"
              className="press ml-2 flex h-9 w-9 items-center justify-center rounded-lg border border-line text-mute hover:border-line-strong hover:text-paper"
            >
              <Github size={16} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="press -mr-2 flex h-11 w-11 items-center justify-center rounded-lg md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpenedOn(isOpen ? null : pathname)}
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-paper transition-all duration-300 ease-out-expo ${
                  isOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-paper transition-all duration-200 ${
                  isOpen ? "scale-x-0 opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-paper transition-all duration-300 ease-out-expo ${
                  isOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen sheet for phones */}
      <div
        id="mobile-navigation"
        inert={!isOpen}
        className={`fixed inset-0 z-40 overflow-y-auto bg-ink pt-16 transition-[opacity,visibility,transform] duration-400 ease-out-expo md:hidden ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="wrap flex min-h-full flex-col pb-10 pt-6">
          <ul>
            {links.map((link, index) => (
              <li
                key={link.href}
                style={stagger(index)}
                className={`border-b border-line transition-[opacity,transform] duration-500 ease-out-expo ${
                  isOpen
                    ? "translate-y-0 opacity-100 delay-[calc(var(--i)*55ms+120ms)]"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className="press flex min-h-16 items-center justify-between text-3xl font-semibold tracking-[-0.03em] text-paper active:text-gold"
                >
                  {link.label}
                  <ArrowUpRight size={22} className="text-mute" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div
            style={stagger(links.length)}
            className={`mt-10 transition-[opacity,transform] duration-500 ease-out-expo ${
              isOpen ? "translate-y-0 opacity-100 delay-[calc(var(--i)*55ms+120ms)]" : "translate-y-3 opacity-0"
            }`}
          >
            <p className="eyebrow mb-4">Downloaders</p>
            <ul className="grid grid-cols-2 gap-2">
              {platformLinks.map((platform) => (
                <li key={platform.key}>
                  <Link
                    href={`/${platform.slug}`}
                    onClick={close}
                    className="press flex h-12 items-center gap-2.5 rounded-lg border border-line bg-surface px-3.5 text-sm text-paper"
                  >
                    <PlatformIcon platform={platform.key} size={16} />
                    {platform.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="press mt-auto flex items-center gap-2 pt-10 text-sm text-mute"
          >
            <Github size={16} aria-hidden="true" />
            Vidspry on GitHub
          </a>
        </nav>
      </div>
    </>
  );
}
