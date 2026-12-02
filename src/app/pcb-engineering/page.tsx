import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { HeroBoard } from "@/components/HeroBoard";
import { LayoutViewer } from "@/components/LayoutViewer";
import { PcbGallery } from "@/components/PcbGallery";
import { Img } from "@/components/Img";

export const metadata: Metadata = {
  title: "PCB Engineering",
  description: "PCB design by Tejashvi Raj: the Radiant Cooling System controller PCB from my Seisou Labs internship with its KiCad-rendered layout, plus four fabrication-ready boards with schematics, layouts, 3D renders and Gerber previews.",
};

const flow = [
  ["Schematic", "Capture and ERC"],
  ["Footprints", "Selection and creation"],
  ["Placement", "Connectors, ICs, decoupling"],
  ["Routing", "Tracks, vias, pours"],
  ["DRC", "Design-rule verification"],
  ["Gerber", "Fabrication outputs"],
  ["Vendor", "Manufactured and delivered"],
];

const rules = [
  ["Track width", "0.2 mm default"],
  ["Clearance", "0.2 mm default"],
  ["Via", "0.6 mm pad · 0.3 mm drill"],
  ["Copper to edge", "0.5 mm minimum"],
  ["Hole clearance", "0.25 mm minimum"],
  ["Layers", "2 copper · GND pour on both"],
];

export default function PcbPage() {
  const { boardPhotos, layoutRender } = site.disclosure;
  return (
    <>
      <PageHero label="PCB engineering" title="Boards I have designed and routed for fabrication." lede="One featured board — my Seisou Labs internship PCB — plus my personal PCB Design Lab boards,  and a gallery of four more, each with its schematic, layout, 3D render and Gerber preview." />

      <section className="container-x pb-4">
        <Reveal>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
            {flow.map(([t, d], i) => (
              <li key={t} className="bg-ink-900/95 p-4">
                <p className="font-mono text-[10.5px] text-amber">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 font-display text-[16px] font-semibold">{t}</p>
                <p className="mt-0.5 font-mono text-[10.5px] text-fg-dim">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="container-x py-14">
        <SectionHeader index="A" label="Featured" title="Radiant Cooling System controller PCB — Seisou Labs internship, V1.2" lede="Designed independently during my Seisou Labs internship as the Radiant Cooling System's main controller PCB; an external vendor manufactured it from my files: six thermocouple and two RTD converters, plus flow, CO₂, humidity and energy-meter inputs, around a socketed ESP32." />
        <div className={`grid gap-8 ${boardPhotos ? "lg:grid-cols-[1.25fr_1fr]" : ""}`}>
          {boardPhotos && <Reveal><HeroBoard /></Reveal>}
          <Reveal delay={0.1} className="space-y-5">
            {boardPhotos && (
              <div className="panel overflow-hidden">
                <Img src="/images/seisou/board-assembled.webp" alt="Manufactured PCB with an ESP32 DevKit seated in its sockets" className="block max-h-[420px] w-full object-cover object-center" />
                <p className="border-t border-line px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">Photograph · ESP32 seated in the sockets</p>
              </div>
            )}
            <div className="panel p-5">
              <p className="mono-label mb-3">Design rules (from the KiCad project)</p>
              <dl className="divide-y divide-line text-sm">
                {rules.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-fg-mute">{k}</dt><dd className="font-mono text-[12.5px] text-fg">{v}</dd></div>
                ))}
              </dl>
            </div>
            <Link href="/experience/radiant-cooling-controller-pcb/" className="btn btn-primary">Read the full case study →</Link>
          </Reveal>
        </div>
      </section>

      {layoutRender && (
        <section className="container-x py-14">
          <SectionHeader index="B" label="Layout & routing" title="Top and bottom copper, side by side with the board" lede="Generated from the board's .kicad_pcb file: 711 track segments, 48 vias and GND pours on both layers." />
          <Reveal><LayoutViewer /></Reveal>
        </section>
      )}

      <section id="lab" className="container-x scroll-mt-24 py-14">
        <SectionHeader index="C" label="PCB Design Lab" title="Four more boards, schematic to Gerber" lede="A STM32 GSM/GPS tracker on four layers, a USB-C to UART adapter, an adjustable boost converter and a circular ATtiny85 board — all in KiCad, all with Gerbers." />
        <Reveal><PcbGallery /></Reveal>
        <a href={site.pcbLab} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-8">Open PCB Design Lab on GitHub ↗</a>
      </section>
    </>
  );
}
