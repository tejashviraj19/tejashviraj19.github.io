import type { Media, MediaKind } from "@/lib/types";
import { Img } from "./Img";

const kindMeta: Record<MediaKind, { label: string; cls: string }> = {
  photo: { label: "Photograph", cls: "border-emerald-400/50 text-emerald-300" },
  render: { label: "KiCad render", cls: "border-signal/60 text-signal" },
  concept: { label: "Concept render · not a photograph", cls: "border-amber/70 text-amber" },
  diagram: { label: "Diagram", cls: "border-signal/60 text-signal" },
  illustration: { label: "Illustration · not a photograph", cls: "border-amber/70 text-amber" },
  screenshot: { label: "Screenshot", cls: "border-signal/60 text-signal" },
};

export function KindBadge({ kind }: { kind: MediaKind }) {
  const m = kindMeta[kind];
  return (
    <span className={`inline-block border bg-ink-950/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${m.cls}`}>
      {m.label}
    </span>
  );
}

export function Figure({ media, priority, className = "", cropClass = "" }: { media: Media; priority?: boolean; className?: string; cropClass?: string }) {
  return (
    <figure className={`panel overflow-hidden bg-ink-900 ${className}`}>
      <div className="relative">
        <Img src={media.src} alt={media.alt} priority={priority} className={`block h-auto w-full ${cropClass}`} />
        <div className="absolute left-3 top-3">
          <KindBadge kind={media.kind} />
        </div>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-sm text-fg-mute">{media.caption}</figcaption>
    </figure>
  );
}
