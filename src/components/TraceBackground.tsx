/**
 * Decorative PCB-trace backdrop. Traces are generated deterministically (45° / 90° routing),
 * concentrated in the page margins so body copy stays legible. A few carry an animated "signal pulse".
 */
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1600;
const H = 1000;
const G = 40;

function makeTraces() {
  const r = mulberry32(20260911);
  const traces: { d: string; end: [number, number]; start: [number, number] }[] = [];
  const dirs = [
    [1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1],
  ];
  for (let i = 0; i < 30; i++) {
    const side = i % 2 === 0 ? 0 : 1;
    let x = side === 0 ? Math.round((r() * 300) / G) * G : W - Math.round((r() * 300) / G) * G;
    let y = Math.round((r() * H) / G) * G;
    const start: [number, number] = [x, y];
    let d = `M${x} ${y}`;
    let last = Math.floor(r() * 4);
    const segs = 3 + Math.floor(r() * 3);
    for (let s = 0; s < segs; s++) {
      let k = Math.floor(r() * 8);
      if (k === last) k = (k + 1) % 8;
      const [dx, dy] = dirs[k];
      const len = (1 + Math.floor(r() * 4)) * G;
      x = Math.min(W, Math.max(0, x + dx * len));
      y = Math.min(H, Math.max(0, y + dy * len));
      d += `L${x} ${y}`;
      last = k;
    }
    traces.push({ d, end: [x, y], start });
  }
  return traces;
}

const traces = makeTraces();

export function TraceBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-tech-grid absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 78% -8%, rgba(34,211,238,.10), transparent 60%), radial-gradient(700px 500px at 0% 40%, rgba(59,130,246,.08), transparent 60%), linear-gradient(180deg, transparent 60%, #060a10 100%)",
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {traces.map((t, i) => (
          <g key={i}>
            <path d={t.d} stroke="#22d3ee" strokeOpacity={0.11} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={t.start[0]} cy={t.start[1]} r={4} stroke="#22d3ee" strokeOpacity={0.22} strokeWidth={1.5} />
            <circle cx={t.end[0]} cy={t.end[1]} r={2.5} fill="#22d3ee" fillOpacity={0.25} />
            {i % 3 === 0 && (
              <path
                d={t.d}
                pathLength={100}
                stroke="#22d3ee"
                strokeOpacity={0.75}
                strokeWidth={2.2}
                strokeLinecap="round"
                className="trace-pulse"
                style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${8 + (i % 5)}s` }}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
