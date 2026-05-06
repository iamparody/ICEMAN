"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Short lyric fragments — © Drake / OVO Sound / Republic Records
const LYRICS = [
  "TIFFANY BLUE",
  "WHAT DID I MISS",
  "CALL YOUR BLUFF",
  "FREEZE THE WORLD",
  "THE ICE IS MOVING",
  "FIRST RING",
  "ICEMAN",
];

// Approx px per character in monospace 11px + tracking
const LW = 10;

type Phase = "idle" | "appear" | "freeze" | "fall";

interface Letter {
  id:   number;
  char: string;
  bx:   number;   // base left px in column
  by:   number;   // base top px in column
  fdx:  number;   // fall x drift
  fdy:  number;   // fall y distance (enough to exit)
  fs:   number;   // fall target scale
  ad:   number;   // appear stagger delay (s)
  fd:   number;   // fall stagger delay (s)
}

interface Shard {
  id:     number;
  x:      number;
  y:      number;
  dx:     number;
  dy:     number;
  rotate: number;
  shape:  number;
}

const SHARD_PATHS = [
  "M 0,0 L 9,2 L 5,12 Z",
  "M 0,4 L 8,0 L 12,9 L 3,11 Z",
  "M 1,0 L 13,3 L 11,9 L 0,7 Z",
];

// ── Single side column ────────────────────────────────────────────────────────
function Column({ initDelay }: { initDelay: number }) {
  const elRef   = useRef<HTMLDivElement>(null);
  const timerIds = useRef<ReturnType<typeof setTimeout>[]>([]);

  const [phase,   setPhase]   = useState<Phase>("idle");
  const [letters, setLetters] = useState<Letter[]>([]);
  const [shards,  setShards]  = useState<Shard[]>([]);

  // Stores timeout ID so cleanup can cancel everything
  const after = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timerIds.current.push(id);
  }, []);

  const run = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const cw = el.offsetWidth;
    const ch = el.offsetHeight;

    // Column too narrow to render — skip this cycle and retry later
    if (cw < 80) { after(run, 8000); return; }

    const lyric = LYRICS[Math.floor(Math.random() * LYRICS.length)];
    const chars = lyric.split("");
    const tw    = chars.length * LW;
    const sx    = Math.max(6, (cw - tw) / 2);
    const wy    = 100 + Math.random() * (ch * 0.35);  // random y within top 35% of col

    const lts: Letter[] = chars.map((char, i) => ({
      id:   i,
      char,
      bx:   sx + i * LW,
      by:   wy,
      fdx:  (Math.random() - 0.5) * cw * 0.85,
      fdy:  ch - wy + 120,
      fs:   1.8 + Math.random() * 1.4,
      ad:   i * 0.065,
      fd:   Math.random() * 0.28,
    }));

    setLetters(lts);
    setPhase("appear");

    const appearMs = (chars.length * 0.065 + 0.55) * 1000;

    after(() => setPhase("freeze"), appearMs);
    after(() => setPhase("fall"),   appearMs + 1000);

    // Fall runs ~1.8 s then shards spawn
    after(() => {
      setShards(Array.from({ length: 9 }, (_, i) => ({
        id:     i,
        x:      8 + Math.random() * (cw - 16),
        y:      ch - 22 - Math.random() * 55,
        dx:     (Math.random() - 0.5) * 70,
        dy:     -16 - Math.random() * 48,
        rotate: Math.random() * 360,
        shape:  i % 3,
      })));

      // Shards animate for 450ms, then reset and start next cycle
      after(() => {
        setPhase("idle");
        setLetters([]);
        setShards([]);
        after(run, 5000);
      }, 500);
    }, appearMs + 1000 + 1800);
  }, [after]);

  useEffect(() => {
    after(run, initDelay);
    return () => {
      timerIds.current.forEach(clearTimeout);
      timerIds.current = [];
    };
  }, [run, after, initDelay]);

  return (
    <div ref={elRef} className="relative w-full h-full">

      {/* ── Letters ── */}
      {letters.map((l) => (
        <motion.span
          key={l.id}
          className="absolute font-mono text-[12px] leading-none select-none"
          style={{ left: l.bx, top: l.by }}
          initial={{
            opacity: 0,
            y: 8,
            scale: 1,
            filter: "blur(0px)",
            color: "#BFE9FF",
            textShadow: "0 0 0px rgba(191,233,255,0)",
          }}
          animate={
            phase === "appear"
              ? {
                  opacity: 0.65,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  color: "#BFE9FF",
                  textShadow: "0 0 0px rgba(191,233,255,0)",
                }
              : phase === "freeze"
              ? {
                  opacity: 0.92,
                  y: 0,
                  scale: 1,
                  filter: "blur(2.5px)",
                  color: "#E8F6FF",
                  textShadow:
                    "0 0 8px rgba(191,233,255,0.9), 0 0 18px rgba(10,186,181,0.5)",
                }
              : phase === "fall"
              ? {
                  x: l.fdx,
                  y: l.fdy,
                  scale: l.fs,
                  opacity: 0,
                  filter: "blur(0px)",
                  color: "#E8F6FF",
                  textShadow: "0 0 0px rgba(191,233,255,0)",
                }
              : {}
          }
          transition={
            phase === "appear"
              ? { delay: l.ad, duration: 0.3, ease: "easeOut" }
              : phase === "freeze"
              ? { duration: 0.5, ease: "easeOut" }
              : phase === "fall"
              ? { delay: l.fd, duration: 1.5, ease: [0.28, 0.04, 0.68, 1] }
              : {}
          }
        >
          {l.char}
        </motion.span>
      ))}

      {/* ── Ice shards — appear on shatter ── */}
      <AnimatePresence>
        {shards.map((s) => (
          <motion.svg
            key={s.id}
            width="14"
            height="12"
            viewBox="0 0 14 12"
            className="absolute pointer-events-none"
            style={{ left: s.x, top: s.y }}
            initial={{ opacity: 0.8, x: 0, y: 0, rotate: 0, scale: 1 }}
            animate={{ opacity: 0, x: s.dx, y: s.dy, rotate: s.rotate, scale: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <path d={SHARD_PATHS[s.shape]} fill="rgba(191,233,255,0.75)" />
          </motion.svg>
        ))}
      </AnimatePresence>

      {/* ── Attribution — only shown while letters are on screen ── */}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.p
            key="attr"
            className="absolute bottom-4 inset-x-0 text-center
                       font-mono text-[7px] tracking-[0.10em] text-frost-blue/20 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            © Drake / OVO Sound / Republic Records
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Root — two fixed side columns, desktop only ───────────────────────────────
export default function LyricShatter() {
  return (
    <>
      {/* Left — hidden below xl where content fills the full width */}
      <div
        className="fixed top-0 left-0 h-screen z-[12] pointer-events-none
                   overflow-hidden hidden xl:block"
        style={{ width: "calc(50vw - 24rem)" }}
        aria-hidden="true"
      >
        <Column initDelay={1200} />
      </div>

      {/* Right — offset start so left/right never sync */}
      <div
        className="fixed top-0 right-0 h-screen z-[12] pointer-events-none
                   overflow-hidden hidden xl:block"
        style={{ width: "calc(50vw - 24rem)" }}
        aria-hidden="true"
      >
        <Column initDelay={4200} />
      </div>
    </>
  );
}
