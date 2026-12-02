import type { Spec } from "@/lib/types";

export function Specs({ specs }: { specs: Spec[] }) {
  return (
    <dl className="panel divide-y divide-line bg-ink-900/70">
      {specs.map((s) => (
        <div key={s.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[190px_1fr_auto] sm:items-baseline sm:gap-4">
          <dt className="font-mono text-[11px] uppercase tracking-label text-fg-dim">{s.label}</dt>
          <dd className="text-[15px] text-fg">{s.value}</dd>
          <dd className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal/70">{s.source}</dd>
        </div>
      ))}
    </dl>
  );
}
