import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  current: string;
  /** Optional middle level, e.g. Home › Guides › Current. */
  parent?: { label: string; href: string };
}

export function Breadcrumbs({ current, parent }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="fade-in mb-8">
      <ol className="flex items-center gap-2 text-[13px] text-mute">
        <li>
          <Link className="transition-colors hover:text-paper" href="/">
            Home
          </Link>
        </li>
        {parent && (
          <>
            <li aria-hidden="true">
              <ChevronRight size={13} />
            </li>
            <li>
              <Link className="transition-colors hover:text-paper" href={parent.href}>
                {parent.label}
              </Link>
            </li>
          </>
        )}
        <li aria-hidden="true">
          <ChevronRight size={13} />
        </li>
        <li className="text-paper" aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}
