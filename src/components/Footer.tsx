import Link from "next/link";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold">{site.name}</p>
          <p className="mt-2 max-w-sm text-sm text-fg-mute">
            {site.role}. {site.descriptor}.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-label text-fg-dim">
            B.Tech ECE · Vellore Institute of Technology · 2022–2026
          </p>
        </div>
        <div>
          <p className="mono-label mb-3">Pages</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-fg-mute">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-signal">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono-label mb-3">Contact</p>
          <ul className="space-y-1.5 text-sm text-fg-mute">
            <li><a className="hover:text-signal" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-signal" href={site.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
            <li><a className="hover:text-signal" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-5 font-mono text-[11px] text-fg-dim sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Tejashvi Raj</span>
          <span>Board photographs and KiCad-derived renders are from my own designs.</span>
        </div>
      </div>
    </footer>
  );
}
