"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { labBoards } from "@/data/pcbLab";
import { Img } from "./Img";

export function PcbGallery() {
  const [boardId, setBoardId] = useState(labBoards[0].id);
  const [viewKey, setViewKey] = useState("3d");
  const board = labBoards.find((b) => b.id === boardId)!;
  const view = board.views.find((v) => v.key === viewKey) ?? board.views[0];

  const pickBoard = (id: string) => {
    setBoardId(id);
    setViewKey("3d");
  };

  return (
    <div className="panel bg-ink-900/80">
      {/* board selector */}
      <div role="tablist" aria-label="PCB Design Lab boards" className="grid border-b border-line sm:grid-cols-4">
        {labBoards.map((b) => (
          <button
            key={b.id}
            role="tab"
            aria-selected={b.id === boardId}
            onClick={() => pickBoard(b.id)}
            className={`border-b border-line px-4 py-3 text-left transition-colors last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${
              b.id === boardId ? "bg-signal/10" : "hover:bg-ink-850"
            }`}
          >
            <span className={`block font-display text-[15px] font-semibold leading-tight ${b.id === boardId ? "text-signal" : ""}`}>{b.name}</span>
            <span className="mt-0.5 block font-mono text-[10.5px] text-fg-dim">{b.tagline}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="border-b border-line lg:border-b-0 lg:border-r">
          <div role="tablist" aria-label="Design views" className="flex flex-wrap gap-1 border-b border-line p-2">
            {board.views.map((v) => (
              <button
                key={v.key}
                role="tab"
                aria-selected={v.key === view.key}
                onClick={() => setViewKey(v.key)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  v.key === view.key ? "bg-signal text-ink-950" : "text-fg-mute hover:text-fg"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
          <div className="relative grid min-h-[260px] place-items-center bg-[#0b1220] p-3 sm:p-5">
            <AnimatePresence mode="wait">
              <motion.div key={view.src} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="w-full">
                <Img src={view.src} alt={`${board.name} — ${view.label}`} className="mx-auto block max-h-[540px] w-auto max-w-full object-contain" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute left-3 top-3 border border-signal/50 bg-ink-950/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
              {view.key === "layout" || view.key === "schematic" || view.key === "gerber" ? "KiCad export" : "KiCad 3D render"}
            </span>
          </div>
        </div>

        <div className="p-5">
          <p className="mono-label mb-2">{board.layers ?? "Board"}</p>
          <h3 className="font-display text-2xl font-semibold leading-tight">{board.name}</h3>
          <p className="mt-3 text-[15px] text-fg-mute">{board.description}</p>
          <p className="mono-label mb-2 mt-5 text-fg-dim">Key parts</p>
          <ul className="flex flex-wrap gap-1.5">
            {board.parts.map((p) => (
              <li key={p} className="chip">{p}</li>
            ))}
          </ul>
          <a href={board.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
            KiCad &amp; Gerber on GitHub ↗
          </a>
        </div>
      </div>
    </div>
  );
}
