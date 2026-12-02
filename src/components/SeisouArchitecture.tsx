/** Block-level architecture of the multi-sensor interface board, drawn from the KiCad schematic's net names. */
const inputs = [
  { t: "Thermocouples × 6", s: "TC1 – TC6" },
  { t: "RTDs × 2", s: "RTD1 · RTD2" },
  { t: "DHT sensor", s: "temp / humidity" },
  { t: "Flow sensor", s: "pulse output" },
  { t: "Energy meter", s: "pulse output" },
  { t: "CO₂ sensor", s: "UART TX / RX" },
];

export function SeisouArchitecture() {
  const rowY = (i: number) => 36 + i * 74;
  return (
    <figure className="panel bg-ink-900/80">
      <div className="overflow-x-auto">
        <svg viewBox="0 0 1100 520" className="block min-w-[820px]" role="img" aria-label="Block diagram: six sensor input groups feed MAX31856 and MAX31865 converters or direct inputs, which connect to the ESP32, which communicates with a Raspberry Pi gateway">
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0 0L7 4L0 8z" fill="#22d3ee" />
            </marker>
          </defs>

          {/* column labels */}
          {[["FIELD SENSORS", 20], ["INTERFACE", 330], ["CONTROLLER", 700], ["SYSTEM", 950]].map(([l, x]) => (
            <text key={l as string} x={x as number} y={16} className="fill-signal" fontFamily="IBM Plex Mono" fontSize={11} letterSpacing={2}>
              {l}
            </text>
          ))}

          {/* inputs */}
          {inputs.map((n, i) => (
            <g key={n.t}>
              <rect x={20} y={rowY(i)} width={230} height={56} fill="#0d1522" stroke="#2a4060" />
              <text x={36} y={rowY(i) + 25} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={16} fontWeight={600}>{n.t}</text>
              <text x={36} y={rowY(i) + 44} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>{n.s}</text>
            </g>
          ))}

          {/* screw terminal rail */}
          <rect x={266} y={30} width={14} height={440} fill="#14301f" stroke="#2f7a4d" />
          <text transform="translate(300 250) rotate(-90)" fill="#4ca56f" fontFamily="IBM Plex Mono" fontSize={10} letterSpacing={2} textAnchor="middle">SCREW TERMINALS</text>
          {inputs.map((_, i) => (
            <line key={i} x1={250} y1={rowY(i) + 28} x2={266} y2={rowY(i) + 28} stroke="#22d3ee" strokeWidth={1.5} />
          ))}

          {/* converters */}
          <g>
            <rect x={330} y={rowY(0) - 6} width={230} height={68} fill="#0d1522" stroke="#22d3ee" />
            <text x={346} y={rowY(0) + 22} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={16} fontWeight={600}>6 × MAX31856</text>
            <text x={346} y={rowY(0) + 42} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>U3 – U8 · 100 nF each</text>
            <rect x={330} y={rowY(1) - 4} width={230} height={68} fill="#0d1522" stroke="#22d3ee" />
            <text x={346} y={rowY(1) + 24} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={16} fontWeight={600}>2 × MAX31865</text>
            <text x={346} y={rowY(1) + 44} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>U9 – U10 · 100 nF each</text>
            <rect x={330} y={rowY(2)} width={230} height={rowY(5) + 56 - rowY(2)} fill="#0d1522" stroke="#2a4060" strokeDasharray="4 4" />
            <text x={346} y={rowY(2) + 30} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={16} fontWeight={600}>Direct inputs</text>
            {["DHT_DATA", "FLOW_PULSE", "ENERGY_PULSE", "CO2_TX / CO2_RX"].map((s, i) => (
              <text key={s} x={346} y={rowY(2) + 56 + i * 24} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>{s}</text>
            ))}
          </g>

          {/* terminals → interface */}
          {[0, 1].map((i) => (
            <line key={i} x1={280} y1={rowY(i) + 28} x2={330} y2={rowY(i) + 28} stroke="#22d3ee" strokeWidth={1.6} className="flow-line" markerEnd="url(#arr)" />
          ))}
          {[2, 3, 4, 5].map((i) => (
            <line key={i} x1={280} y1={rowY(i) + 28} x2={330} y2={rowY(i) + 28} stroke="#22d3ee" strokeOpacity={0.55} strokeWidth={1.4} className="flow-line" markerEnd="url(#arr)" />
          ))}

          {/* SPI bus */}
          <rect x={590} y={rowY(0) - 6} width={8} height={rowY(1) + 64 - rowY(0)} fill="#f5b83d" fillOpacity={0.9} />
          <line x1={560} y1={rowY(0) + 28} x2={590} y2={rowY(0) + 28} stroke="#f5b83d" strokeWidth={1.6} />
          <line x1={560} y1={rowY(1) + 30} x2={590} y2={rowY(1) + 30} stroke="#f5b83d" strokeWidth={1.6} />
          <line x1={598} y1={rowY(0) + 62} x2={700} y2={rowY(0) + 62} stroke="#f5b83d" strokeWidth={1.6} className="flow-line" markerEnd="url(#arr)" />
          <text x={606} y={rowY(0) + 90} fill="#f5b83d" fontFamily="IBM Plex Mono" fontSize={10.5}>shared SPI</text>
          <text x={606} y={rowY(0) + 105} fill="#f5b83d" fontFamily="IBM Plex Mono" fontSize={10.5}>SCK·MOSI·MISO</text>
          <text x={606} y={rowY(0) + 120} fill="#f5b83d" fontFamily="IBM Plex Mono" fontSize={10.5}>+ 8 × CS</text>

          {/* direct inputs -> ESP32 */}
          <line x1={560} y1={rowY(3) + 20} x2={700} y2={rowY(3) + 20} stroke="#22d3ee" strokeWidth={1.6} className="flow-line" markerEnd="url(#arr)" />

          {/* ESP32 */}
          <rect x={700} y={30} width={200} height={440} fill="#0d1522" stroke="#22d3ee" strokeWidth={1.5} />
          <rect x={700} y={30} width={200} height={4} fill="#22d3ee" />
          <text x={720} y={72} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={20} fontWeight={600}>ESP32 DevKit V1</text>
          <text x={720} y={94} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>socketed · U1</text>
          {["SPI · 8 devices", "Pulse · flow, energy", "1-wire · DHT", "UART · CO₂ sensor", "Wi-Fi · gateway"].map((s, i) => (
            <g key={s}>
              <rect x={720} y={128 + i * 58} width={160} height={42} fill="#111c2c" stroke="#1c2b3f" />
              <text x={732} y={154 + i * 58} fill="#e4ecf5" fontFamily="IBM Plex Mono" fontSize={11.5}>{s}</text>
            </g>
          ))}

          {/* Pi */}
          <line x1={900} y1={ 128 + 4 * 58 + 21} x2={950} y2={ 128 + 4 * 58 + 21} stroke="#8da0b8" strokeWidth={1.4} strokeDasharray="5 5" className="flow-line" markerEnd="url(#arr)" />
          <rect x={950} y={300} width={140} height={104} fill="#0d1522" stroke="#2a4060" strokeDasharray="4 4" />
          <text x={964} y={334} fill="#e4ecf5" fontFamily="Space Grotesk Variable, sans-serif" fontSize={16} fontWeight={600}>Raspberry Pi</text>
          <text x={964} y={354} fill="#8da0b8" fontFamily="IBM Plex Mono" fontSize={11}>gateway</text>
          <text x={964} y={376} fill="#5d7089" fontFamily="IBM Plex Mono" fontSize={10}>beyond the PCB —</text>
          <text x={964} y={390} fill="#5d7089" fontFamily="IBM Plex Mono" fontSize={10}>system context</text>
        </svg>
      </div>
      <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">
        Block diagram · drawn from the schematic&apos;s net names · pin assignments intentionally omitted
      </figcaption>
    </figure>
  );
}
