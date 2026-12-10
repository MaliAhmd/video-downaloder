"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, ClipboardPaste, Link2, Loader2, X } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon";
import { detectPlatform } from "@/lib/detectPlatform";

export interface PlatformLink {
  key: string;
  name: string;
  slug: string;
}

interface UrlInputProps {
  onFetch: (url: string) => void;
  isLoading: boolean;
  platformLinks: readonly PlatformLink[];
}

const subscribeNever = () => () => {};

export function UrlInput({ onFetch, isLoading, platformLinks }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [pasteFailed, setPasteFailed] = useState(false);
  const platform = detectPlatform(url);
  // Server renders false; the client flips to true after hydration without a mismatch.
  const canPaste = useSyncExternalStore(
    subscribeNever,
    () => Boolean(navigator.clipboard?.readText),
    () => false,
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = url.trim();
    if (value && !isLoading) onFetch(value);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text.trim());
      setPasteFailed(false);
    } catch {
      // Permission denied or unsupported: tell the user to paste manually.
      setPasteFailed(true);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="group/form flex flex-col gap-2 rounded-xl border border-line bg-surface p-2 transition-[border-color,box-shadow] duration-300 focus-within:border-gold focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-gold)_16%,transparent)] sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 pl-3">
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center text-mute">
            {platform ? (
              <span key={platform} className="pop-in absolute text-gold">
                <PlatformIcon platform={platform} size={20} />
              </span>
            ) : (
              <span key="link" className="pop-in absolute">
                <Link2 size={20} aria-hidden="true" />
              </span>
            )}
          </span>

          <input
            type="url"
            aria-label="Media URL"
            className="h-12 min-w-0 flex-1 bg-transparent font-mono text-[15px] tracking-tight text-paper outline-none placeholder:text-mute/70 sm:h-14"
            placeholder="Paste a link here"
            value={url}
            onChange={(event) => {
              setUrl(event.target.value);
              setPasteFailed(false);
            }}
            disabled={isLoading}
            autoComplete="off"
            inputMode="url"
            spellCheck={false}
            autoCapitalize="none"
            enterKeyHint="go"
          />

          {url ? (
            <button
              type="button"
              onClick={() => setUrl("")}
              aria-label="Clear link"
              disabled={isLoading}
              className="press pop-in flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-mute hover:bg-well hover:text-paper"
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : (
            canPaste && (
              <button
                type="button"
                onClick={handlePaste}
                className="press pop-in flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-line px-2.5 text-xs font-medium text-mute hover:border-line-strong hover:text-paper"
              >
                <ClipboardPaste size={14} aria-hidden="true" />
                Paste
              </button>
            )
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="press group/btn flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-semibold text-ink hover:bg-gold-hot active:bg-gold-press disabled:cursor-not-allowed disabled:opacity-40 sm:h-14 sm:min-w-40"
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Fetching
            </>
          ) : (
            <>
              Generate
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5"
              />
            </>
          )}
        </button>
      </form>

      <p
        className={`overflow-hidden text-xs text-mute transition-[max-height,opacity,margin] duration-300 ${
          pasteFailed ? "mt-3 max-h-8 opacity-100" : "max-h-0 opacity-0"
        }`}
        role="status"
      >
        Clipboard access was blocked. Paste the link into the field manually.
      </p>

      <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Supported platforms">
        <li className="mr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">Works with</li>
        {platformLinks.map((link) => {
          const active = platform === link.key;
          return (
            <li key={link.key}>
              <Link
                href={`/${link.slug}`}
                data-active={active || undefined}
                className="press inline-flex h-9 items-center gap-2 rounded-full border border-line px-3.5 text-[13px] text-mute transition-[border-color,color,background-color] hover:border-line-strong hover:text-paper data-active:border-gold data-active:bg-gold/10 data-active:text-paper"
              >
                <PlatformIcon platform={link.key} size={14} />
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
