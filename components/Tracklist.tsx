"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TRACKS, STATUS_META, type TrackStatus } from "@/data/tracklist";

type Tab = "ALL" | "SINGLES" | "LEAKED" | "RUMOURED";

const TABS: { id: Tab; label: string }[] = [
  { id: "ALL",      label: "All"      },
  { id: "SINGLES",  label: "Singles"  },
  { id: "LEAKED",   label: "Leaked"   },
  { id: "RUMOURED", label: "Rumoured" },
];

function filterTracks(tab: Tab) {
  if (tab === "ALL")      return TRACKS;
  if (tab === "SINGLES")  return TRACKS.filter(t => t.status === "SINGLE");
  if (tab === "LEAKED")   return TRACKS.filter(t => t.status === "LEAKED" || t.status === "STREAM");
  if (tab === "RUMOURED") return TRACKS.filter(t => t.status === "RUMORED");
  return TRACKS;
}

export default function Tracklist() {
  const [tab, setTab] = useState<Tab>("ALL");
  const visible = filterTracks(tab);

  return (
    <section className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-20">

      {/* Header */}
      <p className="font-mono text-[10px] tracking-[0.35em] text-frost-blue/45 uppercase mb-3">
        Known tracks · updates on drop
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.18em] text-ice-white mb-2 iceman-title">
        TRACKLIST
      </h2>
      <p className="font-mono text-[10px] tracking-[0.18em] text-frost-blue/35 uppercase mb-10">
        Confirmed singles · stream previews · leaks · rumours — not final
      </p>

      {/* Date card — recreated from the physical card Kishka found in the ice block */}
      <div className="mb-10 flex items-start gap-6">
        <div className="relative shrink-0">
          <div className="
            bg-white rounded-lg px-6 py-4
            shadow-[0_8px_40px_rgba(0,0,0,0.55)]
            border border-white/20
            rotate-[-1.5deg]
          ">
            <div className="leading-none font-black uppercase select-none tracking-wide">
              <div className="text-[1.9rem]" style={{ color: "#D63B2F" }}>ICE</div>
              <div className="text-[1.9rem]" style={{ color: "#1E3A8A" }}>MAN</div>
              <div className="text-[1.9rem] mt-1" style={{ color: "#D63B2F" }}>MAY</div>
              <div className="text-[2.4rem]" style={{ color: "#1E3A8A" }}>15</div>
            </div>
          </div>
          <div className="absolute -bottom-2 left-2 right-2 h-3 bg-black/40 blur-md rounded-full" />
        </div>
        <div className="flex flex-col justify-center gap-1 pt-2">
          <p className="font-mono text-[9px] tracking-[0.22em] text-tiffany/60 uppercase">
            Apr 21, 2026
          </p>
          <p className="font-normal text-xs text-ice-white/65 leading-relaxed max-w-[200px]">
            The card found sealed inside the ice installation on Kishka's stream.
          </p>
        </div>
      </div>

      {/* ── Tab strip ── */}
      <div className="flex gap-0 border-b border-white/[0.18] mb-8">
        {TABS.map(({ id, label }) => {
          const count = filterTracks(id).length;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`
                relative px-4 py-3 font-mono text-[10px] tracking-[0.26em] uppercase
                transition-colors duration-200
                ${tab === id ? "text-tiffany" : "text-frost-blue/38 hover:text-frost-blue/65"}
              `}
            >
              {label}
              <span className={`ml-1.5 text-[8px] ${tab === id ? "text-tiffany/60" : "text-white/20"}`}>
                {count}
              </span>
              {tab === id && (
                <motion.div
                  layoutId="tracklist-tab-underline"
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-tiffany"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Track rows ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="flex flex-col divide-y divide-white/[0.12] min-h-[200px]"
        >
          {visible.map((track) => {
            const meta = STATUS_META[track.status as TrackStatus];
            return (
              <div key={track.n} className="flex items-center gap-4 py-4">

                {/* Track number */}
                <span className="shrink-0 w-7 font-mono text-xs text-frost-blue/28 text-right">
                  {String(track.n).padStart(2, "0")}
                </span>

                {/* Title + meta */}
                <div className="flex-1 min-w-0">
                  <p className={`font-medium tracking-[0.03em] text-sm leading-snug
                    ${track.status === "RUMORED" ? "text-ice-white/42" : "text-ice-white/92"}`}>
                    {track.title}
                  </p>
                  {track.features && (
                    <p className="font-mono text-[9px] tracking-[0.16em] text-frost-blue/42 uppercase mt-0.5">
                      ft. {track.features}
                    </p>
                  )}
                  {track.note && (
                    <p className="text-[10px] text-ice-white/26 leading-snug mt-0.5">
                      {track.note}
                    </p>
                  )}
                </div>

                {/* Status badge */}
                <span className={`shrink-0 font-mono text-[8px] tracking-[0.16em] uppercase
                  border rounded px-2 py-0.5 ${meta.color}`}>
                  {meta.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Footer */}
      <div className="mt-10 pt-6 border-t border-white/[0.14] flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <p className="font-mono text-[9px] tracking-[0.18em] text-frost-blue/28 uppercase leading-relaxed">
          Fan-compiled · unconfirmed until May 15<br />
          All music © Drake / OVO Sound / Republic Records
        </p>
        <a
          href="https://genius.com/albums/Drake/Iceman"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 font-mono text-[9px] tracking-[0.22em] text-tiffany/70
                     hover:text-tiffany uppercase border border-tiffany/40
                     hover:border-tiffany/70 rounded px-3 py-1.5
                     transition-colors duration-200"
        >
          View on Genius ↗
        </a>
      </div>
    </section>
  );
}
