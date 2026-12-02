import Link from "next/link";
import type { Project } from "@/lib/types";
import { Img } from "./Img";
import { PlateArt } from "./PlateArt";

function Cover({ p }: { p: Project }) {
  if (p.slug === "pcb-design-lab") {
    const tiles = ["stm32-gps-tracker", "cp2102-usb-uart", "boost-converter", "attiny85-smart-diya"];
    return (
      <div className="grid h-full w-full grid-cols-2 gap-px bg-line">
        {tiles.map((t) => (
          <Img key={t} src={`/images/pcb-lab/${t}/3d.webp`} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
        ))}
      </div>
    );
  }
  const photo = p.media?.find((m) => !m.gate);
  if (photo) {
    return <Img src={photo.src} alt="" className={`h-full w-full ${p.slug === "fsm-counter-tool" ? "object-cover object-left-top" : "object-cover object-center"} transition-transform duration-700 group-hover:scale-[1.04]`} />;
  }
  return <PlateArt labels={p.plate ?? [p.short]} className="h-full w-full" />;
}

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <Link
      href={`/projects/${p.slug}/`}
      className="panel group flex h-full flex-col overflow-hidden transition-colors hover:border-signal/60"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <Cover p={p} />
        <span className="absolute left-3 top-3 border border-line-strong bg-ink-950/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
          {p.category}
        </span>
        <span className="absolute right-3 top-3 font-mono text-[11px] text-fg-dim">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10.5px] uppercase tracking-label text-fg-dim">{p.kicker}</p>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug group-hover:text-signal">{p.short}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-mute">{p.summary}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-dim">{p.evidence}</span>
          <span className="font-mono text-xs text-signal transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  );
}
