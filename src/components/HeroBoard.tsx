"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Img } from "./Img";

/** Crop of the original 1900-px-wide photo used for the hero image (see public/images/seisou/board-top-crop.webp). */
const CROP = { x0: 480, y0: 90, w: 890, h: 770 };
const pct = (x: number, y: number) => ({
  left: `${((x - CROP.x0) / CROP.w) * 100}%`,
  top: `${((y - CROP.y0) / CROP.h) * 100}%`,
});

interface Hotspot {
  id: string;
  ref: string;
  title: string;
  text: string;
  points: [number, number][];
}

const hotspots: Hotspot[] = [
  { id: "tc", ref: "T1–T6", title: "Thermocouple inputs", text: "Six 2-way screw terminals, one per MAX31856 converter, down the left edge.", points: [[612, 420]] },
  { id: "mx56", ref: "U3–U8", title: "6 × MAX31856", text: "Thermocouple-to-digital converters sharing one SPI bus, each with its own chip-select and 100 nF decoupling capacitor.", points: [[735, 450]] },
  { id: "esp", ref: "U1", title: "ESP32 DevKit socket", text: "Socketed ESP32-DevKit-V1. It reads all eight converters over SPI and handles the pulse, UART and single-wire inputs.", points: [[968, 385]] },
  { id: "mx65", ref: "U9–U10", title: "2 × MAX31865", text: "RTD-to-digital converters for the two RTD channels, one beside each 4-way terminal block.", points: [[870, 668], [1065, 668]] },
  { id: "rtd", ref: "RT1 · RT2", title: "RTD terminals", text: "Two 4-way screw terminal blocks along the bottom edge.", points: [[948, 762]] },
  { id: "flow", ref: "FLOW1", title: "Flow-sensor input", text: "3-way terminal. The flow signal arrives as a pulse input to the ESP32.", points: [[1208, 205]] },
  { id: "co2", ref: "CO2", title: "CO₂ sensor input", text: "4-way terminal carrying the CO₂ sensor's UART pair to the ESP32.", points: [[1205, 395]] },
  { id: "dht", ref: "DHT1", title: "Temperature / humidity", text: "3-way terminal for a DHT sensor on a single data line.", points: [[1212, 560]] },
  { id: "energy", ref: "ENERGY1", title: "Energy-meter input", text: "2-way terminal for the energy meter's pulse output.", points: [[1215, 762]] },
];

export function HeroBoard({ className = "" }: { className?: string }) {
  const [active, setActive] = useState<string>("esp");
  const current = hotspots.find((h) => h.id === active)!;

  return (
    <div className={className}>
      <div className="panel overflow-hidden bg-ink-900">
        <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">
          <span className="flex items-center gap-2">
            <span className="led h-1.5 w-1.5 rounded-full bg-signal" /> Manufactured board · V1.2
          </span>
          <span className="hidden sm:inline">79.0 × 74.5 mm · 2-layer</span>
        </div>

        <div className="relative">
          <Img
            src="/images/seisou/board-top-crop.webp"
            alt="Top view of the manufactured Seisou multi-sensor interface PCB, version 1.2"
            priority
            className="block h-auto w-full"
            width={1300}
            height={1125}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" aria-hidden />
          {hotspots.map((h) =>
            h.points.map((pt, i) => {
              const on = h.id === active;
              return (
                <button
                  key={`${h.id}-${i}`}
                  type="button"
                  onClick={() => setActive(h.id)}
                  onMouseEnter={() => setActive(h.id)}
                  onFocus={() => setActive(h.id)}
                  aria-label={`${h.ref}: ${h.title}`}
                  aria-pressed={on}
                  style={pct(pt[0], pt[1])}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span
                    className={`relative grid h-7 w-7 place-items-center rounded-full border text-[0px] transition-all ${
                      on
                        ? "border-amber bg-amber/25 shadow-[0_0_18px_rgba(245,184,61,.6)]"
                        : "border-signal/80 bg-ink-950/60 hover:bg-signal/25"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-amber" : "bg-signal"}`} />
                    {on && <span className="hot-ring absolute inset-0 rounded-full border border-amber" />}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="min-h-[108px] border-t border-line bg-ink-950/60 p-4" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <p className="font-mono text-[11px] uppercase tracking-label text-amber">{current.ref}</p>
              <p className="mt-0.5 font-display text-lg font-semibold">{current.title}</p>
              <p className="mt-1 text-sm text-fg-mute">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-2 font-mono text-[10.5px] uppercase tracking-label text-fg-dim">
        Photograph · hover or tap a marker
      </p>
    </div>
  );
}
