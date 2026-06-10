import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * Continuously falling petals across the whole viewport.
 * Pointer events disabled. Sits behind the bouquet but above page bg.
 */
const PETAL_COUNT = 22;

const PETAL_PATH = "M 0 0 Q -6 -12 0 -22 Q 6 -12 0 0 Z";

const COLORS = ["#F3C8C9", "#FFB1B5", "#FFE0E3", "#FFD2D7", "#E8B4BC"];

const rand = (min, max) => Math.random() * (max - min) + min;

const PETAL_IDS = Array.from({ length: PETAL_COUNT }, () =>
  Math.random().toString(36).slice(2, 10)
);

const Petal = ({ index }) => {
  const cfg = useMemo(() => {
    const startX = rand(0, 100); // %
    const drift = rand(-12, 12); // %
    const size = rand(0.45, 1.1);
    const rotate = rand(-40, 40);
    const rotateEnd = rotate + rand(280, 560);
    const duration = rand(11, 22);
    const delay = -rand(0, duration); // negative so it's pre-running
    const color = COLORS[index % COLORS.length];
    const opacity = rand(0.35, 0.7);
    return { startX, drift, size, rotate, rotateEnd, duration, delay, color, opacity };
  }, [index]);

  return (
    <motion.svg
      width="22"
      height="26"
      viewBox="-12 -24 24 26"
      style={{
        position: "absolute",
        left: `${cfg.startX}%`,
        top: "-8%",
        opacity: cfg.opacity,
        pointerEvents: "none",
      }}
      initial={{ y: 0, x: 0, rotate: cfg.rotate }}
      animate={{
        y: ["0vh", "115vh"],
        x: [`0%`, `${cfg.drift * 10}%`, `${-cfg.drift * 8}%`, `${cfg.drift * 12}%`],
        rotate: [cfg.rotate, cfg.rotateEnd],
      }}
      transition={{
        duration: cfg.duration,
        delay: cfg.delay,
        repeat: Infinity,
        ease: "linear",
        times: [0, 0.33, 0.66, 1],
      }}
    >
      <g transform={`scale(${cfg.size})`}>
        <path d={PETAL_PATH} fill={cfg.color} />
        <path
          d="M 0 -2 Q -2 -10 0 -18"
          stroke="#B76E79"
          strokeWidth="0.4"
          fill="none"
          opacity="0.35"
        />
      </g>
    </motion.svg>
  );
};

export const Petals = () => {
  return (
    <div
      aria-hidden
      data-testid="petals-background"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      {Array.from({ length: PETAL_COUNT }).map((_, i) => (
        <Petal key={PETAL_IDS[i]} index={i} />
      ))}
    </div>
  );
};

export default Petals;
