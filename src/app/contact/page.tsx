import type { Metadata } from "next";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Tejashvi Raj — email, GitHub, LinkedIn and résumé download.",
};

export default function ContactPage() {
  const cards = [
    { k: "Email", v: site.email, href: `mailto:${site.email}`, ext: false },
    { k: "GitHub", v: "github.com/tejashviraj19", href: site.github, ext: true },
    { k: "LinkedIn", v: "linkedin.com/in/tejashviraj19", href: site.linkedin, ext: true },
  ];
  return (
    <>
      <PageHero label="Contact" title="Let's talk hardware." lede="If you are hiring for hardware, embedded or PCB work, or want to discuss a project, email is the fastest route." />
      <section className="container-x pb-10">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.k} delay={i * 0.06}>
              <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="panel group block h-full p-6 transition-colors hover:border-signal/60">
                <p className="mono-label mb-3">{c.k}</p>
                <p className="break-all font-display text-xl font-semibold group-hover:text-signal">{c.v}</p>
                <p className="mt-4 font-mono text-xs text-signal">{c.ext ? "Open ↗" : "Write →"}</p>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <div className="panel flex flex-col items-start justify-between gap-5 bg-ink-850/80 p-8 sm:flex-row sm:items-center">
            <div>
              <p className="mono-label mb-2">Résumé</p>
              <p className="font-display text-2xl font-semibold">Tejashvi_Raj_Resume.pdf</p>
              <p className="mt-1 text-sm text-fg-mute">One page · education, internships and projects.</p>
            </div>
            <a href={asset(site.resume)} download className="btn btn-primary">Download résumé ↓</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
