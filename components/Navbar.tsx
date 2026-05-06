"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getThawProgress } from "@/lib/thaw";

type Toast = "idle" | "copied" | "shared";

export default function Navbar() {
  const [progress, setProgress] = useState(0);
  const [toast, setToast]       = useState<Toast>("idle");

  useEffect(() => {
    setProgress(getThawProgress());
    const id = setInterval(() => setProgress(getThawProgress()), 1000);
    return () => clearInterval(id);
  }, []);

  const pct = Math.round(progress * 100);

  function flash(t: "copied" | "shared") {
    setToast(t);
    setTimeout(() => setToast("idle"), 2200);
  }

  async function handleShare() {
    const text = `The ice is ${pct}% thawed. ICEMAN drops May 15. 🧊`;
    const url  = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "ICEMAN", text, url });
        flash("shared");
      } else {
        await navigator.clipboard.writeText(`${text}  ${url}`);
        flash("copied");
      }
    } catch {
      // user dismissed native share sheet — no action
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-deep-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">

        {/* ICEMAN wordmark */}
        <span className="iceman-title shrink-0 text-sm font-bold tracking-[0.35em] text-ice-white sm:text-base">
          ICEMAN
        </span>

        {/* Thaw progress bar */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="relative h-[3px] w-20 overflow-hidden rounded-full bg-white/10 sm:w-32">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-tiffany"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-tiffany/40 blur-[2px]"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.22em] text-tiffany sm:text-xs">
            {pct}% THAWED
          </span>
        </div>

        {/* Right actions */}
        <div className="shrink-0 flex items-center gap-3 sm:gap-5">

          {/* Remind me anchor — hidden on xs so it doesn't crowd */}
          <a
            href="#notify"
            className="hidden xs:block whitespace-nowrap font-mono text-[10px]
                       tracking-[0.18em] text-ice-white/60 hover:text-tiffany
                       transition-colors duration-200 sm:text-xs"
          >
            REMIND ME ↓
          </a>

          {/* Share button + toast */}
          <div className="relative">
            <button
              onClick={handleShare}
              aria-label="Share this countdown"
              className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em]
                         text-ice-white/60 hover:text-tiffany transition-colors duration-200
                         sm:text-xs"
            >
              {/* Standard share icon — three nodes + two lines */}
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="11.5" cy="2.5" r="1.8" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="11.5" cy="11.5" r="1.8" stroke="currentColor" strokeWidth="1.25" />
                <circle cx="2.5"  cy="7"   r="1.8" stroke="currentColor" strokeWidth="1.25" />
                <line x1="4.2" y1="6.1" x2="9.7" y2="3.2" stroke="currentColor" strokeWidth="1.1" />
                <line x1="4.2" y1="7.9" x2="9.7" y2="10.8" stroke="currentColor" strokeWidth="1.1" />
              </svg>
              <span className="hidden sm:inline">SHARE</span>
            </button>

            {/* Toast pop */}
            <AnimatePresence>
              {toast !== "idle" && (
                <motion.span
                  key="toast"
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap
                             font-mono text-[9px] tracking-[0.18em] uppercase
                             text-tiffany border border-tiffany/35 bg-deep-bg/95
                             rounded px-2 py-0.5 pointer-events-none"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                >
                  {toast === "copied" ? "Link copied" : "Shared!"}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </nav>
  );
}
