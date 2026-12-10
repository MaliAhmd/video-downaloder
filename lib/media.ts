export interface MediaFormat {
  format_id: string;
  ext: string;
  height?: number;
  filesize?: number;
  quality?: string;
  is_photo?: boolean;
  photo_url?: string;
}

export interface VideoData {
  title: string;
  thumbnail: string;
  duration?: number;
  duration_string?: string;
  uploader?: string;
  platform: string;
  formats: MediaFormat[];
}

export type FormatKind = "video" | "audio" | "photo";

export interface FormatDescriptor {
  kind: FormatKind;
  /** Short label for the picker, e.g. "1080p", "MP3", "Photo". */
  label: string;
  /** Label used on the download button, e.g. "1080p MP4". */
  fullLabel: string;
  /** Secondary line, e.g. "mp4 · 48.2 MB". */
  meta: string;
}

const PHOTO_EXTS = ["jpg", "jpeg", "png", "webp"];

export function describeFormat(format: MediaFormat): FormatDescriptor {
  const ext = (format.ext || "").toLowerCase();
  const isPhoto = Boolean(format.is_photo) || PHOTO_EXTS.includes(ext);
  const isAudio = !format.height && !isPhoto;
  const size = format.filesize ? `${(format.filesize / (1024 * 1024)).toFixed(1)} MB` : "";
  const meta = [ext, size].filter(Boolean).join(" · ");

  if (isPhoto) {
    return { kind: "photo", label: "Photo", fullLabel: "photo (JPG)", meta };
  }

  if (isAudio) {
    return { kind: "audio", label: "Audio", fullLabel: "audio (MP3)", meta };
  }

  return {
    kind: "video",
    label: `${format.height}p`,
    fullLabel: `${format.height}p MP4`,
    meta,
  };
}
