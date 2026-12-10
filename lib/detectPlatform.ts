import type { PlatformKey } from "./platforms";

const HOSTS: Record<PlatformKey, readonly string[]> = {
  youtube: ["youtube.com", "youtu.be"],
  instagram: ["instagram.com"],
  tiktok: ["tiktok.com"],
  facebook: ["facebook.com", "fb.watch", "fb.com"],
  x: ["x.com", "twitter.com"],
};

/**
 * Matches the URL's hostname (not a substring) so `dropbox.com` is not read as `x.com`.
 */
export function detectPlatform(value: string): PlatformKey | null {
  const raw = value.trim();
  if (!raw) return null;

  let hostname: string;
  try {
    hostname = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).hostname.toLowerCase();
  } catch {
    return null;
  }

  for (const [key, hosts] of Object.entries(HOSTS) as [PlatformKey, readonly string[]][]) {
    if (hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`))) {
      return key;
    }
  }

  return null;
}
