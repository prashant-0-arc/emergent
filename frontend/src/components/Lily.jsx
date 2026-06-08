import { motion } from "framer-motion";

const PALETTES = {
  cream: {
    petal: "#FFF6F0",
    petalEdge: "#F3C8C9",
    stroke: "#C99CA4",
    veins: "#C07C88",
    center: "#D4A574",
    stamen: "#B76E79",
    pollen: "#E0A4AC",
  },
  blush: {
    petal: "#FFE0E3",
    petalEdge: "#F3A8B0",
    stroke: "#B76E79",
    veins: "#9D5D67",
    center: "#C9985C",
    stamen: "#9D5D67",
    pollen: "#C07C88",
  },
};

const PETAL_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Lily flower at origin. 6 petals radiating outward, with stamens in center.
 */
export const Lily = ({ bloomed = false, palette = "cream" }) => {
  const c = PALETTES[palette] || PALETTES.cream;

  return (
    <motion.g
      animate={bloomed ? { scale: 1.2, rotate: 8 } : { scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 130, damping: 13 }}
      style={{ transformOrigin: "0px 0px", transformBox: "fill-box" }}
    >
      {/* Outer 6 petals */}
      {PETAL_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <g
            style={{
              transform: bloomed ? "scale(1.08)" : "scale(1)",
              transformOrigin: "0px 0px",
              transformBox: "fill-box",
              transition: "transform 0.6s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <path
              d="M 0 0 Q -10 -16 -6 -38 Q -2 -50 0 -52 Q 2 -50 6 -38 Q 10 -16 0 0 Z"
              fill={c.petal}
              stroke={c.stroke}
              strokeWidth="0.7"
            />
            {/* Veins */}
            <path
              d="M 0 -4 Q -2 -22 0 -46"
              stroke={c.veins}
              strokeWidth="0.6"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M 0 -8 Q -3 -20 -3 -32"
              stroke={c.veins}
              strokeWidth="0.4"
              fill="none"
              opacity="0.35"
            />
            <path
              d="M 0 -8 Q 3 -20 3 -32"
              stroke={c.veins}
              strokeWidth="0.4"
              fill="none"
              opacity="0.35"
            />
            {/* Edge tint */}
            <path
              d="M -5 -34 Q -2 -48 0 -50 Q 2 -48 5 -34"
              stroke={c.petalEdge}
              strokeWidth="1.2"
              fill="none"
              opacity="0.7"
            />
          </g>
        </g>
      ))}

      {/* Center stamens */}
      <g>
        {PETAL_ANGLES.map((angle) => (
          <g key={`s-${angle}`} transform={`rotate(${angle + 30})`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-10"
              stroke={c.stamen}
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-11" r="1.6" fill={c.pollen} />
          </g>
        ))}
        <circle cx="0" cy="0" r="3.2" fill={c.center} />
        <circle cx="-1" cy="-1" r="1.2" fill="#FFE9D2" opacity="0.7" />
      </g>

      {/* Glow when bloomed */}
      <motion.circle
        cx="0"
        cy="-20"
        r="46"
        fill={c.petalEdge}
        initial={false}
        animate={{ opacity: bloomed ? 0.28 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ filter: "blur(16px)" }}
      />
    </motion.g>
  );
};

export default Lily;
