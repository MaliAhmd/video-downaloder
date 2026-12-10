"use client";

import { useRef, useState } from "react";
import { CircleAlert } from "lucide-react";
import { UrlInput, type PlatformLink } from "./UrlInput";
import { VideoPreviewCard } from "./VideoPreviewCard";
import type { VideoData } from "@/lib/media";

interface DownloaderProps {
  platformLinks: readonly PlatformLink[];
  ariaLabel?: string;
}

type Status = "idle" | "loading" | "ready" | "error";

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong";
}

export function Downloader({ platformLinks, ariaLabel = "Media downloader" }: DownloaderProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const [fetchUrl, setFetchUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleFetch = async (url: string) => {
    setStatus("loading");
    setError(null);
    setVideoData(null);
    setFetchUrl(url);

    // On phones the result sits below the keyboard: bring it into view.
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    try {
      const response = await fetch(`/api/info?url=${encodeURIComponent(url)}`);
      const data: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof data === "object" && data !== null && "error" in data
            ? String(data.error)
            : "Failed to fetch video information";
        throw new Error(message);
      }

      setVideoData(data as VideoData);
      setStatus("ready");
    } catch (caught: unknown) {
      setError(getErrorMessage(caught));
      setStatus("error");
    }
  };

  return (
    <section aria-label={ariaLabel}>
      <UrlInput onFetch={handleFetch} isLoading={status === "loading"} platformLinks={platformLinks} />

      <div ref={resultRef} className="scroll-mt-24" aria-live="polite">
        {status === "loading" && <ResultSkeleton />}

        {status === "error" && error && (
          <div
            role="alert"
            className="rise mt-6 flex items-start gap-3 rounded-lg border border-danger-line bg-danger-bg p-4 text-sm leading-6 text-danger"
          >
            <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {status === "ready" && videoData && <VideoPreviewCard data={videoData} url={fetchUrl} />}
      </div>
    </section>
  );
}

/** Same footprint as the result card, so nothing jumps when data arrives. */
function ResultSkeleton() {
  return (
    <div
      className="fade-in mt-6 grid overflow-clip rounded-xl border border-line bg-surface md:grid-cols-[5fr_7fr]"
      aria-hidden="true"
    >
      <div className="border-b border-line bg-well p-4 sm:p-5 md:border-b-0 md:border-r">
        <div className="shimmer aspect-video rounded-lg" />
        <div className="shimmer mt-4 h-4 w-11/12 rounded" />
        <div className="shimmer mt-2 h-4 w-2/3 rounded" />
        <div className="shimmer mt-5 h-3 w-1/3 rounded" />
      </div>
      <div className="p-4 sm:p-5">
        <div className="shimmer h-3 w-24 rounded" />
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="shimmer h-[58px] rounded-lg" />
          ))}
        </div>
        <div className="shimmer mt-6 h-12 rounded-lg" />
      </div>
    </div>
  );
}
