"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getThawProgress, getBlur } from "@/lib/thaw";

export default function IceBlock() {
  // Start at 0 — deterministic on server and client, avoids hydration mismatch.
  // useEffect immediately corrects to real progress after mount.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(getThawProgress());
    const id = setInterval(() => setProgress(getThawProgress()), 1000);
    return () => clearInterval(id);
  }, []);

  const pct            = Math.round(progress * 100);
  const blur           = getBlur(progress);                         // 12→0 px
  const frozenOpacity  = Math.max(0.42, 0.78 - progress * 0.36);   // ice dims as thaw proceeds
  const crackOpacity   = 0.18 + progress * 0.68;
  const dripsOpacity   = Math.max(0, progress * 2.1 - 0.06);
  const glowNear       = 0.10 + progress * 0.44;

  // SVG viewBox 320×400: meltY is the Y where frozen ends and clear begins
  const meltY = (1 - progress) * 400;

  // ── Vinyl content rendered in both clip zones (defs hold the gradients) ──
  const vinylShapes = (
    <>
      {/* Album cover backing */}
      <rect x="42" y="26" width="236" height="338" rx="7" fill="url(#ib-albumBg)" />

      {/* Subtle crack-art on the cover */}
      <g stroke="rgba(10,186,181,0.16)" strokeWidth="0.65" fill="none" strokeLinecap="round">
        <polyline points="68,52 108,90 92,115 132,152" />
        <polyline points="208,48 190,82 218,108 200,142" />
        <polyline points="46,184 88,208 70,238" />
        <polyline points="254,178 228,204 248,232" />
        <polyline points="132,48 148,74 138,94" />
        <polyline points="186,320 170,348 184,364" />
      </g>

      {/* ICEMAN album title */}
      <text x="160" y="88"
        fill="#0ABAB5" fontSize="32" fontWeight="700"
        fontFamily="'Space Grotesk', sans-serif"
        textAnchor="middle" letterSpacing="8">
        ICEMAN
      </text>

      {/* Ice-drip decorations below title */}
      <g fill="#0ABAB5" opacity="0.48">
        <path d="M 87,93  L 85,107 Q 87,111 89,107  Z" />
        <path d="M 108,93 L 106,104 Q 108,108 110,104 Z" />
        <path d="M 160,93 L 158,112 Q 160,116 162,112 Z" />
        <path d="M 208,93 L 206,106 Q 208,110 210,106 Z" />
        <path d="M 228,93 L 226,102 Q 228,106 230,102 Z" />
      </g>

      {/* Vinyl record body */}
      <circle cx="160" cy="260" r="108" fill="#07070F" />

      {/* Groove rings */}
      {([98, 89, 81, 73, 65, 57, 49, 42] as number[]).map((r) => (
        <circle key={r} cx="160" cy="260" r={r}
          fill="none"
          stroke="rgba(255,255,255,0.042)"
          strokeWidth="0.75"
        />
      ))}

      {/* Vinyl sheen */}
      <circle cx="160" cy="260" r="108" fill="url(#ib-vinylSheen)" />

      {/* Record rim */}
      <circle cx="160" cy="260" r="108" fill="none"
        stroke="rgba(255,255,255,0.20)" strokeWidth="1.4" />

      {/* Catch-light arc */}
      <path d="M 68,212 A 108,108 0 0,1 116,170"
        fill="none" stroke="rgba(255,255,255,0.11)"
        strokeWidth="5" strokeLinecap="round" />

      {/* Centre label */}
      <circle cx="160" cy="260" r="34" fill="url(#ib-labelGrad)" />
      <circle cx="160" cy="260" r="34" fill="none"
        stroke="rgba(10,186,181,0.45)" strokeWidth="1" />

      {/* Spindle */}
      <circle cx="160" cy="260" r="5" fill="#020508" />
      <circle cx="160" cy="260" r="5" fill="none"
        stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />

      {/* Label text — dynamic pct updates live */}
      <text x="160" y="253"
        fill="#0ABAB5" fontSize="9" fontWeight="700"
        fontFamily="'Space Grotesk', sans-serif"
        textAnchor="middle" letterSpacing="3">
        ICEMAN
      </text>
      <text x="160" y="265"
        fill="rgba(191,233,255,0.75)" fontSize="6.2"
        fontFamily="'Space Grotesk', sans-serif"
        textAnchor="middle" letterSpacing="1.5">
        {`ICE THAWED ${pct}%`}
      </text>
      <text x="160" y="276"
        fill="rgba(191,233,255,0.38)" fontSize="5.2"
        fontFamily="'Space Grotesk', sans-serif"
        textAnchor="middle" letterSpacing="1.2">
        MAY 15 · 2026
      </text>
    </>
  );

  return (
    <motion.div
      animate={{
        boxShadow: `0 0 ${30 + progress * 50}px rgba(10,186,181,${glowNear}), 0 0 ${90 + progress * 110}px rgba(10,186,181,${glowNear * 0.28})`,
      }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative w-64 h-80 sm:w-80 sm:h-[400px] rounded-xl overflow-hidden border-2 border-white/25"
    >

      {/* ── 1. Background ── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_#091A2E_0%,_#04080F_100%)]" />

      {/* ── 2. Vinyl — split into frozen (top) and thawed (bottom) clip zones ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 320 400"
        aria-hidden="true"
      >
        <defs>
          {/* Gradients — defined once, referenced by both clip zones */}
          <linearGradient id="ib-albumBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#07121E" />
            <stop offset="100%" stopColor="#030810" />
          </linearGradient>
          <radialGradient id="ib-vinylSheen" cx="36%" cy="32%" r="60%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.16)" />
            <stop offset="55%"  stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
          <radialGradient id="ib-labelGrad" cx="50%" cy="44%" r="55%">
            <stop offset="0%"   stopColor="#112540" />
            <stop offset="100%" stopColor="#071420" />
          </radialGradient>

          {/* Clip paths — meltY updates every second via React state */}
          <clipPath id="ib-thawedClip">
            {/* Bottom portion — below the melt line (clear) */}
            <rect x="0" y={meltY} width="320" height={400 - meltY} />
          </clipPath>
          <clipPath id="ib-frozenClip">
            {/* Top portion — above the melt line (icy) */}
            <rect x="0" y="0" width="320" height={meltY} />
          </clipPath>

          {/* Frost noise filter for ice overlay */}
          <filter id="ib-frostNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.64"
              numOctaves="4" seed="9" result="n" />
            <feColorMatrix type="saturate" values="0" in="n" result="g" />
            <feBlend in="SourceGraphic" in2="g" mode="overlay" />
          </filter>
          <filter id="ib-edgeGlow">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        {/* ── Thawed zone (bottom) — crystal clear, full opacity ── */}
        <g clipPath="url(#ib-thawedClip)">
          {vinylShapes}
        </g>

        {/* ── Frozen zone (top) — blurred, dimmed ── */}
        <motion.g
          clipPath="url(#ib-frozenClip)"
          animate={{
            filter:  `blur(${blur}px)`,
            opacity: frozenOpacity,
          }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {vinylShapes}
        </motion.g>

        {/* ── Ice overlay — frost texture + fill, clipped to frozen zone only ── */}
        <g clipPath="url(#ib-frozenClip)">
          {/* Blue-tinted ice body */}
          <rect x="0" y="0" width="320" height="400"
            fill="rgba(155,210,245,0.13)" />
          {/* Frost noise */}
          <rect x="0" y="0" width="320" height="400"
            fill="rgba(255,255,255,0.09)"
            filter="url(#ib-frostNoise)" />
        </g>
      </svg>

      {/* ── 3. Ice rim / edge highlights — filter defined locally to avoid cross-SVG ref ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 400"
        aria-hidden="true"
      >
        <defs>
          <filter id="ib-rimGlow">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>
        {/* Outer bright rim */}
        <rect x="1.5" y="1.5" width="317" height="397" rx="9"
          fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth="2.8" />
        {/* Soft inner glow — filter now defined in this same SVG */}
        <rect x="4" y="4" width="312" height="392" rx="8"
          fill="none" stroke="rgba(220,242,255,0.38)" strokeWidth="7"
          filter="url(#ib-rimGlow)" />
        {/* Top face — strongest */}
        <rect x="4" y="1.5" width="312" height="5" rx="2"
          fill="rgba(255,255,255,0.58)" />
        {/* Left face */}
        <rect x="1.5" y="4" width="5" height="392"
          fill="rgba(255,255,255,0.32)" />
        {/* Right face */}
        <rect x="313.5" y="4" width="5" height="392"
          fill="rgba(255,255,255,0.18)" />
        {/* Bottom */}
        <rect x="4" y="394" width="312" height="4" rx="2"
          fill="rgba(255,255,255,0.14)" />
      </svg>

      {/* ── 4. Cracks — opacity grows with progress ── */}
      <motion.svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 400"
        aria-hidden="true"
        animate={{ opacity: crackOpacity }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <g stroke="rgba(255,255,255,0.62)" strokeLinecap="round" fill="none">
          <polyline strokeWidth="1.4"
            points="160,400 154,360 168,324 148,288 164,250 146,214" />
          <polyline strokeWidth="0.80" opacity="0.76"
            points="154,360 124,344 108,348" />
          <polyline strokeWidth="0.65" opacity="0.56"
            points="148,288 114,274 96,278" />
          <polyline strokeWidth="0.45" opacity="0.40"
            points="114,274 106,260" />
          <polyline strokeWidth="0.80" opacity="0.76"
            points="168,324 198,308 214,314" />
          <polyline strokeWidth="0.65" opacity="0.56"
            points="164,250 190,238 205,244" />
          <polyline strokeWidth="0.90" opacity="0.66"
            points="84,400 88,364 76,336 82,308" />
          <polyline strokeWidth="0.52" opacity="0.42"
            points="76,336 56,328 48,333" />
          <polyline strokeWidth="0.90" opacity="0.66"
            points="236,400 232,366 246,340 240,314" />
          <polyline strokeWidth="0.52" opacity="0.42"
            points="246,340 268,334" />
          <polyline strokeWidth="0.45" opacity="0.40"
            points="146,214 137,198 148,186" />
          <polyline strokeWidth="0.40" opacity="0.34"
            points="146,214 165,204 174,192" />
        </g>
      </motion.svg>

      {/* ── 5. Melt zone ── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 400"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ib-meltGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#0ABAB5" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0ABAB5" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        <rect x="0" y={meltY} width="320" height={400 - meltY}
          fill="url(#ib-meltGrad)" />
        {/* Wavy boundary line */}
        <path
          d={`M 0,${meltY} C 35,${meltY - 10} 75,${meltY + 8}  115,${meltY - 6} C 155,${meltY - 14} 195,${meltY + 9}  235,${meltY - 5} C 268,${meltY - 12} 300,${meltY + 7}  320,${meltY}`}
          stroke="rgba(191,233,255,0.55)" strokeWidth="1.5" fill="none"
        />
        {/* Puddle */}
        <ellipse cx="160" cy="397" rx="68" ry="5.5"
          fill="rgba(10,186,181,0.22)" />
        <ellipse cx="154" cy="396" rx="36" ry="2.5"
          fill="rgba(191,233,255,0.14)" />
      </svg>

      {/* ── 6. Water drips — SVG native animate (SVG coordinate space) ── */}
      <motion.svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 320 400"
        aria-hidden="true"
        animate={{ opacity: dripsOpacity }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        {/* Wet trails */}
        <g fill="none" strokeLinecap="round">
          <path d="M 10,70  C 9,100 11,132 9,162 C 7,190 10,218 8,248"
            stroke="rgba(191,233,255,0.40)" strokeWidth="1.4" />
          <path d="M 310,105 C 309,132 311,162 309,190 C 307,216 310,240 308,266"
            stroke="rgba(191,233,255,0.36)" strokeWidth="1.2" />
          <path d="M 118,10  C 116,36 120,64 117,92 C 114,118 118,140 116,168"
            stroke="rgba(191,233,255,0.38)" strokeWidth="1.3" />
          <path d="M 198,14  C 196,42 200,72 197,98 C 194,122 198,146 196,174"
            stroke="rgba(191,233,255,0.34)" strokeWidth="1.2" />
          <path d="M 56,348  C 55,363 57,377 55,394"
            stroke="rgba(191,233,255,0.28)" strokeWidth="1.1" />
          <path d="M 258,356 C 257,370 259,383 257,398"
            stroke="rgba(191,233,255,0.24)" strokeWidth="1.0" />
          <path d="M 148,374 C 147,384 149,393 148,400"
            stroke="rgba(191,233,255,0.30)" strokeWidth="1.5" />
          <path d="M 172,378 C 171,387 173,396 172,400"
            stroke="rgba(191,233,255,0.24)" strokeWidth="1.2" />
          <path d="M 134,382 C 133,390 135,397 134,400"
            stroke="rgba(191,233,255,0.20)" strokeWidth="1.0" />
        </g>

        {/* Drip 1 — left face, 4.2 s */}
        <ellipse cx="8" cy="70" rx="3.2" ry="0" fill="rgba(191,233,255,0.58)" opacity="0">
          <animate attributeName="cy"    values="70;70;248;248"        keyTimes="0;0.05;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;5.5;6.8;0"          keyTimes="0;0.05;0.88;1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.05;0.86;1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="7" cy="70" rx="1.1" ry="0" fill="rgba(255,255,255,0.65)" opacity="0">
          <animate attributeName="cy"    values="70;70;246;246"        keyTimes="0;0.05;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;1.8;2.2;0"          keyTimes="0;0.05;0.88;1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.7;0.7;0"        keyTimes="0;0.05;0.86;1" dur="4.2s" begin="0s"   repeatCount="indefinite" />
        </ellipse>

        {/* Drip 2 — right face, 3.8 s, offset 1.8 s */}
        <ellipse cx="309" cy="105" rx="3.0" ry="0" fill="rgba(191,233,255,0.54)" opacity="0">
          <animate attributeName="cy"    values="105;105;266;266"      keyTimes="0;0.05;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="3.8s" begin="1.8s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;5;6.2;0"            keyTimes="0;0.05;0.88;1" dur="3.8s" begin="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.05;0.86;1" dur="3.8s" begin="1.8s" repeatCount="indefinite" />
        </ellipse>

        {/* Drip 3 — top left-centre, 4.0 s, offset 0.8 s */}
        <ellipse cx="116" cy="10" rx="3.4" ry="0" fill="rgba(191,233,255,0.56)" opacity="0">
          <animate attributeName="cy"    values="10;10;168;168"        keyTimes="0;0.06;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;6;7;0"              keyTimes="0;0.06;0.88;1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.06;0.86;1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="115" cy="10" rx="1.2" ry="0" fill="rgba(255,255,255,0.62)" opacity="0">
          <animate attributeName="cy"    values="10;10;166;166"        keyTimes="0;0.06;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;2;2.4;0"            keyTimes="0;0.06;0.88;1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.68;0.68;0"      keyTimes="0;0.06;0.86;1" dur="4.0s" begin="0.8s" repeatCount="indefinite" />
        </ellipse>

        {/* Drip 4 — top right-centre, 3.6 s, offset 2.6 s */}
        <ellipse cx="196" cy="14" rx="2.9" ry="0" fill="rgba(191,233,255,0.52)" opacity="0">
          <animate attributeName="cy"    values="14;14;174;174"        keyTimes="0;0.06;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="3.6s" begin="2.6s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;4.8;6;0"            keyTimes="0;0.06;0.88;1" dur="3.6s" begin="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.06;0.86;1" dur="3.6s" begin="2.6s" repeatCount="indefinite" />
        </ellipse>

        {/* Drip 5 — bottom-left, 2.8 s, offset 1.1 s */}
        <ellipse cx="55" cy="348" rx="2.6" ry="0" fill="rgba(191,233,255,0.50)" opacity="0">
          <animate attributeName="cy"    values="348;348;394;394"      keyTimes="0;0.07;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="2.8s" begin="1.1s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;4.2;5.2;0"          keyTimes="0;0.07;0.88;1" dur="2.8s" begin="1.1s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.07;0.86;1" dur="2.8s" begin="1.1s" repeatCount="indefinite" />
        </ellipse>

        {/* Drip 6 — bottom-right, 2.5 s, offset 3.2 s */}
        <ellipse cx="257" cy="356" rx="2.6" ry="0" fill="rgba(191,233,255,0.46)" opacity="0">
          <animate attributeName="cy"    values="356;356;398;398"      keyTimes="0;0.07;0.88;1" calcMode="spline" keySplines="0 0 1 1;0.42 0 1 1;0 0 1 1" dur="2.5s" begin="3.2s" repeatCount="indefinite" />
          <animate attributeName="ry"    values="0;4;5;0"              keyTimes="0;0.07;0.88;1" dur="2.5s" begin="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0"            keyTimes="0;0.07;0.86;1" dur="2.5s" begin="3.2s" repeatCount="indefinite" />
        </ellipse>
      </motion.svg>

      {/* ── % THAWED label ── */}
      <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none">
        <span className="font-mono tracking-widest text-xs text-tiffany/85 uppercase">
          {pct}% THAWED
        </span>
      </div>
    </motion.div>
  );
}
