"use client";
import { useEffect, useRef } from "react";

/** Oscilloscope-style canvas: graticule + two animated channels. Pauses off-screen; static when reduced-motion. */
export function Waveform({
  height = 120,
  className = "",
  label = "CH1 · CH2",
}: {
  height?: number;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let visible = true;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // graticule
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(34,211,238,0.09)";
      const cols = 12;
      const rows = 4;
      for (let i = 0; i <= cols; i++) {
        ctx.beginPath();
        ctx.moveTo((w / cols) * i, 0);
        ctx.lineTo((w / cols) * i, h);
        ctx.stroke();
      }
      for (let j = 0; j <= rows; j++) {
        ctx.beginPath();
        ctx.moveTo(0, (h / rows) * j);
        ctx.lineTo(w, (h / rows) * j);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(34,211,238,0.22)";
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // CH1: slightly noisy sine (sensor signal)
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const p = x / w;
        const y =
          h / 2 +
          Math.sin(p * Math.PI * 6 + t) * h * 0.26 +
          Math.sin(p * Math.PI * 23 + t * 2.3) * h * 0.035;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 1.6;
      ctx.shadowColor = "rgba(34,211,238,.7)";
      ctx.shadowBlur = 7;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // CH2: pulse train (digital / SPI clock feel)
      const half = w / 18;
      const off = (t * 40) % (half * 2);
      const yHi = h * 0.66;
      const yLo = h * 0.86;
      const cl = (v: number) => Math.min(w, Math.max(0, v));
      let x = -off;
      let hiState = false;
      ctx.beginPath();
      ctx.moveTo(cl(x), hiState ? yHi : yLo);
      while (x < w + half) {
        x += half;
        ctx.lineTo(cl(x), hiState ? yHi : yLo);
        hiState = !hiState;
        ctx.lineTo(cl(x), hiState ? yHi : yLo);
      }
      ctx.strokeStyle = "rgba(245,184,61,.85)";
      ctx.lineWidth = 1.3;
      ctx.stroke();
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      last = now;
      t += 0.045;
      draw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className={`relative border border-line bg-ink-900/80 ${className}`}>
      <canvas ref={ref} role="img" aria-label="Decorative oscilloscope waveform" style={{ width: "100%", height }} className="block" />
      <span className="pointer-events-none absolute left-2 top-1.5 font-mono text-[10px] uppercase tracking-label text-signal/70">
        {label}
      </span>
      <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[10px] uppercase tracking-label text-fg-dim">
        1 ms/div
      </span>
    </div>
  );
}
