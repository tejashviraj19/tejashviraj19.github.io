/** Abstract "spec plate" card art for projects without a photograph — decorative, shows the project's key signals. */
export function PlateArt({ labels, className = "" }: { labels: string[]; className?: string }) {
  const L = labels.slice(0, 4);
  return (
    <div className={`relative overflow-hidden bg-ink-850 ${className}`}>
      <div className="bg-tech-grid absolute inset-0 opacity-70" />
      <svg viewBox="0 0 400 260" className="relative block h-full w-full" aria-hidden="true">
        <line x1={200} y1={30} x2={200} y2={230} stroke="#22d3ee" strokeOpacity={0.55} strokeWidth={2} />
        {L.map((l, i) => {
          const y = L.length === 1 ? 130 : 55 + i * (130 / (L.length - 1));
          const left = i % 2 === 0;
          const x1 = left ? 118 : 282;
          return (
            <g key={l}>
              <path d={`M${x1} ${y}H${left ? 160 : 240}L${left ? 180 : 220} ${y + (i < 2 ? 14 : -14)}H200`} stroke="#22d3ee" strokeOpacity={0.7} strokeWidth={1.6} fill="none" />
              <circle cx={200} cy={y + (i < 2 ? 14 : -14)} r={3.5} fill="#f5b83d" />
              <rect x={left ? 20 : 282} y={y - 15} width={98} height={30} fill="#0a1019" stroke="#2a4060" />
              <text x={left ? 69 : 331} y={y + 4} textAnchor="middle" fill="#e4ecf5" fontFamily="IBM Plex Mono" fontSize={12} fontWeight={500}>{l}</text>
            </g>
          );
        })}
        <path d="M0 238 Q 25 206 50 238 T 100 238 T 150 238 T 200 238 T 250 238 T 300 238 T 350 238 T 400 238" stroke="#22d3ee" strokeOpacity={0.35} strokeWidth={1.2} fill="none" />
      </svg>
    </div>
  );
}
