import type { Metadata } from "next";
import Link from "next/link";
import { logs } from "@/data/logs";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Engineering Logs",
  description: "Selected engineering notes and project updates from Tejashvi Raj, drawn from real design files and repositories.",
};

export default function LogsPage() {
  return (
    <>
      <PageHero label="Engineering logs" title="Notes from the bench." lede="Short project updates, each drawn from a real artefact — a KiCad file or a public repository — and linked back to it." />
      <section className="container-x pb-6">
        <ol className="relative border-l border-line-strong pl-8">
          {logs.map((l, i) => {
            const external = l.href?.startsWith("http");
            return (
              <Reveal key={l.title} delay={i * 0.04}>
                <li className="relative pb-10">
                  <span className="absolute -left-[41px] top-2 h-4 w-4 border border-signal bg-ink-950" />
                  <div className="panel p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] uppercase tracking-label text-amber">{l.label}</p>
                      <p className="font-mono text-[10.5px] uppercase tracking-label text-fg-dim">Source · {l.source}</p>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold">{l.title}</h2>
                    <p className="mt-2 text-fg-mute">{l.body}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {l.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                      {l.href && (
                        external ? (
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="ml-auto font-mono text-xs uppercase tracking-[0.12em] text-signal hover:underline">{l.hrefLabel} ↗</a>
                        ) : (
                          <Link href={l.href} className="ml-auto font-mono text-xs uppercase tracking-[0.12em] text-signal hover:underline">{l.hrefLabel} →</Link>
                        )
                      )}
                    </div>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </section>
      <section className="container-x pb-8">
        <div className="grid gap-6 md:grid-cols-2">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="panel group p-6 transition-colors hover:border-signal/60">
            <p className="mono-label mb-2">GitHub</p>
            <p className="font-display text-xl font-semibold group-hover:text-signal">Repositories and design files ↗</p>
            <p className="mt-1 text-sm text-fg-mute">KiCad sources and Gerbers for the PCB Design Lab boards.</p>
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="panel group p-6 transition-colors hover:border-signal/60">
            <p className="mono-label mb-2">LinkedIn</p>
            <p className="font-display text-xl font-semibold group-hover:text-signal">Posts and project updates ↗</p>
            <p className="mt-1 text-sm text-fg-mute">More write-ups and project posts live on my profile.</p>
          </a>
        </div>
      </section>
    </>
  );
}
