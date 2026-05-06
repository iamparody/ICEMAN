"use client";

import { useRef, useState } from "react";
import { EVENTS, type TimelineEvent } from "@/data/timeline";

// Pre-computed at module level — Math.cos/sin called once so server and client
// produce identical strings (no floating-point JIT divergence during hydration).
const BURST_LINES = [0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
  const r1  = 22;
  const r2  = 48 + (i % 3) * 8;
  const rad = (deg * Math.PI) / 180;
  const r   = (n: number) => Math.round(n * 100) / 100; // 2 d.p. — safe for SVG
  return {
    x1:    r(100 + r1 * Math.cos(rad)),
    y1:    r(65  + r1 * Math.sin(rad)),
    x2:    r(100 + r2 * Math.cos(rad)),
    y2:    r(65  + r2 * Math.sin(rad)),
    alt:   i % 2 === 0,
    thick: i % 3 === 0,
  };
});

// ── Doodle SVG illustrations — abstract sketch art, no copyrighted imagery ──
function Doodle({ tag, title }: { tag: string; title: string }) {
  const stroke = "rgba(10,186,181,0.75)";
  const dim    = "rgba(191,233,255,0.35)";
  const w = 200; const h = 130;

  if (title.includes("Episode 1") || title.includes("Toronto")) return (
    // Ice warehouse + truck outline + radio waves
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* warehouse box */}
      <rect x="20" y="40" width="80" height="55" rx="3" stroke={dim} strokeWidth="1.8" />
      <polyline points="20,40 60,18 100,40" stroke={dim} strokeWidth="1.8" />
      <line x1="60" y1="18" x2="60" y2="40" stroke={dim} strokeWidth="1.2" />
      {/* ice block inside */}
      <rect x="38" y="62" width="22" height="22" rx="2" stroke={stroke} strokeWidth="1.5" />
      <line x1="38" y1="70" x2="60" y2="70" stroke={stroke} strokeWidth="0.8" />
      <line x1="45" y1="62" x2="45" y2="84" stroke={stroke} strokeWidth="0.8" />
      {/* truck */}
      <rect x="110" y="60" width="62" height="30" rx="3" stroke={stroke} strokeWidth="1.8" />
      <rect x="148" y="50" width="24" height="20" rx="2" stroke={stroke} strokeWidth="1.5" />
      <circle cx="122" cy="92" r="7" stroke={dim} strokeWidth="1.6" />
      <circle cx="160" cy="92" r="7" stroke={dim} strokeWidth="1.6" />
      {/* radio waves */}
      <path d="M 158,38 Q 164,32 158,26" stroke={stroke} strokeWidth="1.2" />
      <path d="M 162,41 Q 171,32 162,23" stroke={stroke} strokeWidth="1.0" />
      <path d="M 166,44 Q 178,32 166,20" stroke={stroke} strokeWidth="0.8" />
      <circle cx="156" cy="32" r="2" fill={stroke} />
    </svg>
  );

  if (title.includes("What Did I Miss") || tag === "SINGLE") return (
    // Vinyl record + music notes
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="100" cy="65" r="50" stroke={dim} strokeWidth="1.8" />
      <circle cx="100" cy="65" r="38" stroke={dim} strokeWidth="1.0" />
      <circle cx="100" cy="65" r="28" stroke={dim} strokeWidth="0.8" />
      <circle cx="100" cy="65" r="18" stroke={dim} strokeWidth="0.8" />
      <circle cx="100" cy="65" r="10" stroke={stroke} strokeWidth="1.5" />
      <circle cx="100" cy="65" r="3"  fill={stroke} />
      {/* sheen arc */}
      <path d="M 62,42 A 50,50 0 0,1 80,28" stroke="rgba(255,255,255,0.25)" strokeWidth="4" strokeLinecap="round" />
      {/* music notes */}
      <path d="M 158,22 L 158,38 M 158,38 Q 152,42 152,37 Q 152,32 158,34"
        stroke={stroke} strokeWidth="1.6" />
      <path d="M 166,16 L 166,30 M 166,30 Q 160,34 160,29 Q 160,24 166,26"
        stroke={stroke} strokeWidth="1.4" />
      <line x1="158" y1="22" x2="166" y2="16" stroke={stroke} strokeWidth="1.4" />
      {/* tiffany stones hint */}
      <path d="M 30,18 L 36,28 L 24,28 Z" stroke={stroke} strokeWidth="1.2" />
      <path d="M 44,22 L 49,30 L 39,30 Z" stroke={stroke} strokeWidth="1.0" />
      <path d="M 22,32 L 28,40 L 16,40 Z" stroke={stroke} strokeWidth="0.9" />
    </svg>
  );

  if (title.includes("Manchester")) return (
    // Gothic arches (Victoria Baths)
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[30, 72, 114, 156].map((x, i) => (
        <g key={i}>
          <path d={`M ${x},110 L ${x},55 Q ${x+16},28 ${x+32},55 L ${x+32},110`}
            stroke={i === 1 ? stroke : dim} strokeWidth={i === 1 ? "1.8" : "1.4"} />
          <line x1={x} y1="110" x2={x+32} y2="110" stroke={dim} strokeWidth="1.2" />
        </g>
      ))}
      {/* water pool */}
      <ellipse cx="100" cy="122" rx="75" ry="6" stroke={stroke} strokeWidth="1.2" />
      <path d="M 40,122 Q 60,118 80,122 Q 100,126 120,122 Q 140,118 160,122"
        stroke={stroke} strokeWidth="0.9" />
    </svg>
  );

  if (title.includes("Milan")) return (
    // Restaurant table + Pinocchio nose
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* table */}
      <line x1="30" y1="72" x2="170" y2="72" stroke={dim} strokeWidth="2.2" />
      <line x1="55" y1="72" x2="50" y2="110" stroke={dim} strokeWidth="1.6" />
      <line x1="145" y1="72" x2="150" y2="110" stroke={dim} strokeWidth="1.6" />
      {/* figure 1 */}
      <circle cx="70" cy="40" r="10" stroke={dim} strokeWidth="1.4" />
      <line x1="70" y1="50" x2="70" y2="72" stroke={dim} strokeWidth="1.4" />
      {/* Pinocchio nose on figure 1 */}
      <line x1="80" y1="40" x2="104" y2="36" stroke={stroke} strokeWidth="2.0" />
      {/* figure 2 */}
      <circle cx="130" cy="40" r="10" stroke={dim} strokeWidth="1.4" />
      <line x1="130" y1="50" x2="130" y2="72" stroke={dim} strokeWidth="1.4" />
      {/* ice cube thrown */}
      <rect x="90" y="18" width="14" height="14" rx="2" stroke={stroke} strokeWidth="1.5" />
      <line x1="90" y1="24" x2="104" y2="24" stroke={stroke} strokeWidth="0.8" />
      <line x1="97" y1="18" x2="97" y2="32" stroke={stroke} strokeWidth="0.8" />
      {/* motion lines */}
      <line x1="104" y1="22" x2="114" y2="20" stroke={stroke} strokeWidth="0.9" />
      <line x1="104" y1="25" x2="116" y2="25" stroke={stroke} strokeWidth="0.9" />
      {/* LEGACY text hint */}
      <text x="68" y="88" fill={stroke} fontSize="7" fontFamily="monospace" letterSpacing="2">LEGACY</text>
    </svg>
  );

  if (title.includes("Juno")) return (
    // Trophy
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 72,22 Q 68,50 80,68 Q 88,78 100,80 Q 112,78 120,68 Q 132,50 128,22 Z"
        stroke={stroke} strokeWidth="1.8" />
      {/* handles */}
      <path d="M 72,30 Q 52,30 52,52 Q 52,64 72,60" stroke={dim} strokeWidth="1.6" />
      <path d="M 128,30 Q 148,30 148,52 Q 148,64 128,60" stroke={dim} strokeWidth="1.6" />
      {/* stem */}
      <line x1="100" y1="80" x2="100" y2="100" stroke={dim} strokeWidth="1.8" />
      <rect x="78" y="100" width="44" height="8" rx="2" stroke={dim} strokeWidth="1.5" />
      {/* star */}
      <path d="M 100,38 L 103,47 L 113,47 L 105,53 L 108,62 L 100,56 L 92,62 L 95,53 L 87,47 L 97,47 Z"
        stroke={stroke} strokeWidth="1.2" />
      {/* ice hint */}
      <text x="82" y="116" fill={stroke} fontSize="7" fontFamily="monospace" letterSpacing="2">COMING SOON</text>
    </svg>
  );

  if (title.includes("courtside") || title.includes("Frozen court")) return (
    // Basketball hoop + ice shards
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* backboard */}
      <rect x="148" y="18" width="30" height="22" rx="2" stroke={dim} strokeWidth="1.6" />
      <rect x="154" y="22" width="18" height="12" rx="1" stroke={dim} strokeWidth="1.0" />
      {/* pole */}
      <line x1="163" y1="40" x2="163" y2="80" stroke={dim} strokeWidth="2.0" />
      {/* arm */}
      <line x1="140" y1="34" x2="163" y2="34" stroke={dim} strokeWidth="1.6" />
      {/* hoop */}
      <ellipse cx="130" cy="38" rx="16" ry="5" stroke={stroke} strokeWidth="1.8" />
      {/* net */}
      {[0,4,8,12].map(x => (
        <line key={x} x1={114+x*4} y1="38" x2={116+x*4} y2="55" stroke={dim} strokeWidth="0.8" />
      ))}
      <path d="M 114,46 Q 130,50 146,46" stroke={dim} strokeWidth="0.8" />
      {/* ice seat */}
      <rect x="28" y="62" width="82" height="42" rx="4" stroke={stroke} strokeWidth="1.8" />
      {/* ice texture lines */}
      <line x1="28" y1="76" x2="110" y2="76" stroke={stroke} strokeWidth="0.7" />
      <line x1="28" y1="90" x2="110" y2="90" stroke={stroke} strokeWidth="0.7" />
      <line x1="52" y1="62" x2="52" y2="104" stroke={stroke} strokeWidth="0.7" />
      <line x1="80" y1="62" x2="80" y2="104" stroke={stroke} strokeWidth="0.7" />
      {/* cracks */}
      <polyline points="38,78 50,86 42,98" stroke="rgba(255,255,255,0.5)" strokeWidth="1.0" />
      <polyline points="62,68 74,80 68,92" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
    </svg>
  );

  if (title.includes("Explosion") || title.includes("Downsview")) return (
    // Starburst explosion + pyro sparks
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* main burst — coordinates pre-computed at module level to avoid server/client float mismatch */}
      {BURST_LINES.map(({ x1, y1, x2, y2, alt, thick }) => (
        <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke={alt ? stroke : dim}
          strokeWidth={thick ? "2.2" : "1.2"} />
      ))}
      {/* inner glow circle */}
      <circle cx="100" cy="65" r="22" stroke={stroke} strokeWidth="1.4" />
      <circle cx="100" cy="65" r="10" fill="rgba(10,186,181,0.18)" stroke={stroke} strokeWidth="1.0" />
      {/* sparks */}
      {[[24,14],[168,18],[176,108],[30,112],[40,28],[162,28]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill={i%2===0?stroke:dim} />
      ))}
      {/* ground flash */}
      <path d="M 40,118 Q 100,108 160,118" stroke={dim} strokeWidth="1.2" />
    </svg>
  );

  if (title.includes("Release date") || title.includes("ice block")) return (
    // Large ice block + hammer hitting it
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* ice block */}
      <rect x="42" y="30" width="96" height="88" rx="5" stroke={stroke} strokeWidth="2.0" />
      {/* ice internal lines */}
      <line x1="42" y1="60" x2="138" y2="60" stroke={stroke} strokeWidth="0.7" />
      <line x1="42" y1="90" x2="138" y2="90" stroke={stroke} strokeWidth="0.7" />
      <line x1="80" y1="30" x2="80" y2="118" stroke={stroke} strokeWidth="0.7" />
      <line x1="110" y1="30" x2="110" y2="118" stroke={stroke} strokeWidth="0.7" />
      {/* cracks from impact */}
      <polyline points="90,30 82,52 95,68 78,90" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" />
      <polyline points="90,30 102,48 96,62" stroke="rgba(255,255,255,0.5)" strokeWidth="1.0" />
      {/* hammer */}
      <rect x="136" y="14" width="34" height="18" rx="3" stroke={dim} strokeWidth="1.8" />
      <line x1="153" y1="32" x2="148" y2="52" stroke={dim} strokeWidth="2.2" />
      {/* impact lines */}
      {[[-8,-6],[6,-8],[10,2],[-10,4]].map(([dx,dy],i)=>(
        <line key={i} x1={136+dx} y1={32+dy} x2={126+dx*2} y2={28+dy*2}
          stroke={stroke} strokeWidth="1.0" />
      ))}
    </svg>
  );

  if (title.includes("May 15") || title.includes("confirmed")) return (
    // Date card emerging from cracked ice — recreated from the physical card found in the installation
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* ice block base */}
      <rect x="14" y="54" width="88" height="72" rx="4" stroke={dim} strokeWidth="1.6" />
      <line x1="14" y1="76" x2="102" y2="76" stroke={dim} strokeWidth="0.7" />
      <line x1="14" y1="98" x2="102" y2="98" stroke={dim} strokeWidth="0.7" />
      <line x1="46" y1="54" x2="46" y2="126" stroke={dim} strokeWidth="0.7" />
      <line x1="74" y1="54" x2="74" y2="126" stroke={dim} strokeWidth="0.7" />
      {/* cracks from card breaking through */}
      <polyline points="58,54 50,68 62,80" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
      <polyline points="58,54 66,72 60,86" stroke="rgba(255,255,255,0.4)"  strokeWidth="0.9" />
      {/* DATE CARD — white card with red/blue bold type */}
      <rect x="94" y="8" width="96" height="112" rx="4"
        fill="rgba(255,255,255,0.97)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      {/* ICE — red */}
      <text x="102" y="42"  fill="#D63B2F" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">ICE</text>
      {/* MAN — blue */}
      <text x="102" y="66"  fill="#1E3A8A" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">MAN</text>
      {/* MAY — red */}
      <text x="102" y="90"  fill="#D63B2F" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">MAY</text>
      {/* 15 — blue, larger */}
      <text x="102" y="116" fill="#1E3A8A" fontSize="26" fontFamily="monospace" fontWeight="900" letterSpacing="1">15</text>
      {/* card shadow */}
      <rect x="96" y="12" width="96" height="112" rx="4"
        fill="rgba(0,0,0,0.25)" />
      <rect x="94" y="8" width="96" height="112" rx="4"
        fill="rgba(255,255,255,0.97)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      <text x="102" y="42"  fill="#D63B2F" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">ICE</text>
      <text x="102" y="66"  fill="#1E3A8A" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">MAN</text>
      <text x="102" y="90"  fill="#D63B2F" fontSize="22" fontFamily="monospace" fontWeight="900" letterSpacing="2">MAY</text>
      <text x="102" y="116" fill="#1E3A8A" fontSize="26" fontFamily="monospace" fontWeight="900" letterSpacing="1">15</text>
      {/* sparkles */}
      <line x1="186" y1="14" x2="186" y2="22" stroke={stroke} strokeWidth="1.2" />
      <line x1="182" y1="18" x2="190" y2="18" stroke={stroke} strokeWidth="1.2" />
      <circle cx="192" cy="28" r="2" fill={stroke} />
    </svg>
  );

  if (title.includes("cryptic") || title.includes("acrostic")) return (
    // Phone with ICEMAN spelled out vertically
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* phone outline */}
      <rect x="60" y="8" width="56" height="96" rx="8" stroke={dim} strokeWidth="1.8" />
      <rect x="66" y="16" width="44" height="72" rx="3" stroke={dim} strokeWidth="1.0" />
      <circle cx="88" cy="96" r="4" stroke={dim} strokeWidth="1.2" />
      {/* ICEMAN letters on screen */}
      {["I","C","E","M","A","N"].map((l,i) => (
        <text key={l} x="72" y={26 + i*11} fill={i < 4 ? stroke : "rgba(191,233,255,0.3)"}
          fontSize="9" fontFamily="monospace" fontWeight="bold" letterSpacing="1">
          {l} {i < 4 ? "·" : "–"} {i < 4 ? "✓" : "?"}
        </text>
      ))}
      {/* brand logos hint — simple dots representing responding brands */}
      {[140,155,155,170,140,170].map((x,i)=>(
        <circle key={i} cx={x} cy={30+Math.floor(i/2)*22} r="6"
          stroke={i<2?stroke:dim} strokeWidth="1.2" />
      ))}
      <text x="132" y="100" fill={dim} fontSize="6" fontFamily="monospace">brands respond</text>
    </svg>
  );

  // NOW — dripping ice block (default / May 5)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="52" y="14" width="96" height="86" rx="5" stroke={stroke} strokeWidth="2.0" />
      <line x1="52" y1="44" x2="148" y2="44" stroke={stroke} strokeWidth="0.8" />
      <line x1="52" y1="72" x2="148" y2="72" stroke={stroke} strokeWidth="0.8" />
      <line x1="88" y1="14" x2="88" y2="100" stroke={stroke} strokeWidth="0.8" />
      <line x1="118" y1="14" x2="118" y2="100" stroke={stroke} strokeWidth="0.8" />
      {/* drips */}
      <path d="M 72,100 C 71,112 73,120 72,128" stroke={dim} strokeWidth="1.4" />
      <ellipse cx="72" cy="132" rx="4" ry="5.5" fill={dim} />
      <path d="M 100,100 C 99,116 101,126 100,136" stroke={dim} strokeWidth="1.4" />
      <ellipse cx="100" cy="140" rx="4" ry="5.5" fill={dim} />
      <path d="M 128,100 C 127,110 129,118 128,124" stroke={dim} strokeWidth="1.2" />
      <ellipse cx="128" cy="128" rx="3.5" ry="4.5" fill={dim} />
      {/* wavy melt line */}
      <path d="M 52,72 Q 70,66 88,72 Q 106,78 124,72 Q 136,66 148,72"
        stroke="rgba(191,233,255,0.55)" strokeWidth="1.3" />
      {/* 10 days label */}
      <text x="56" y="12" fill={stroke} fontSize="7" fontFamily="monospace" letterSpacing="1">10 DAYS</text>
    </svg>
  );
}

// ── Tag colour map ──
const TAG_COLORS: Record<string, string> = {
  LIVESTREAM:    "text-tiffany border-tiffany/40",
  SINGLE:        "text-frost-blue border-frost-blue/40",
  TEASE:         "text-frost-blue border-frost-blue/40",
  STUNT:         "text-frost-blue border-frost-blue/40",
  "VIDEO SHOOT": "text-frost-blue border-frost-blue/40",
  INSTALLATION:  "text-frost-blue border-frost-blue/40",
  REVEAL:        "text-tiffany border-tiffany/40",
  CIPHER:        "text-tiffany border-tiffany/40",
  NOW:           "text-ice-white border-ice-white/40",
};

export default function Timeline() {
  const trackRef  = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = EVENTS.length;

  function scrollTo(idx: number) {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setActive(clamped);
    const card = trackRef.current?.children[clamped] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }

  return (
    <section className="w-full py-20">
      {/* Header */}
      <div className="px-4 sm:px-8 max-w-3xl mx-auto mb-10">
        <p className="font-mono text-[10px] tracking-[0.35em] text-frost-blue/45 uppercase mb-3">
          The rollout
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.18em] text-ice-white iceman-title">
          THE COLD FRONT
        </h2>
      </div>

      {/* ── Carousel track ── */}
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth
                   px-[max(1rem,calc(50vw-38rem))] pb-4
                   [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {EVENTS.map((event, i) => {
          const tagColor = TAG_COLORS[event.tag] ?? "text-frost-blue/60 border-frost-blue/30";
          const isActive = active === i;

          return (
            <div
              key={i}
              onClick={() => setActive(i)}
              className={`
                snap-center shrink-0 w-72 sm:w-80 rounded-2xl cursor-pointer
                border transition-all duration-300
                flex flex-col overflow-hidden
                ${event.highlight
                  ? "border-tiffany bg-tiffany/[0.07]"
                  : isActive
                    ? "border-white/[0.30] bg-white/[0.05]"
                    : "border-white/[0.14] bg-white/[0.02] hover:border-white/[0.26] hover:bg-white/[0.04]"}
              `}
            >
              {/* Doodle illustration area */}
              <div className="h-36 flex items-center justify-center p-4
                              border-b border-white/[0.14] bg-deep-contrast/40">
                <Doodle tag={event.tag} title={event.title} />
              </div>

              {/* Card body */}
              <div className="flex flex-col gap-2 p-5 flex-1">
                {/* Date + tag row */}
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px] tracking-[0.18em] text-frost-blue/45 uppercase">
                    {event.date}
                  </span>
                  <span className={`font-mono text-[8px] tracking-[0.16em] uppercase border rounded px-1.5 py-0.5 ${tagColor}`}>
                    {event.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold tracking-[0.03em] text-ice-white/90 text-sm leading-snug">
                  {event.title}
                </h3>

                {/* Body */}
                <p className="font-normal text-xs leading-relaxed text-ice-white/65 line-clamp-4">
                  {event.body}
                </p>

                {/* Lyric ref */}
                {event.lyricRef && (
                  <p className="font-mono text-[7px] tracking-[0.14em] text-tiffany/38 uppercase mt-auto pt-2">
                    {event.lyricRef}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Navigation controls ── */}
      <div className="flex items-center justify-center gap-6 mt-8 px-4">
        {/* Prev */}
        <button
          onClick={() => scrollTo(active - 1)}
          disabled={active === 0}
          className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center
                     text-frost-blue/60 hover:text-tiffany hover:border-tiffany/50
                     disabled:opacity-25 disabled:cursor-not-allowed transition-colors duration-200"
          aria-label="Previous event"
        >
          ‹
        </button>

        {/* Dot pagination */}
        <div className="flex gap-1.5 flex-wrap justify-center max-w-xs">
          {EVENTS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={`rounded-full transition-all duration-200
                ${active === i
                  ? "w-4 h-1.5 bg-tiffany"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"}`}
              aria-label={`Go to event ${i + 1}`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => scrollTo(active + 1)}
          disabled={active === total - 1}
          className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center
                     text-frost-blue/60 hover:text-tiffany hover:border-tiffany/50
                     disabled:opacity-25 disabled:cursor-not-allowed transition-colors duration-200"
          aria-label="Next event"
        >
          ›
        </button>
      </div>

      {/* Event counter */}
      <p className="text-center mt-3 font-mono text-[9px] tracking-[0.22em] text-frost-blue/30 uppercase">
        {active + 1} / {total}
      </p>
    </section>
  );
}
