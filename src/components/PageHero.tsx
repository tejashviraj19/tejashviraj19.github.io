import { Reveal } from "./Reveal";

export function PageHero({ label, title, lede, children }: { label: string; title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <section className="container-x pb-10 pt-14 sm:pt-20">
      <Reveal>
        <p className="mono-label mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-signal/50" />
          {label}
        </p>
        <h1 className="h-display max-w-4xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {lede && <p className="mt-5 max-w-2xl text-lg text-fg-mute sm:text-xl">{lede}</p>}
        {children}
      </Reveal>
    </section>
  );
}
