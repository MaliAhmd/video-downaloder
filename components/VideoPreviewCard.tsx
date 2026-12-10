"use client";

import { useEffect, useState } from "react";
import { CircleAlert, User } from "lucide-react";
import { PlatformBadge } from "./PlatformBadge";
import { FormatSelector } from "./FormatSelector";
import { DownloadButton, type DownloadPhase } from "./DownloadButton";
import { describeFormat, type VideoData } from "@/lib/media";

interface VideoPreviewCardProps {
  data: VideoData;
  url: string;
}

export function VideoPreviewCard({ data, url }: VideoPreviewCardProps) {
  const [selectedFormat, setSelectedFormat] = useState(data.formats[0]?.format_id || "");
  const [phase, setPhase] = useState<DownloadPhase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  const selected = data.formats.find((format) => format.format_id === selectedFormat);
  const label = selected ? describeFormat(selected).fullLabel : "file";

  // While the server prepares the file we can't know real progress, so say so
  // honestly and only add a note once it is clearly taking a while.
  useEffect(() => {
    if (phase !== "preparing") return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const handleDownload = async () => {
    if (!selected) {
      setError("Choose a format first.");
      return;
    }

    setPhase("preparing");
    setSeconds(0);
    setError(null);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          format: selectedFormat,
          title: data.title,
          photo_url: selected.photo_url || (selected.is_photo ? data.thumbnail : undefined),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Preparation failed");
      }

      const downloadUrl = `/api/download?id=${result.fileId}&name=${encodeURIComponent(result.fileName)}`;
      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      setPhase("started");
      setTimeout(() => setPhase("idle"), 4000);
    } catch (caught: unknown) {
      setError(caught instanceof Error ? caught.message : "Download failed. Please try again.");
      setPhase("idle");
    }
  };

  return (
    <div className="rise mt-6 grid overflow-clip rounded-xl border border-line bg-surface md:grid-cols-[5fr_7fr]">
      {/* Media details */}
      <div className="flex flex-col border-b border-line bg-well p-4 sm:p-5 md:border-b-0 md:border-r">
        <div className="relative aspect-video overflow-hidden rounded-lg border border-line bg-deep">
          {/* Thumbnails come from arbitrary platform CDNs, so a plain <img> avoids a wide image allowlist. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.thumbnail}
            alt={data.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute left-2.5 top-2.5">
            <PlatformBadge platform={data.platform} />
          </div>
          {data.duration_string && (
            <span className="absolute bottom-2.5 right-2.5 rounded bg-ink/85 px-1.5 py-0.5 font-mono text-[11px] text-paper backdrop-blur">
              {data.duration_string}
            </span>
          )}
        </div>

        <h3 className="mt-4 line-clamp-2 text-[15px] font-semibold leading-snug text-paper">{data.title}</h3>

        <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-mute">
          <User size={13} aria-hidden="true" />
          <span className="truncate">{data.uploader || "Unknown author"}</span>
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col p-4 sm:p-5">
        <FormatSelector formats={data.formats} selectedId={selectedFormat} onSelect={setSelectedFormat} />

        {/* Pinned to the bottom of the screen on phones while the card is in view. */}
        <div className="-mx-4 mt-6 border-t border-line bg-surface/90 px-4 pb-1 pt-4 backdrop-blur max-md:sticky max-md:bottom-0 sm:-mx-5 sm:px-5 md:mt-auto md:border-0 md:bg-transparent md:pb-0 md:backdrop-blur-none">
          <DownloadButton onClick={handleDownload} phase={phase} label={label} />

          <div className="min-h-5">
            {error ? (
              <p role="alert" className="fade-in mt-3 flex items-start gap-2 text-xs leading-5 text-danger">
                <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                {error}
              </p>
            ) : phase === "preparing" && seconds >= 6 ? (
              <p className="fade-in mt-3 text-center text-xs text-mute">
                Longer videos take a little more time. Keep this tab open.
              </p>
            ) : (
              <p className="mt-3 text-center text-xs text-mute">Prepared on our server, then saved to your device.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
