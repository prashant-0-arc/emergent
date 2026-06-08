import { motion } from "framer-motion";

// Palette options for tulips
const PALETTES = {
  blush: { back: "#F3C8C9", mid: "#FFB1B5", front: "#FF98A0", highlight: "#FFE2E4" },
  rose: { back: "#D88A95", mid: "#C07C88", front: "#B76E79", highlight: "#F3C8C9" },
};

/**
 * Tulip flower drawn at origin (0,0). The "head" sits above origin,
 * the stem points down from origin so the parent can position it
 * and the stem will connect toward the bouquet base.
 */
export const Tulip = ({ bloomed = false, palette = "blush" }) => {
  const c = PALETTES[palette] || PALETTES.blush;

  return (
    <motion.g
      animate={bloomed ? { scale: 1.18 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 14 }}
      style={{ transformOrigin: "0px 0px", transformBox: "fill-box" }}
    >
      {/* Outer back petals (visible behind) */}
      <path
        d="M -16 -4 Q -22 -30 -8 -46 Q 0 -52 0 -42 L 0 -4 Z"
        fill={c.back}
        stroke="#B76E79"
        strokeWidth="0.6"
        strokeOpacity="0.35"
      />
      <path
        d="M 16 -4 Q 22 -30 8 -46 Q 0 -52 0 -42 L 0 -4 Z"
        fill={c.back}
        stroke="#B76E79"
        strokeWidth="0.6"
        strokeOpacity="0.35"
      />

      {/* Bloomed extra petals (fade in on click) */}
      <motion.g
        initial={false}
        animate={{ opacity: bloomed ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <path
          d="M -22 -2 Q -34 -22 -22 -42 Q -14 -48 -10 -38 L -10 -2 Z"
          fill={c.mid}
          stroke="#B76E79"
          strokeWidth="0.6"
          strokeOpacity="0.3"
        />
        <path
          d="M 22 -2 Q 34 -22 22 -42 Q 14 -48 10 -38 L 10 -2 Z"
          fill={c.mid}
          stroke="#B76E79"
          strokeWidth="0.6"
          strokeOpacity="0.3"
        />
      </motion.g>

      {/* Middle petal layer */}
      <path
        d="M -12 -2 Q -16 -28 -4 -44 Q 0 -48 4 -44 Q 16 -28 12 -2 Z"
        fill={c.mid}
        stroke="#B76E79"
        strokeWidth="0.6"
        strokeOpacity="0.4"
      />

      {/* Front center petal */}
      <path
        d="M -8 -2 Q -10 -24 -3 -38 Q 0 -42 3 -38 Q 10 -24 8 -2 Z"
        fill={c.front}
      />

      {/* Highlight streak */}
      <path
        d="M -3 -10 Q -4 -24 0 -34"
        stroke={c.highlight}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Soft glow when bloomed */}
      <motion.circle
        cx="0"
        cy="-22"
        r="40"
        fill={c.front}
        initial={false}
        animate={{ opacity: bloomed ? 0.22 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ filter: "blur(14px)" }}
      />
    </motion.g>
  );
};

export default Tulip;
