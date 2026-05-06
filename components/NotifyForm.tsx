"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { isDropped } from "@/lib/thaw";

const NTFY_TOPIC = "iceman-drop-may15";
const NTFY_URL   = `https://ntfy.sh/${NTFY_TOPIC}`;

const GCAL_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  "&text=ICEMAN+%E2%80%94+Drake+Album+Drops" +
  "&dates=20260515T050000Z%2F20260515T060000Z" +
  "&details=The+ice+breaks.+Drake%27s+ICEMAN+album+drops+today." +
  "&location=https%3A%2F%2Fopen.spotify.com%2Fsearch%2Ficeman%2520drake";

// ── Post-drop streaming state ─────────────────────────────────────────────────
function OutNow() {
  return (
    <section id="notify" className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-20">
      <p className="font-mono text-[10px] tracking-[0.35em] text-frost-blue/45 uppercase mb-3">
        It&apos;s here
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.18em] text-tiffany iceman-title mb-6">
        ICEMAN IS OUT NOW
      </h2>
      <div className="flex flex-wrap gap-4">
        <a
          href="https://open.spotify.com/search/iceman%20drake"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] tracking-[0.22em] uppercase
                     px-6 py-3 rounded-lg border border-tiffany/50 text-tiffany
                     hover:bg-tiffany/10 transition-colors duration-200"
        >
          Spotify ↗
        </a>
        <a
          href="https://music.apple.com/search?term=iceman+drake"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] tracking-[0.22em] uppercase
                     px-6 py-3 rounded-lg border border-frost-blue/30 text-frost-blue/70
                     hover:border-frost-blue/55 hover:text-frost-blue transition-colors duration-200"
        >
          Apple Music ↗
        </a>
      </div>
    </section>
  );
}

// ── Calendar card ─────────────────────────────────────────────────────────────
function CalendarCard() {
  return (
    <div className="flex-1 min-w-[260px] rounded-2xl border border-white/[0.14] bg-white/[0.03]
                    p-6 flex flex-col gap-4">
      {/* Icon */}
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="3" y="6" width="30" height="27" rx="4"
          stroke="rgba(191,233,255,0.35)" strokeWidth="1.5" />
        <line x1="3" y1="14" x2="33" y2="14" stroke="rgba(191,233,255,0.25)" strokeWidth="1.2" />
        <line x1="11" y1="3" x2="11" y2="10" stroke="rgba(10,186,181,0.7)" strokeWidth="2"
          strokeLinecap="round" />
        <line x1="25" y1="3" x2="25" y2="10" stroke="rgba(10,186,181,0.7)" strokeWidth="2"
          strokeLinecap="round" />
        <rect x="14" y="20" width="8" height="8" rx="1.5"
          fill="rgba(10,186,181,0.25)" stroke="rgba(10,186,181,0.6)" strokeWidth="1" />
      </svg>

      <div>
        <p className="font-bold tracking-[0.08em] text-ice-white text-sm mb-1">
          Add to Calendar
        </p>
        <p className="font-normal text-xs text-ice-white/50 leading-relaxed">
          Get a reminder on May&nbsp;15 at midnight. Works with Apple Calendar and Outlook.
        </p>
      </div>

      {/* Primary — .ics download */}
      <a
        href="/iceman-drop.ics"
        download="iceman-drop.ics"
        className="w-full text-center rounded-lg py-2.5 px-4
                   bg-tiffany/10 border border-tiffany/40 hover:bg-tiffany/20 hover:border-tiffany/65
                   font-mono text-[11px] tracking-[0.22em] text-tiffany uppercase
                   transition-all duration-200"
      >
        Download .ics
      </a>

      {/* Secondary — Google Calendar */}
      <a
        href={GCAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full text-center rounded-lg py-2 px-4
                   border border-white/[0.10] hover:border-white/[0.22]
                   font-mono text-[10px] tracking-[0.18em] text-frost-blue/45
                   hover:text-frost-blue/70 uppercase transition-all duration-200"
      >
        Google Calendar ↗
      </a>
    </div>
  );
}

// ── ntfy.sh push card ─────────────────────────────────────────────────────────
function PushCard() {
  const [copied, setCopied] = useState(false);

  function copyTopic() {
    navigator.clipboard.writeText(NTFY_TOPIC).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex-1 min-w-[260px] rounded-2xl border border-white/[0.14] bg-white/[0.03]
                    p-6 flex flex-col gap-4">
      {/* Icon */}
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M 18 6 Q 26 6 30 12 Q 34 18 30 24 L 28 30 L 18 30 L 8 30 L 6 24 Q 2 18 6 12 Q 10 6 18 6 Z"
          stroke="rgba(191,233,255,0.35)" strokeWidth="1.5" />
        <path d="M 13 6 Q 8 2 6 8" stroke="rgba(10,186,181,0.55)" strokeWidth="1.5"
          strokeLinecap="round" />
        <path d="M 23 6 Q 28 2 30 8" stroke="rgba(10,186,181,0.55)" strokeWidth="1.5"
          strokeLinecap="round" />
        <circle cx="18" cy="19" r="4" fill="rgba(10,186,181,0.25)"
          stroke="rgba(10,186,181,0.7)" strokeWidth="1.2" />
        <line x1="18" y1="30" x2="18" y2="34" stroke="rgba(191,233,255,0.35)"
          strokeWidth="2" strokeLinecap="round" />
      </svg>

      <div>
        <p className="font-bold tracking-[0.08em] text-ice-white text-sm mb-1">
          Push Notification
        </p>
        <p className="font-normal text-xs text-ice-white/50 leading-relaxed">
          Instant push the moment the ice breaks. Free, no account, no email — via{" "}
          <a
            href="https://ntfy.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-tiffany/70 hover:text-tiffany underline underline-offset-2 transition-colors duration-150"
          >
            ntfy.sh
          </a>
          .
        </p>
      </div>

      {/* Subscribe button */}
      <a
        href={NTFY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full text-center rounded-lg py-2.5 px-4
                   bg-tiffany/10 border border-tiffany/40 hover:bg-tiffany/20 hover:border-tiffany/65
                   font-mono text-[11px] tracking-[0.22em] text-tiffany uppercase
                   transition-all duration-200"
      >
        Subscribe on ntfy ↗
      </a>

      {/* Topic copy row */}
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.10]
                      bg-deep-contrast/60 px-3 py-2">
        <span className="flex-1 font-mono text-[11px] tracking-[0.14em] text-frost-blue/55 truncate">
          {NTFY_TOPIC}
        </span>
        <button
          onClick={copyTopic}
          className="shrink-0 font-mono text-[9px] tracking-[0.16em] uppercase
                     transition-colors duration-150"
          aria-label="Copy topic name"
        >
          <motion.span
            key={copied ? "ok" : "copy"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={copied ? "text-tiffany" : "text-frost-blue/40 hover:text-frost-blue/70"}
          >
            {copied ? "Copied" : "Copy"}
          </motion.span>
        </button>
      </div>

      <p className="font-mono text-[9px] tracking-[0.12em] text-frost-blue/25 leading-relaxed">
        Install the ntfy app → tap Subscribe → paste the topic above.
      </p>
    </div>
  );
}

// ── Main section ──────────────────────────────────────────────────────────────
export default function NotifyForm() {
  if (isDropped()) return <OutNow />;

  return (
    <section id="notify" className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-20">

      <p className="font-mono text-[10px] tracking-[0.35em] text-frost-blue/45 uppercase mb-3">
        Don&apos;t miss it
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.18em] text-ice-white mb-3 iceman-title">
        REMIND ME
      </h2>
      <p className="font-normal text-sm text-ice-white/50 leading-relaxed mb-10 max-w-md">
        No data collected. Pick what works for you.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <CalendarCard />
        <PushCard />
      </div>

    </section>
  );
}
