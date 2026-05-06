"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { isDropped } from "@/lib/thaw";

// ── Pre-computed crack geometry — module level avoids hydration mismatch ──────
function R(seed: number): number {
  const s = Math.sin(seed * 9301 + 49297) * 233280;
  return s - Math.floor(s);
}
const rd = (n: number) => Math.round(n * 10) / 10;

const CX = 500, CY = 390; // center in 1000×780 viewBox

const CRACKS = Array.from({ length: 16 }, (_, i) => {
  const angle   = (i / 16) * Math.PI * 2 + (R(i * 3) - 0.5) * 0.45;
  const len     = 210 + R(i * 5) * 370;
  const midFrac = 0.36 + R(i * 7) * 0.26;
  const jag     = (R(i * 11) - 0.5) * 58;
  const perp    = angle + Math.PI / 2;

  const mx = CX + len * midFrac * Math.cos(angle) + jag * Math.cos(perp);
  const my = CY + len * midFrac * Math.sin(angle) + jag * Math.sin(perp);
  const ex = CX + len * Math.cos(angle);
  const ey = CY + len * Math.sin(angle);

  return {
    d:       `M ${CX},${CY} L ${rd(mx)},${rd(my)} L ${rd(ex)},${rd(ey)}`,
    delay:   rd(R(i * 13) * 0.55),
    opacity: rd(0.16 + R(i * 17) * 0.24),
    width:   rd(0.5 + R(i * 19) * 1.1),
  };
});

// ── Component ─────────────────────────────────────────────────────────────────
export default function OutNowBanner() {
  const [dropped,   setDropped]   = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDropped(isDropped());
    const id = setInterval(() => setDropped(isDropped()), 10000);
    return () => clearInterval(id);
  }, []);

  if (!dropped || dismissed) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center
                 bg-deep-bg overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* ── Crack lines — SVG overlay behind text ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1000 780"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        {/* Central tiffany glow */}
        <radialGradient id="ont-glow" cx="50%" cy="50%" r="40%">
          <stop offset="0%"   stopColor="rgba(10,186,181,0.12)" />
          <stop offset="100%" stopColor="rgba(10,186,181,0)"    />
        </radialGradient>
        <ellipse cx={CX} cy={CY} rx="380" ry="280" fill="url(#ont-glow)" />

        {CRACKS.map((c, i) => (
          <motion.path
            key={i}
            d={c.d}
            stroke="rgba(191,233,255,0.9)"
            strokeWidth={c.width}
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: c.opacity }}
            transition={{
              pathLength: { delay: 0.3 + c.delay, duration: 0.6, ease: "easeOut" },
              opacity:    { delay: 0.3 + c.delay, duration: 0.3 },
            }}
          />
        ))}

        {/* Frost splinter tips at crack ends */}
        {CRACKS.filter((_, i) => i % 3 === 0).map((c, i) => {
          // Extract end point from path string
          const parts = c.d.split(" ");
          const ex = parseFloat(parts[parts.length - 2]);
          const ey = parseFloat(parts[parts.length - 1]);
          return (
            <motion.circle
              key={i}
              cx={ex} cy={ey} r="3"
              fill="rgba(191,233,255,0.55)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.6 }}
              transition={{ delay: 0.85 + c.delay, duration: 0.3 }}
            />
          );
        })}
      </svg>

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">

        {/* Date */}
        <motion.p
          className="font-mono text-[10px] tracking-[0.45em] text-frost-blue/50 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: "easeOut" }}
        >
          May 15, 2026
        </motion.p>

        {/* ICEMAN */}
        <motion.h1
          className="iceman-title font-bold text-ice-white select-none leading-none"
          style={{ fontSize: "clamp(4.5rem, 18vw, 10rem)", letterSpacing: "0.22em" }}
          initial={{ opacity: 0, filter: "blur(16px)", scale: 0.96 }}
          animate={{ opacity: 1, filter: "blur(0px)",  scale: 1 }}
          transition={{ delay: 1.0, duration: 1.1, ease: "easeOut" }}
        >
          ICEMAN
        </motion.h1>

        {/* OUT NOW */}
        <motion.p
          className="font-bold tracking-[0.55em] uppercase"
          style={{ fontSize: "clamp(1.4rem, 5vw, 2.8rem)", color: "#0ABAB5" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7, ease: "easeOut" }}
        >
          OUT NOW
        </motion.p>

        {/* Streaming links */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6, ease: "easeOut" }}
        >
          <a
            href="https://open.spotify.com/search/iceman%20drake"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.26em] uppercase
                       px-7 py-3 rounded-lg border border-tiffany/50 text-tiffany
                       hover:bg-tiffany/12 hover:border-tiffany/75
                       transition-all duration-200"
          >
            Stream on Spotify ↗
          </a>
          <a
            href="https://music.apple.com/search?term=iceman+drake"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.26em] uppercase
                       px-7 py-3 rounded-lg border border-frost-blue/28 text-frost-blue/65
                       hover:border-frost-blue/55 hover:text-frost-blue
                       transition-all duration-200"
          >
            Apple Music ↗
          </a>
        </motion.div>

        {/* Browse site link */}
        <motion.button
          onClick={() => setDismissed(true)}
          className="mt-6 font-mono text-[9px] tracking-[0.22em] uppercase
                     text-frost-blue/28 hover:text-frost-blue/55
                     transition-colors duration-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.6 }}
        >
          Browse site ↓
        </motion.button>
      </div>

      {/* ── Dismiss × ── */}
      <motion.button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="absolute top-5 right-5 z-20
                   w-8 h-8 rounded-full border border-white/[0.12]
                   flex items-center justify-center
                   text-frost-blue/35 hover:text-frost-blue/70
                   hover:border-white/25 transition-colors duration-200
                   font-light text-base leading-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.4 }}
      >
        ×
      </motion.button>

      {/* ── Footer attribution ── */}
      <motion.p
        className="absolute bottom-5 inset-x-0 text-center
                   font-mono text-[8px] tracking-[0.15em] text-frost-blue/20 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.6 }}
      >
        Fan site · All music © Drake / OVO Sound / Republic Records
      </motion.p>
    </motion.div>
  );
}
