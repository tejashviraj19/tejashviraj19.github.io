import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { coCurricular } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description: "About Tejashvi Raj — an Electronics & Communication Engineer focused on PCB design, embedded systems and sensor interfacing.",
};

const timeline = [
  { d: "Jul 2024 – Feb 2025", t: "Co-Head, Electronics Team — VITroniX Club", n: "Led the electronics team at Vellore Institute of Technology." },
  { d: "Nov – Dec 2025", t: "Project Intern — Shitashii Innovations, IIT Kanpur", n: "Wearable ECG/EMG device: analogue conditioning, ESP32, Raspberry Pi and KiCad PCB work." },
  { d: "Jul – Sep 2026", t: "Sensors and Controls Intern — Seisou Labs, Bengaluru", n: "Designed the Radiant Cooling System's main controller PCB and defined the ESP32 – Raspberry Pi – PLC control architecture." },
  { d: "11 Sep 2026", t: "Controller PCB V1.2", n: "The layout revision prepared for fabrication." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero label="About" title="I like the moment a schematic becomes a board you can hold." lede={`${site.name} — ${site.role}. B.Tech in Electronics and Communication Engineering, ${site.education.school}, ${site.education.years}.`} />

      <section className="container-x grid gap-12 py-10 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="prose-eng">
          <p>
            My work sits where circuits meet code. I start from the signal — what has to be measured, how noisy it will be, how far the cable runs — and design the hardware around it, then write the firmware that makes the hardware useful.
          </p>
          <p>
            Projects like <Link className="text-signal hover:underline" href="/projects/dhara/">DHARA</Link> and <Link className="text-signal hover:underline" href="/projects/smart-bin/">Smart Bin</Link> taught me system-level embedded work on the ESP32 and Arduino: sensors, calibration, UART links and cloud dashboards. The <Link className="text-signal hover:underline" href="/pcb-engineering/#lab">PCB Design Lab</Link> is where I practise the board workflow itself — four KiCad boards, each carried through to Gerbers.
          </p>
          <p>
            At IIT Kanpur I worked on a wearable ECG/EMG device, where analogue signal conditioning and debugging at component level mattered more than any line of code. At Seisou Labs I then designed the main controller PCB of the Radiant Cooling System on my own — <Link className="text-signal hover:underline" href="/experience/radiant-cooling-controller-pcb/">my first board taken through to fabrication files</Link> — and helped define how the ESP32, a Raspberry Pi and a PLC fit together around it. I sent the fabrication files to an external vendor, who manufactured and delivered the board.
          </p>
          <p>
            I am most useful where hardware has to meet the real world: terminals that get wired by someone else, sensors that drift, and systems that must run for days without attention.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6 self-start">
          <div className="panel p-5">
            <p className="mono-label mb-3">Education</p>
            <p className="font-display text-lg font-semibold leading-snug">{site.education.degree}</p>
            <p className="text-fg-mute">{site.education.school}</p>
            <p className="mt-2 font-mono text-[12px] text-fg-dim">{site.education.years} · CGPA {site.education.cgpa}</p>
          </div>
          <div className="panel p-5">
            <p className="mono-label mb-3">Co-curricular</p>
            <p className="font-display text-lg font-semibold leading-snug">{coCurricular.title}</p>
            <p className="text-fg-mute">{coCurricular.org}</p>
            <p className="mt-2 font-mono text-[12px] text-fg-dim">{coCurricular.period}</p>
          </div>
          <div className="panel p-5">
            <p className="mono-label mb-3">Core areas</p>
            <ul className="flex flex-wrap gap-2">
              {["PCB design", "Embedded systems", "Electronics hardware", "Sensors & instrumentation", "Industrial automation fundamentals", "VLSI design"].map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="container-x py-14">
        <SectionHeader label="Timeline" title="The path to the controller PCB" />
        <ol className="relative border-l border-line-strong pl-8">
          {timeline.map((t, i) => (
            <Reveal key={t.t} delay={i * 0.05}>
              <li className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 border border-signal bg-ink-950" />
                <p className="font-mono text-[11px] uppercase tracking-label text-amber">{t.d}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{t.t}</h3>
                <p className="mt-1 max-w-2xl text-fg-mute">{t.n}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
