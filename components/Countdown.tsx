"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TARGET_TIME, isDropped } from "@/lib/thaw";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET_TIME - Date.now());
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function Unit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-2xl sm:text-4xl tabular-nums">{value}</span>
      <span className="text-[10px] tracking-[0.2em] text-frost-blue/60 uppercase">
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return (
    <span className="text-2xl sm:text-4xl text-tiffany/40 mb-4 select-none">
      :
    </span>
  );
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [dropped, setDropped] = useState(false);

  useEffect(() => {
    const tick = () => {
      setTimeLeft(getTimeLeft());
      setDropped(isDropped());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (timeLeft === null) return null;

  if (dropped) {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="font-mono tracking-[0.3em] text-tiffany text-3xl sm:text-5xl"
      >
        OUT NOW
      </motion.p>
    );
  }

  const { days, hours, minutes, seconds } = timeLeft;

  return (
    <div className="font-mono tracking-[0.3em] text-tiffany flex items-end gap-3">
      <span className="hidden xs:contents">
        <Unit value={pad(days)} label="days" />
        <Sep />
      </span>
      <Unit value={pad(hours)} label="hrs" />
      <Sep />
      <Unit value={pad(minutes)} label="min" />
      <Sep />
      <Unit value={pad(seconds)} label="sec" />
    </div>
  );
}
