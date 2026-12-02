"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";

export function Nav() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line bg-ink-950/90 backdrop-blur-sm">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="relative grid h-9 w-9 place-items-center border border-signal/60 font-mono text-[13px] font-medium text-signal">
            TR
            <span className="led absolute -right-1 -top-1 h-2 w-2 rounded-full bg-amber" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[15px] font-semibold tracking-tight">{site.name}</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-fg-dim">
              ECE · Hardware
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`relative px-3 py-2 font-mono text-[11.5px] uppercase tracking-[0.16em] transition-colors ${
                    isActive(n.href) ? "text-signal" : "text-fg-mute hover:text-fg"
                  }`}
                >
                  {n.label}
                  {isActive(n.href) && (
                    <span className="absolute inset-x-3 -bottom-[1px] h-px bg-signal" aria-hidden />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-line-strong text-fg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
        </button>
      </div>

    </header>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ink-950 lg:hidden"
        >
          <ul className="container-x py-6">
            {nav.map((n, i) => (
              <li key={n.href} className="border-b border-line">
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-2xl ${
                    isActive(n.href) ? "text-signal" : "text-fg"
                  }`}
                >
                  <span>{n.label}</span>
                  <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
