"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getThawProgress } from "@/lib/thaw";

const ACROSTIC = [
  { letter: "I", line: "When I call your bluff — answer on the first ring" },
  { letter: "C", line: "Stop mistaking Chat for fact, reels for reality" },
  { letter: "E", line: "HErE is something you can criticize and pretend doesn't move you" },
  { letter: "M", line: "— — —" },
  { letter: "A", line: "— — —" },
  { letter: "N", line: "— — —" },
] as const;

// Render sentence with the acrostic letter highlighted in tiffany wherever it appears
function HighlightedLine({ text, letter }: { text: string; letter: string }) {
  if (text === "— — —") {
    return <span className="tracking-[0.4em] text-frost-blue/30">— — —</span>;
  }

  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;
  const ltr = letter.toUpperCase();

  while (remaining.length > 0) {
    const idx = remaining.toUpperCase().indexOf(ltr);
    if (idx === -1) {
      parts.push(<span key={key++}>{remaining}</span>);
      break;
    }
    if (idx > 0) parts.push(<span key={key++}>{remaining.slice(0, idx)}</span>);
    parts.push(
      <span key={key++} className="text-tiffany font-bold">
        {remaining[idx]}
      </span>
    );
    remaining = remaining.slice(idx + 1);
  }

  return <>{parts}</>;
}

export default function AcrosticReveal() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(getThawProgress());
    const id = setInterval(() => setProgress(getThawProgress()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-20">

      {/* Eyebrow */}
      <p className="font-mono text-[10px] tracking-[0.35em] text-frost-blue/45 uppercase mb-3">
        Apr 22, 2026
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.18em] text-ice-white mb-12 iceman-title">
        THE CIPHER
      </h2>

      <div className="flex flex-col divide-y divide-white/[0.12]">
        {ACROSTIC.map(({ letter, line }, i) => {
          const threshold = i / 6;
          const unlocked  = progress >= threshold;

          return (
            <div
              key={letter}
              className="group relative flex items-center gap-5 sm:gap-8 py-6"
            >
              {/* ── Big acrostic letter ── */}
              <motion.span
                className="shrink-0 w-14 sm:w-20 text-center font-bold leading-none select-none"
                style={{ fontSize: "clamp(3rem, 8vw, 5rem)" }}
                animate={{
                  filter:     unlocked ? "blur(0px)"  : "blur(9px)",
                  opacity:    unlocked ? 1             : 0.22,
                  color:      unlocked ? "#0ABAB5"     : "#BFE9FF",
                  textShadow: unlocked
                    ? "-2px 0 rgba(10,186,181,0.55), 2px 0 rgba(10,186,181,0.28), 0 0 22px rgba(191,233,255,0.28)"
                    : "-2px 0 rgba(10,186,181,0), 2px 0 rgba(10,186,181,0), 0 0 22px rgba(191,233,255,0)",
                }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              >
                {letter}
              </motion.span>

              {/* ── Right area ── */}
              <div className="flex-1 min-w-0">
                {unlocked ? (
                  <>
                    {/* Sentence with acrostic letter highlighted — visible by default */}
                    <motion.p
                      className="font-normal tracking-[0.03em] leading-relaxed text-sm sm:text-base text-ice-white/85"
                      initial={{ opacity: 0, filter: "blur(6px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      transition={{ duration: 1.0, ease: "easeOut", delay: 0.15 }}
                    >
                      <HighlightedLine text={line} letter={letter} />
                    </motion.p>

                    {/* Hover glassmorphism with full attribution */}
                    <div className="
                      absolute left-[4.5rem] sm:left-28 right-0 top-1/2 -translate-y-1/2 z-10
                      opacity-0 translate-y-1
                      group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-300 ease-out
                      pointer-events-none group-hover:pointer-events-auto
                      bg-deep-contrast/75 backdrop-blur-md
                      border border-white/10 rounded-xl px-5 py-4
                      shadow-[0_8px_32px_rgba(0,0,0,0.5)]
                    ">
                      <p className="text-sm font-normal tracking-[0.03em] text-ice-white/92 leading-relaxed">
                        <HighlightedLine text={line} letter={letter} />
                      </p>
                      {line !== "— — —" && (
                        <p className="mt-2 font-mono text-[8px] tracking-[0.18em] text-tiffany/40 uppercase">
                          © Drake / OVO Sound / Republic Records — fan paraphrase
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col gap-2">
                    <div className="h-2 rounded-full bg-frost-blue/10 w-3/4" />
                    <div className="h-2 rounded-full bg-frost-blue/[0.07] w-1/2" />
                  </div>
                )}
              </div>

              {/* Lock dot */}
              <motion.div
                className="shrink-0 w-2 h-2 rounded-full"
                animate={{
                  backgroundColor: unlocked ? "rgba(10,186,181,0.9)" : "rgba(191,233,255,0.15)",
                  boxShadow:       unlocked ? "0 0 8px rgba(10,186,181,0.7)" : "none",
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          );
        })}
      </div>

      <p className="mt-10 font-mono text-[9px] tracking-[0.18em] text-frost-blue/32 uppercase">
        Cryptic posts © Drake / OVO Sound — fan interpretation only
      </p>
    </section>
  );
}
