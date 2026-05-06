import Navbar from "@/components/Navbar";
import IceBlock from "@/components/IceBlock";
import Countdown from "@/components/Countdown";
import AcrosticReveal from "@/components/AcrosticReveal";
import Timeline from "@/components/Timeline";
import FrostParticles from "@/components/FrostParticles";
import Tracklist from "@/components/Tracklist";
import IceCave from "@/components/IceCave";
import NotifyForm from "@/components/NotifyForm";
import LyricShatter from "@/components/LyricShatter";
import OutNowBanner from "@/components/OutNowBanner";

export default function Home() {
  return (
    <>
      <OutNowBanner />
      <IceCave />
      <LyricShatter />
      <Navbar />
      <main className="relative z-10 flex flex-col items-center bg-deep-bg">

        {/* ── HERO ── */}
        <section className="relative flex flex-col items-center justify-center gap-6 min-h-screen w-full overflow-hidden">

          {/* Background image — fan-made concept art, no official assets */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/iceman-block.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-30 select-none"
          />

          {/* Dark vignette overlay — keeps text readable, preserves ice atmosphere */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,_transparent_0%,_rgba(4,8,15,0.55)_50%,_rgba(4,8,15,0.92)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-deep-bg to-transparent" />

          {/* Stalactite ceiling — absolute inside hero, scrolls away with the section */}
          <div className="absolute top-0 inset-x-0 z-[2] pointer-events-none overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/stalactite.jpg"
              alt=""
              aria-hidden="true"
              className="w-full object-cover object-top select-none"
              style={{
                height: "340px",
                mixBlendMode: "screen",
                maskImage: "linear-gradient(to bottom, black 35%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 35%, transparent 100%)",
                opacity: 0.72,
              }}
            />
          </div>

          {/* Frost particles — behind all content */}
          <FrostParticles />

          {/* MAY 15 — icicle-drip title above the block */}
          <div className="relative z-10 flex flex-col items-center gap-1 mt-8">
            <p className="font-mono text-[10px] tracking-[0.55em] text-frost-blue/55 uppercase">
              Drop date
            </p>
            <h1
              className="iceman-title font-bold tracking-[0.22em] text-ice-white leading-none select-none"
              style={{ fontSize: "clamp(4rem, 14vw, 8rem)" }}
            >
              MAY 15
            </h1>
            {/* Icicle drips hanging from the title */}
            <svg
              viewBox="0 0 520 28"
              className="w-full max-w-xs sm:max-w-md -mt-1"
              aria-hidden="true"
              fill="none"
            >
              {[
                [28,18],[56,24],[84,14],[112,20],[148,26],[176,16],[204,22],
                [240,18],[270,26],[300,14],[330,22],[360,18],[396,24],[424,16],
                [452,20],[480,26],[508,14],
              ].map(([x, h], i) => (
                <g key={i}>
                  <line
                    x1={x} y1="0" x2={x} y2={h}
                    stroke="rgba(191,233,255,0.55)" strokeWidth="1.5"
                  />
                  <ellipse
                    cx={x} cy={h + 3} rx="2.2" ry="3.2"
                    fill="rgba(191,233,255,0.45)"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* ICEMAN subtitle */}
          <p className="relative z-10 iceman-title font-bold tracking-[0.6em] text-tiffany text-lg sm:text-2xl -mt-2">
            ICEMAN
          </p>

          {/* Animated ice block */}
          <div className="relative z-10">
            <IceBlock />
          </div>

          {/* Countdown timer */}
          <div className="relative z-10">
            <Countdown />
          </div>
        </section>

        {/* ── ACROSTIC ── */}
        <AcrosticReveal />

        {/* ── TIMELINE ── */}
        <Timeline />

        {/* ── TRACKLIST ── */}
        <Tracklist />

        {/* ── NOTIFY ── */}
        <NotifyForm />

        {/* ── FOOTER ── */}
        <footer className="w-full border-t border-white/[0.08] py-10 px-4 sm:px-8">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-frost-blue/30 uppercase leading-relaxed">
                Fan site · Not affiliated with Drake, OVO Sound, or Republic Records.
              </p>
              <p className="font-mono text-[9px] tracking-[0.18em] text-frost-blue/22 uppercase leading-relaxed mt-1">
                All music &amp; rollout content © Drake / OVO Sound / Republic Records.
              </p>
            </div>
            <span className="iceman-title shrink-0 font-bold tracking-[0.4em] text-[10px] text-ice-white/15 select-none">
              ICEMAN
            </span>
          </div>
        </footer>

      </main>
    </>
  );
}
