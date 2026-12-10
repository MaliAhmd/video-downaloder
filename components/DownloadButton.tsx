"use client";

import { Check, Download, Loader2 } from "lucide-react";

export type DownloadPhase = "idle" | "preparing" | "started";

interface DownloadButtonProps {
  onClick: () => void;
  phase: DownloadPhase;
  /** What will be downloaded, e.g. "1080p MP4". */
  label: string;
}

export function DownloadButton({ onClick, phase, label }: DownloadButtonProps) {
  const preparing = phase === "preparing";
  const started = phase === "started";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={preparing}
      aria-busy={preparing}
      className={`press relative flex h-13 w-full items-center justify-center gap-2.5 overflow-hidden rounded-lg text-sm font-semibold disabled:cursor-wait ${
        started
          ? "bg-line-strong text-paper"
          : "bg-gold text-ink hover:bg-gold-hot active:bg-gold-press"
      } ${preparing ? "sweep opacity-90" : ""}`}
    >
      <span key={phase} className="pop-in flex items-center gap-2.5">
        {preparing ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            Preparing your file
          </>
        ) : started ? (
          <>
            <Check size={17} aria-hidden="true" />
            Download started
          </>
        ) : (
          <>
            <Download size={17} aria-hidden="true" />
            Download {label}
          </>
        )}
      </span>
    </button>
  );
}
