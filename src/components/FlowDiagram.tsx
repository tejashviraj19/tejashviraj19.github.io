import type { FlowSpec } from "@/lib/types";

function Col({ label, items, tone }: { label: string; items: FlowSpec["inputs"]; tone: "in" | "core" | "out" }) {
  return (
    <div>
      <p className="mono-label mb-3 text-fg-dim">{label}</p>
      <ul className="space-y-3">
        {items.map((it) => (
          <li
            key={it.title}
            className={`border px-4 py-3 ${
              tone === "core" ? "border-signal/60 bg-signal/5" : "border-line-strong bg-ink-850"
            }`}
          >
            <p className="font-display text-[17px] font-semibold leading-tight">{it.title}</p>
            {it.note && <p className="mt-1 font-mono text-[11px] text-fg-mute">{it.note}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Arrow = () => (
  <div className="grid place-items-center py-1 text-signal md:py-0" aria-hidden>
    <svg width="40" height="24" viewBox="0 0 40 24" className="rotate-90 md:rotate-0">
      <path d="M0 12h32M26 5l8 7-8 7" stroke="currentColor" strokeWidth="1.5" fill="none" className="flow-line" />
    </svg>
  </div>
);

export function FlowDiagram({ flow }: { flow: FlowSpec }) {
  return (
    <figure className="panel bg-ink-900/70 p-5 sm:p-7">
      <div className="grid items-center gap-2 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
        <Col label="Inputs" items={flow.inputs} tone="in" />
        <Arrow />
        <Col label="Core" items={flow.core} tone="core" />
        <Arrow />
        <Col label="Outputs" items={flow.outputs} tone="out" />
      </div>
      <figcaption className="mt-5 border-t border-line pt-3 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">
        {flow.caption}
      </figcaption>
    </figure>
  );
}
