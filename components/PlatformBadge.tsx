import { PlatformIcon } from "./PlatformIcon";

interface PlatformBadgeProps {
  platform: string;
  className?: string;
}

const NAMES: Record<string, string> = {
  youtube: "YouTube",
  instagram: "Instagram",
  tiktok: "TikTok",
  facebook: "Facebook",
  twitter: "X",
  x: "X",
};

export function PlatformBadge({ platform, className = "" }: PlatformBadgeProps) {
  const key = platform.toLowerCase();
  const name = NAMES[key] ?? "Link";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink/80 py-1 pl-2 pr-2.5 text-xs font-medium text-paper backdrop-blur ${className}`}
    >
      <PlatformIcon platform={key} size={12} />
      {name}
    </span>
  );
}
