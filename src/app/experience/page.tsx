import type { Metadata } from "next";
import Link from "next/link";
import { roles, coCurricular } from "@/data/experience";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";

export const metadata: Metadata = {
  title: "Experience",
  description: "Internship experience of Tejashvi Raj: Sensors and Controls Intern at Seisou Labs (Jul–Sep 2026) and Project Intern at Shitashii Innovations, IIT Kanpur (Nov–Dec 2025).",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero label="Experience" title="Internships on real hardware." lede="Two internships — one on a sensing and control system, one on a wearable biomedical device." />
      <section className="container-x space-y-8 pb-10">
        {roles.map((r, i) => (
          <Reveal key={r.org} delay={i * 0.05}>
            <article className="panel grid gap-6 p-6 sm:p-8 lg:grid-cols-[240px_1fr]">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-label text-amber">{r.period}</p>
                <p className="mt-2 font-display text-lg font-semibold">{r.org}</p>
                <p className="text-sm text-fg-mute">{r.place}</p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold">{r.title}</h2>
                <ul className="mt-4 space-y-3 text-[16px] text-fg-mute">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-signal" />{b}</li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5">{r.tags.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                {r.image && (
                  <figure className="mt-6 max-w-xl overflow-hidden border border-line bg-ink-900">
                    <Img src={r.image.src} alt={r.image.alt} className="block h-auto w-full" />
                    <figcaption className="border-t border-line px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-dim">{r.image.caption}</figcaption>
                  </figure>
                )}
                {r.link && <Link href={r.link.href} className="btn btn-ghost mt-6">{r.link.label} →</Link>}
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="panel p-6">
              <p className="mono-label mb-2">Co-curricular</p>
              <p className="font-display text-xl font-semibold">{coCurricular.title}</p>
              <p className="text-fg-mute">{coCurricular.org} · {coCurricular.period}</p>
            </div>
            <div className="panel p-6">
              <p className="mono-label mb-2">Education</p>
              <p className="font-display text-xl font-semibold">{site.education.degree}</p>
              <p className="text-fg-mute">{site.education.school}</p>
              <p className="mt-1 font-mono text-[12px] uppercase tracking-label text-amber">{site.education.years} · CGPA {site.education.cgpa}</p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
