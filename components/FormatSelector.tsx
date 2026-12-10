"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Image as ImageIcon, Music, Video } from "lucide-react";
import { describeFormat, type FormatKind, type MediaFormat } from "@/lib/media";

interface FormatSelectorProps {
  formats: MediaFormat[];
  selectedId: string;
  onSelect: (id: string) => void;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const GROUPS: { kind: FormatKind; title: string }[] = [
  { kind: "video", title: "Video" },
  { kind: "audio", title: "Audio" },
  { kind: "photo", title: "Image" },
];

const ICONS = { video: Video, audio: Music, photo: ImageIcon } as const;

export function FormatSelector({ formats, selectedId, onSelect }: FormatSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const [box, setBox] = useState<Box | null>(null);
  // The pill snaps into place on first paint, then slides on every change after.
  const [animate, setAnimate] = useState(false);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const button = buttons.current.get(selectedId);
    if (!container || !button) return;

    const c = container.getBoundingClientRect();
    const b = button.getBoundingClientRect();
    setBox({ x: b.left - c.left, y: b.top - c.top, w: b.width, h: b.height });
  }, [selectedId]);

  useLayoutEffect(measure, [measure, formats]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimate(true));
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return () => cancelAnimationFrame(frame);

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [measure]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const ids = formats.map((format) => format.format_id);
    const index = ids.indexOf(selectedId);
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = ids[(index + step + ids.length) % ids.length];
    onSelect(next);
    buttons.current.get(next)?.focus();
  };

  const described = formats.map((format) => ({ format, info: describeFormat(format) }));

  return (
    <div ref={containerRef} className="relative flex flex-col gap-5" role="radiogroup" aria-label="Download format" onKeyDown={onKeyDown}>
      {box && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 rounded-lg border border-gold bg-gold/10 ${
            animate ? "transition-[transform,width,height] duration-500 ease-out-expo" : ""
          }`}
          style={{ width: box.w, height: box.h, transform: `translate(${box.x}px, ${box.y}px)` }}
        />
      )}

      {GROUPS.map(({ kind, title }) => {
        const items = described.filter((entry) => entry.info.kind === kind);
        if (items.length === 0) return null;
        const Icon = ICONS[kind];

        return (
          <div key={kind}>
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{title}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {items.map(({ format, info }) => {
                const selected = format.format_id === selectedId;
                return (
                  <button
                    key={format.format_id}
                    ref={(node) => {
                      if (node) buttons.current.set(format.format_id, node);
                      else buttons.current.delete(format.format_id);
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => onSelect(format.format_id)}
                    className={`press relative flex min-h-[58px] flex-col justify-between rounded-lg border px-3 py-2.5 text-left ${
                      selected
                        ? "border-transparent text-paper"
                        : "border-line bg-well text-mute hover:border-line-strong hover:text-paper"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold">
                      {info.label}
                      <Icon size={14} aria-hidden="true" className={selected ? "text-gold" : ""} />
                    </span>
                    <span className="mt-1 truncate font-mono text-[11px] text-mute">{info.meta || " "}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
