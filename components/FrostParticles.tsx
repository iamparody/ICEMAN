"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  size: number;  // px — snowflake image size
  rotation: number;
  duration: number;
  delay: number;
  dx: number;
  dy: number;
  opacity: number;
}

function seededRand(seed: number, min: number, max: number): number {
  const s = Math.sin(seed) * 43758.5453123;
  return min + (s - Math.floor(s)) * (max - min);
}

const ALL_PARTICLES: Particle[] = Array.from({ length: 40 }, (_, i) => ({
  x:        seededRand(i * 9 + 1, 0, 100),
  y:        seededRand(i * 9 + 2, 0, 100),
  size:     seededRand(i * 9 + 3, 10, 28),
  rotation: seededRand(i * 9 + 4, 0, 360),
  duration: seededRand(i * 9 + 5, 10, 24),
  delay:    seededRand(i * 9 + 6, 0, 14),
  dx:       seededRand(i * 9 + 7, -30, 30),
  dy:       seededRand(i * 9 + 8, -50, -10),
  opacity:  seededRand(i * 9 + 9, 0.06, 0.22),
}));

export default function FrostParticles() {
  // null on server — only set after mount to avoid hydration mismatch
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = (e: MediaQueryListEvent | MediaQueryList) =>
      setCount(e.matches ? 20 : 40);
    update(mq);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Render nothing on server — particles are purely decorative
  if (count === null) return null;

  const particles = ALL_PARTICLES.slice(0, count);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            width:  p.size,
            height: p.size,
            left:   `${p.x}%`,
            top:    `${p.y}%`,
            rotate: p.rotation,
          }}
          animate={{
            x:       [0, p.dx, p.dx * 0.4, 0],
            y:       [0, p.dy, p.dy * 1.3, 0],
            opacity: [p.opacity * 0.4, p.opacity, p.opacity * 0.6, p.opacity * 0.4],
            rotate:  [p.rotation, p.rotation + 45, p.rotation + 20, p.rotation],
            scale:   [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration:   p.duration,
            delay:      p.delay,
            repeat:     Infinity,
            repeatType: "loop",
            ease:       "easeInOut",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/snowflake.jpg"
            alt=""
            className="w-full h-full object-cover select-none"
            style={{ mixBlendMode: "screen" }}
          />
        </motion.div>
      ))}
    </div>
  );
}
