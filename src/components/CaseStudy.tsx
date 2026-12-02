import Link from "next/link";
import type { Project } from "@/lib/types";
import { site } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { Figure } from "@/components/Figure";
import { Specs } from "@/components/Specs";
import { FlowDiagram } from "@/components/FlowDiagram";
import { SeisouArchitecture } from "@/components/SeisouArchitecture";
import { LayoutViewer } from "@/components/LayoutViewer";
import { HeroBoard } from "@/components/HeroBoard";
import { PcbGallery } from "@/components/PcbGallery";
import { SectionHeader } from "@/components/SectionHeader";

const isSeisouMedia = (i?: string) => i === "seisou";

export function CaseStudy({ p, back, next }: { p: Project; back: { href: string; label: string }; next: { href: string; kicker: string; title: string } }) {

  const media = (p.media ?? []).filter((m) => !m.gate || site.disclosure[m.gate]);
  const photos = isSeisouMedia(p.interactive) ? media.filter((m) => m.kind === "photo") : media;
  const concept = isSeisouMedia(p.interactive) ? media.filter((m) => m.kind !== "photo") : [];
  const isSeisou = p.interactive === "seisou";

  return (
    <article>
      {/* header */}
      <header className="container-x pb-8 pt-12 sm:pt-16">
        <Link href={back.href} className="font-mono text-[11px] uppercase tracking-label text-fg-dim hover:text-signal">← {back.label}</Link>
        <Reveal className="mt-6">
          <p className="mono-label mb-4">{p.kicker}</p>
          <h1 className="h-display max-w-5xl text-4xl sm:text-5xl lg:text-[58px]">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-fg-mute sm:text-xl">{p.summary}</p>
          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {([["Role", p.role], ["Period", p.period], ["Category", p.category], ["Tools", p.tools.slice(0, 2).join(" · ")]] as string[][]).filter(([k, v]) => !(k === "Period" && v === "Project")).map(([k, v]) => (
              <div key={k} className="bg-ink-900/90 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-label text-fg-dim">{k}</dt>
                <dd className="mt-0.5 text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      {/* cover image */}
      {p.cover && (!p.cover.gate || site.disclosure[p.cover.gate]) && (
        <section className="container-x pb-2" aria-label="Main project image">
          <Reveal><div className="mx-auto max-w-5xl"><Figure media={p.cover} priority /></div></Reveal>
        </section>
      )}

      {/* photographs — prominent */}
      {photos.length > 0 && (
        <section className="container-x py-6" aria-label="Project images">
          <div className={photos[1] ? "grid items-start gap-5 lg:grid-cols-[1.55fr_1fr]" : "mx-auto max-w-4xl"}>
            <Reveal className="space-y-5">
              <Figure media={photos[0]} priority />
              {isSeisou && (
                <dl className="grid grid-cols-3 gap-px border border-line bg-line">
                  {[["8", "SPI sensor converters"], ["32", "terminal positions"], ["79 × 74.5", "mm board outline"]].map(([v, l]) => (
                    <div key={l} className="bg-ink-900/95 px-4 py-4">
                      <dt className="font-display text-2xl font-semibold text-signal sm:text-3xl">{v}</dt>
                      <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">{l}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </Reveal>
            {photos[1] && <Reveal delay={0.1}><Figure media={photos[1]} cropClass="aspect-[4/5] object-cover object-center" /></Reveal>}
          </div>
        </section>
      )}

      {/* overview + problem */}
      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="mono-label mb-3">Overview</p>
          <div className="prose-eng">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 self-start">
          {p.problem && (
            <div className="panel p-5">
              <p className="mono-label mb-2">Problem</p>
              <p className="text-fg">{p.problem}</p>
            </div>
          )}
          <div className="panel p-5">
            <p className="mono-label mb-3">My contribution</p>
            <ul className="space-y-2.5 text-[15px] text-fg-mute">
              {(p.contribution ?? []).map((c) => (
                <li key={c} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber" />{c}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* architecture */}
      {(isSeisou || p.flow) && (
        <section className="container-x py-8">
          <SectionHeader label="Hardware architecture" title={isSeisou ? "From field sensor to ESP32" : "System overview"} />
          <Reveal>{isSeisou ? <SeisouArchitecture /> : <FlowDiagram flow={p.flow!} />}</Reveal>
        </section>
      )}

      {/* approach */}
      {p.approach && (
        <section className="container-x py-12">
          <SectionHeader label="Engineering approach" title="How the board is put together" />
          <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {p.approach.map((a, k) => (
              <Reveal key={a.title} delay={(k % 3) * 0.06} className={`bg-ink-900/95 p-6 ${k === p.approach!.length - 1 && p.approach!.length % 2 === 1 ? "md:col-span-2 lg:col-span-1" : ""} ${k === p.approach!.length - 1 && p.approach!.length % 3 === 2 ? "lg:!col-span-2" : ""}`}>
                <p className="font-mono text-[11px] text-amber">{String(k + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{a.title}</h3>
                <p className="mt-2 text-[15px] text-fg-mute">{a.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* interactive: board */}
      {isSeisou && (
        <>
          {site.disclosure.boardPhotos && (
            <section className="container-x py-12">
              <SectionHeader label="Component placement" title="Explore the board" lede="Hover or tap the markers to see what each part of the real board does." />
              <Reveal><div className="mx-auto max-w-3xl"><HeroBoard /></div></Reveal>
            </section>
          )}
          {site.disclosure.layoutRender && (
            <section className="container-x py-12">
              <SectionHeader label="PCB layout & routing" title="The copper, straight from the KiCad file" lede="Toggle layers and highlight parts. This is a render generated from the board's own PCB file — it is not a photograph." />
              <Reveal><LayoutViewer /></Reveal>
            </section>
          )}
        </>
      )}

      {p.slug === "pcb-design-lab" && (
        <section className="container-x py-12">
          <SectionHeader label="Gallery" title="Schematic, layout, 3D and Gerber for every board" />
          <Reveal><PcbGallery /></Reveal>
        </section>
      )}

      {/* specs + components */}
      {(p.specs || p.components) && (
        <section className="container-x grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr]">
          {p.specs && (
            <Reveal>
              <p className="mono-label mb-3">Verified specifications</p>
              <Specs specs={p.specs} />
            </Reveal>
          )}
          {p.components && (
            <Reveal delay={0.08}>
              <p className="mono-label mb-3">Components</p>
              <div className="panel divide-y divide-line bg-ink-900/70">
                {p.components.map((c) => (
                  <div key={c.group} className="p-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-label text-fg-dim">{c.group}</p>
                    <ul className="mt-2 space-y-1 text-[14.5px] text-fg-mute">
                      {c.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </section>
      )}

      {/* tools */}
      <section className="container-x py-8">
        <p className="mono-label mb-3">Tools & technologies</p>
        <ul className="flex flex-wrap gap-2">{p.tools.map((t) => <li key={t} className="chip !px-3 !py-1 !text-xs">{t}</li>)}</ul>
      </section>

      {/* concept / other media */}
      {concept.length > 0 && (
        <section className="container-x py-12">
          <SectionHeader label="Product enclosure" title="Where the board is headed" lede="An enclosure concept for the finished unit. It is a visualisation, not a built product." />
          <Reveal><div className="mx-auto max-w-4xl"><Figure media={concept[0]} /></div></Reveal>
        </section>
      )}

      {/* links + disclosure */}
      {(p.links || p.disclosure) && (
        <section className="container-x py-8">
          <div className="flex flex-wrap items-center gap-4">
            {p.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{l.label} ↗</a>
            ))}
          </div>
          {p.disclosure && (
            <p className="mt-6 max-w-3xl border-l-2 border-amber pl-4 text-sm text-fg-mute">
              <span className="mono-label mr-2 text-amber">Disclosure</span>
              {p.disclosure}
            </p>
          )}
        </section>
      )}

      {/* next */}
      <section className="container-x pt-12">
        <Link href={next.href} className="panel group flex items-center justify-between gap-6 p-6 transition-colors hover:border-signal/60">
          <div>
            <p className="mono-label mb-1">{next.kicker}</p>
            <p className="font-display text-2xl font-semibold group-hover:text-signal">{next.title}</p>
          </div>
          <span className="font-mono text-xl text-signal transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </section>
    </article>
  );
}
