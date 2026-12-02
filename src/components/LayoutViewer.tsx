"use client";
import { useMemo, useState } from "react";
import layout from "@/data/seisouLayout.json";

const groups = [
  { id: "tc", label: "MAX31856 × 6", refs: ["U3", "U4", "U5", "U6", "U7", "U8"], r: 4 },
  { id: "rtd", label: "MAX31865 × 2", refs: ["U9", "U10"], r: 5 },
  { id: "esp", label: "ESP32 socket", refs: ["U1"], r: 16 },
  { id: "term", label: "Terminals", refs: ["T1", "T2", "T3", "T4", "T5", "T6", "RT1", "RT2", "DHT1", "FLOW1", "CO2", "ENERGY1"], r: 4.5 },
  { id: "cap", label: "Decoupling C7–C14", refs: ["C7", "C8", "C9", "C10", "C11", "C12", "C13", "C14"], r: 2.4 },
];

function Toggle({ on, onClick, children, swatch }: { on: boolean; onClick: () => void; children: React.ReactNode; swatch: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
        on ? "border-signal/70 text-fg" : "border-line text-fg-dim hover:text-fg-mute"
      }`}
    >
      <span className="h-2 w-2" style={{ background: on ? swatch : "transparent", border: `1px solid ${swatch}` }} />
      {children}
    </button>
  );
}

export function LayoutViewer() {
  const [top, setTop] = useState(true);
  const [bottom, setBottom] = useState(true);
  const [zones, setZones] = useState(true);
  const [labels, setLabels] = useState(false);
  const [group, setGroup] = useState<string | null>("tc");

  const refMap = useMemo(() => new Map(layout.refs.map((r) => [r.ref, r])), []);
  const g = groups.find((x) => x.id === group);
  const { width: W, height: H, stats } = layout;

  return (
    <div className="panel bg-ink-900/80">
      <div className="flex flex-wrap items-center gap-2 border-b border-line p-3">
        <Toggle on={top} onClick={() => setTop(!top)} swatch="#22d3ee">Top copper</Toggle>
        <Toggle on={bottom} onClick={() => setBottom(!bottom)} swatch="#3b82f6">Bottom copper</Toggle>
        <Toggle on={zones} onClick={() => setZones(!zones)} swatch="#8da0b8">GND pours</Toggle>
        <Toggle on={labels} onClick={() => setLabels(!labels)} swatch="#f5b83d">Ref labels</Toggle>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px]">
        <div className="relative bg-[#05141c]">
          <svg
            viewBox={`-2 -2 ${W + 4} ${H + 4}`}
            className="block h-auto w-full"
            role="img"
            aria-label="Copper layout of the sensor interface board rendered from its KiCad PCB file"
          >
            <rect x={-2} y={-2} width={W + 4} height={H + 4} fill="#05141c" />
            <rect x={0} y={0} width={W} height={H} fill="#07202b" stroke="#f5b83d" strokeWidth={0.2} />
            {bottom && (
              <g>
                {zones && <path d={layout.layers.B.zones} fill="#3b82f6" fillOpacity={0.12} />}
                <path d={layout.layers.B.tracks} stroke="#3b82f6" strokeWidth={0.2} strokeLinecap="round" fill="none" opacity={top ? 0.85 : 1} />
                <path d={layout.layers.B.pads} fill="#7fb0ff" fillOpacity={0.9} />
              </g>
            )}
            {top && (
              <g>
                {zones && <path d={layout.layers.F.zones} fill="#22d3ee" fillOpacity={0.13} />}
                <path d={layout.layers.F.tracks} stroke="#22d3ee" strokeWidth={0.2} strokeLinecap="round" fill="none" />
                <path d={layout.layers.F.pads} fill="#e6f7ff" />
              </g>
            )}
            <path d={layout.vias} fill="#f5b83d" />
            <path d={layout.viaHoles} fill="#05141c" />
            <path d={layout.holes} fill="#05141c" />

            {g &&
              g.refs.map((r) => {
                const p = refMap.get(r);
                if (!p) return null;
                const cx = p.x;
                const cy = p.y;
                return (
                  <g key={r}>
                    {r === "U1" ? (
                      <rect x={31.5} y={9.5} width={29} height={39} fill="none" stroke="#f5b83d" strokeWidth={0.35} strokeDasharray="1.2 1" />
                    ) : (
                      <circle cx={cx} cy={cy} r={g.r} fill="#f5b83d" fillOpacity={0.12} stroke="#f5b83d" strokeWidth={0.3} />
                    )}
                  </g>
                );
              })}

            {labels &&
              layout.refs.map((r) => (
                <text key={r.ref} x={r.x + 1} y={r.y - 1.2} fontSize={1.9} fill="#f5b83d" fontFamily="IBM Plex Mono, monospace" style={{ paintOrder: "stroke" }} stroke="#05141c" strokeWidth={0.5}>
                  {r.ref}
                </text>
              ))}
          </svg>
        </div>

        <aside className="border-t border-line p-4 lg:border-l lg:border-t-0">
          <p className="mono-label mb-3">Highlight</p>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
            {groups.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={group === x.id}
                onClick={() => setGroup(group === x.id ? null : x.id)}
                className={`border px-3 py-2 text-left text-sm transition-colors ${
                  group === x.id ? "border-amber bg-amber/10 text-fg" : "border-line text-fg-mute hover:border-line-strong"
                }`}
              >
                {x.label}
                <span className="block font-mono text-[10.5px] text-fg-dim">
                  {x.refs.length > 3 ? `${x.refs[0]}–${x.refs[x.refs.length - 1]}` : x.refs.join(" · ")}
                </span>
              </button>
            ))}
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4 font-mono text-[11px] text-fg-dim">
            <div><dt className="uppercase tracking-label">Outline</dt><dd className="mt-0.5 text-fg">{W} × {H} mm</dd></div>
            <div><dt className="uppercase tracking-label">Tracks</dt><dd className="mt-0.5 text-fg">{stats.trackSegments}</dd></div>
            <div><dt className="uppercase tracking-label">Top / bottom</dt><dd className="mt-0.5 text-fg">{stats.fTracks} / {stats.bTracks}</dd></div>
            <div><dt className="uppercase tracking-label">Vias</dt><dd className="mt-0.5 text-fg">{stats.vias}</dd></div>
          </dl>
        </aside>
      </div>
      <p className="border-t border-line px-4 py-2 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">
        Render generated from the board&apos;s KiCad PCB file · not a photograph
      </p>
    </div>
  );
}
