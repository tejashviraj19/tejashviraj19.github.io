import Link from "next/link";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { internshipWork } from "@/data/internshipWork";
import { roles } from "@/data/experience";
import { labBoards } from "@/data/pcbLab";
import { LayoutViewer } from "@/components/LayoutViewer";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Img } from "@/components/Img";
import { asset } from "@/lib/asset";
import { images } from "@/data/images";

const stats = [
  { v: "8", l: "sensor converters on the Seisou controller PCB" },
  { v: "32", l: "screw-terminal positions on the controller PCB" },
  { v: "4", l: "boards in my personal PCB Design Lab" },
  { v: "8.63", l: "CGPA · B.Tech ECE, Vellore Institute of Technology" },
];

const capabilities = [
  { n: "01", t: "Design circuits", d: "Schematic capture and simulation in KiCad, Altium Designer and LTspice — with sensor front-ends, power stages and communication links.", k: ["KiCad", "Altium", "LTspice"] },
  { n: "02", t: "Take boards to fabrication", d: "Footprints, placement, routing, DRC and Gerber output, then the files go to a PCB fabrication vendor for manufacture.", k: ["Layout", "DRC", "Gerber"] },
  { n: "03", t: "Build embedded systems", d: "ESP32, Arduino and Raspberry Pi firmware and communication: SPI, UART, Modbus RTU, Wi-Fi/TCP-IP.", k: ["ESP32", "C/C++", "Python"] },
  { n: "04", t: "Interface and trust sensors", d: "Thermocouples, RTDs, pH, TDS, flow, CO₂ and energy meters — with calibration and long-run validation.", k: ["Calibration", "Instrumentation"] },
];

export default function HomePage() {
  const featured = internshipWork[0];
  return (
    <>
      {/* HERO */}
      <section className="container-x pb-14 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <p className="mono-label mb-5 flex items-center gap-3">
              <span className="led h-2 w-2 rounded-full bg-amber" />
              Electronics portfolio
            </p>
            <h1 className="h-display text-[44px] sm:text-6xl lg:text-[72px]">
              Hi, I&apos;m <span className="text-signal">Tejashvi Raj.</span>
            </h1>
            <p className="mt-5 font-display text-lg font-medium text-fg sm:text-xl">
              Electronics &amp; Communication Engineer <span className="text-fg-dim">|</span> Embedded Systems <span className="text-fg-dim">|</span> Hardware &amp; IoT
            </p>
            <p className="mt-5 max-w-xl text-lg text-fg-mute">
              I build practical electronics and embedded systems solutions — from circuit design and PCB layout to sensor interfacing and the firmware that makes the hardware useful.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects/" className="btn btn-primary">View My Projects →</Link>
              <a href={asset(site.resume)} download className="btn btn-ghost">Download Resume ↓</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub ↗</a>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-label text-fg-dim">
              B.Tech ECE · Vellore Institute of Technology · 2022 – 2026
            </p>
          </Reveal>

          <Reveal delay={0.1} className="order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:max-w-none">
            <figure className="relative">
              <div className="panel overflow-hidden">
                <Img
                  src={images.profile}
                  alt="Portrait of Tejashvi Raj"
                  className="block aspect-[4/5] w-full object-cover object-top"
                  priority
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-dim">
                <span>Tejashvi Raj</span>
                <span className="flex items-center gap-2"><span className="led h-1.5 w-1.5 rounded-full bg-signal" /> ECE · Embedded · IoT</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-14">
          <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="bg-ink-900/90 p-4">
                <dt className="font-display text-3xl font-semibold text-fg">{s.v}</dt>
                <dd className="mt-1 font-mono text-[10.5px] uppercase leading-snug tracking-[0.1em] text-fg-dim">{s.l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* FEATURED — first hardware PCB */}
      <section className="container-x py-16">
        <SectionHeader index="01" label="Featured · first hardware PCB" title="My First Hardware PCB — ESP32-Based Multi-Sensor Interface" lede="Designed independently during my Seisou Labs internship as part of the Radiant Cooling System development. An external PCB vendor manufactured the board from my design files." />
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Link href={`/experience/${featured.slug}/`} className="panel group block overflow-hidden">
              <Img src={images.seisouTop} alt="Manufactured Seisou PCB Board V1.2, top view, with sensor converters and green screw terminals" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
              <p className="border-t border-line px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">Photograph · board V1.2, manufactured by an external vendor</p>
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col">
            <p className="mono-label mb-3 text-amber">Seisou Labs internship work</p>
            <h3 className="font-display text-2xl font-semibold">ESP32-Based Multi-Sensor Interface PCB</h3>
            <p className="mt-3 text-fg-mute">
              I handled the schematic capture, component placement, routing, DRC and fabrication files myself. The board carries six MAX31856 thermocouple converters, two MAX31865 RTD converters and terminals for humidity, flow, CO₂ and energy-meter inputs around a socketed ESP32 DevKit V1.
            </p>
            <Link href={`/experience/${featured.slug}/`} className="btn btn-primary mt-5 self-start">Read the case study →</Link>
          </Reveal>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="container-x py-16">
        <SectionHeader index="02" label="What I do" title="Hardware first, firmware to match." />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.06} className="bg-ink-900/95 p-6">
              <p className="font-mono text-[11px] text-amber">{c.n}</p>
              <h3 className="mt-3 font-display text-xl font-semibold">{c.t}</h3>
              <p className="mt-2 text-sm text-fg-mute">{c.d}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">{c.k.map((k) => <li key={k} className="chip">{k}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="container-x py-16">
        <SectionHeader index="03" label="Experience" title="Two internships, both on real hardware." />
        <div className="grid gap-6 md:grid-cols-2">
          {roles.map((r) => (
            <Reveal key={r.org} className="panel p-6">
              <p className="font-mono text-[11px] uppercase tracking-label text-amber">{r.period}</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{r.title}</h3>
              <p className="text-fg-mute">{r.org} · {r.place}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">{r.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
              {r.image && <Img src={r.image.src} alt={r.image.alt} className="mt-5 block aspect-[16/9] w-full border border-line object-cover" />}
            </Reveal>
          ))}
        </div>
        <Link href="/experience/" className="btn btn-ghost mt-8">Full experience →</Link>
      </section>

      {/* PROJECTS */}
      <section className="container-x py-16">
        <SectionHeader index="04" label="Projects" title="Projects & Experiments" lede="A collection of projects across electronics, embedded systems, hardware and automation." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.07}><ProjectCard p={p} index={i} /></Reveal>
          ))}
        </div>
        <Link href="/projects/" className="btn btn-ghost mt-8">All projects →</Link>
      </section>

      {/* PCB */}
      <section className="container-x py-16">
        <SectionHeader index="05" label="PCB engineering" title="Schematic → layout → Gerber → board." lede="A gallery of fabrication-ready boards — plus the layout of my Seisou Labs board, rendered straight from its KiCad file." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {labBoards.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.06}>
              <Link href="/pcb-engineering/#lab" className="panel group block overflow-hidden transition-colors hover:border-signal/60">
                <div className="bg-[#0b1220]"><Img src={`/images/pcb-lab/${b.id}/3d.webp`} alt={`${b.name} 3D render`} className="block aspect-[16/10] w-full object-cover" /></div>
                <div className="border-t border-line p-4">
                  <p className="font-display text-[15px] font-semibold leading-snug group-hover:text-signal">{b.name}</p>
                  <p className="mt-1 font-mono text-[10.5px] text-fg-dim">{b.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Link href="/pcb-engineering/" className="btn btn-ghost mt-8">Explore PCB engineering →</Link>
      </section>

      {/* EDUCATION */}
      <section className="container-x py-16">
        <SectionHeader index="06" label="Education" title="Where the fundamentals came from." />
        <Reveal className="panel grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-label text-amber">{site.education.years}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">{site.education.school}</h3>
            <p className="mt-1 text-fg-mute">{site.education.degree}</p>
          </div>
          <div className="border border-line bg-ink-900/90 px-6 py-4 md:text-right">
            <p className="font-display text-4xl font-semibold text-signal">{site.education.cgpa.split(" ")[0]}</p>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-dim">CGPA / 10</p>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="container-x py-16">
        <Reveal className="panel flex flex-col items-start justify-between gap-6 bg-ink-850/80 p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="mono-label mb-2">Get in touch</p>
            <h2 className="h-display text-3xl sm:text-4xl">Hiring for hardware, embedded or PCB work?</h2>
            <p className="mt-3 text-fg-mute">Email is the fastest route — or grab the résumé.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">{site.email}</a>
            <a href={asset(site.resume)} download className="btn btn-ghost">Résumé (PDF) ↓</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
