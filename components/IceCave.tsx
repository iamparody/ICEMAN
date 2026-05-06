"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useAnimate } from "framer-motion";
import { useState } from "react";

// ── Seeded deterministic RNG — module-level so server = client, no hydration issues ──
function R(seed: number, min: number, max: number): number {
  const s = Math.sin(seed * 9301 + 49297) * 233280;
  return min + ((s - Math.floor(s)) * (max - min));
}
const ri = (seed: number, min: number, max: number) =>
  Math.round(R(seed, min, max));
const rf = (seed: number, min: number, max: number) =>
  Math.round(R(seed, min, max) * 100) / 100;

// ── Pre-computed geometry for falling icicles ─────────────────────────────────
const STALACTITES = Array.from({ length: 32 }, (_, i) => ({
  x:  rf(i * 7 + 0, 4, 96),
  w:  ri(i * 7 + 1, 16, 60),
  h:  ri(i * 7 + 2, 50, 220),
  op: rf(i * 7 + 3, 0.35, 0.80),
}));

function stalPath(w: number, h: number): string {
  const cx  = w / 2;
  const bx  = +(w * 0.13).toFixed(1);
  const cy1 = +(h * 0.35).toFixed(1);
  const cy2 = +(h - 6).toFixed(1);
  return `M 0,0 L ${w},0 C ${w},${cy1} ${cx + bx},${cy2} ${cx},${h} C ${cx - bx},${cy2} 0,${cy1} 0,0 Z`;
}

interface Faller { id: number; stalIdx: number; }

export default function IceCave() {
  const [fallers, setFallers] = useState<Faller[]>([]);
  const [ceilRef, animateCeil] = useAnimate();
  const nextId = useRef(0);

  const shake = useCallback(
    (intensity: number) => {
      if (!ceilRef.current) return;
      const d = intensity;
      animateCeil(
        ceilRef.current,
        { x: [-d, d, -d * 0.6, d * 0.6, -d * 0.3, 0] },
        { duration: 0.5, ease: "easeOut" },
      );
    },
    [animateCeil, ceilRef],
  );

  const dropIcicles = useCallback(() => {
    shake(3.5);
    const n = Math.random() < 0.35 ? 2 : 1;
    const pool = Array.from({ length: STALACTITES.length }, (_, i) => i);
    const picks: number[] = [];
    for (let k = 0; k < n; k++) {
      const j = Math.floor(Math.random() * pool.length);
      picks.push(pool.splice(j, 1)[0]);
    }
    const batch: Faller[] = picks.map(stalIdx => ({ id: nextId.current++, stalIdx }));
    setFallers(prev => [...prev, ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map(f => f.id));
      setFallers(prev => prev.filter(f => !ids.has(f.id)));
    }, 2400);
  }, [shake]);

  useEffect(() => {
    const tremor = setInterval(() => shake(1.2), 2500);
    const drop   = setInterval(dropIcicles, 9000 + Math.random() * 6000);
    return () => { clearInterval(tremor); clearInterval(drop); };
  }, [shake, dropIcicles]);

  return (
    <>
      {/* ── Cave atmosphere — fixed, behind all content ───────────────────── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 w-40 sm:w-64
          bg-gradient-to-r from-[#02050A] via-[rgba(5,12,22,0.75)] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-40 sm:w-64
          bg-gradient-to-l from-[#02050A] via-[rgba(5,12,22,0.75)] to-transparent" />
        <div className="absolute inset-0
          bg-[radial-gradient(ellipse_70%_45%_at_50%_50%,rgba(10,186,181,0.04)_0%,transparent_70%)]" />
      </div>

      {/* ── Falling icicles — fixed so they can drop across the full viewport ── */}
      <div
        ref={ceilRef}
        className="fixed top-0 inset-x-0 z-[22] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {fallers.map(({ id, stalIdx }) => {
          const ic  = STALACTITES[stalIdx];
          const p   = stalPath(ic.w, ic.h);
          const rot = (stalIdx % 2 === 0 ? 1 : -1) * (4 + (stalIdx % 8));
          return (
            <motion.div
              key={id}
              className="absolute top-0"
              style={{ left: `${ic.x}%`, translateX: "-50%" }}
              initial={{ y: ic.h + 38, opacity: ic.op }}
              animate={{ y: 1300, opacity: 0, rotate: rot }}
              transition={{ duration: 2.0, ease: [0.22, 0.05, 0.72, 1] }}
            >
              <svg width={ic.w} height={ic.h + 12} viewBox={`0 0 ${ic.w} ${ic.h + 12}`} fill="none">
                <defs>
                  <linearGradient id={`fall-grad-${id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"  stopColor="#8CC8E8" stopOpacity="0.90" />
                    <stop offset="100%" stopColor="#E8F6FF" stopOpacity="0.30" />
                  </linearGradient>
                </defs>
                <path d={p} fill={`url(#fall-grad-${id})`} />
                <ellipse cx={ic.w / 2} cy={ic.h - 3} rx={2.5} ry={4} fill="rgba(230,248,255,0.85)" />
              </svg>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
