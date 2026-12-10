import type { CSSProperties, ReactNode } from "react";

interface HeroProps {
  title: string;
  description: string;
  /** Rendered above the heading, e.g. breadcrumbs. */
  breadcrumb?: ReactNode;
  /** The downloader. It lives inside the hero because it is the product. */
  children: ReactNode;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero({ title, description, breadcrumb, children }: HeroProps) {
  const words = title.split(" ");
  const last = words.pop();

  return (
    <header className="border-b border-line">
      <div className="wrap pb-14 pt-10 sm:pb-20 sm:pt-16">
        {breadcrumb}

        <h1
          className="rise max-w-4xl text-balance text-[clamp(2.5rem,7.2vw,5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-paper"
          style={delay(0)}
        >
          {words.join(" ")} <span className="hl">{last}</span>
        </h1>

        <p
          className="rise mt-6 max-w-2xl text-pretty text-base leading-7 text-mute sm:text-lg sm:leading-8"
          style={delay(120)}
        >
          {description}
        </p>

        <div className="rise mt-10 max-w-4xl sm:mt-12" style={delay(240)}>
          {children}
        </div>
      </div>
    </header>
  );
}
