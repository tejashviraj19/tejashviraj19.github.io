import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  lede,
}: {
  index?: string;
  label: string;
  title: string;
  lede?: string;
}) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <p className="mono-label mb-3 flex items-center gap-3">
        {index && <span className="text-amber">{index}</span>}
        <span className="h-px w-8 bg-signal/50" />
        {label}
      </p>
      <h2 className="h-display text-3xl sm:text-4xl lg:text-[44px]">{title}</h2>
      {lede && <p className="mt-4 text-lg text-fg-mute">{lede}</p>}
    </Reveal>
  );
}
