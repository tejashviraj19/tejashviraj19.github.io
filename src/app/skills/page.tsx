import type { Metadata } from "next";
import Link from "next/link";
import { workHref } from "@/data/internshipWork";
import { skillGroups } from "@/data/skills";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Skills & Tools",
  description: "Skills and tools of Tejashvi Raj grouped by electronics hardware, PCB design, embedded systems, microcontrollers, sensors, programming and simulation — each tied to the project where it was used.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHero label="Skills & tools" title="Skills, shown by where I used them." lede="No percentage bars — every skill points to the work it comes from." />
      <section className="container-x grid gap-6 pb-10 md:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={(i % 2) * 0.06}>
            <section id={g.id} className="panel h-full p-6" aria-labelledby={`${g.id}-h`}>
              <p className="font-mono text-[11px] text-amber">{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`${g.id}-h`} className="mt-1 font-display text-2xl font-semibold">{g.title}</h2>
              <p className="mt-1 text-sm text-fg-mute">{g.blurb}</p>
              <ul className="mt-5 divide-y divide-line">
                {g.items.map((it) => (
                  <li key={it.name} className="grid gap-0.5 py-3 sm:grid-cols-[1fr_1.1fr] sm:gap-4">
                    <span className="font-medium text-fg">{it.name}</span>
                    <span className="text-sm text-fg-mute">
                      {it.project ? (
                        <Link href={workHref(it.project)} className="hover:text-signal">{it.used} <span className="text-signal">→</span></Link>
                      ) : (
                        it.used
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </section>
    </>
  );
}
