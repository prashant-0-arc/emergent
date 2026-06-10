import { motion, AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { Heart, Sparkles } from "lucide-react";

const HEART_COUNT = 22;
const SPARKLE_COUNT = 14;
const HEART_IDS = Array.from({ length: HEART_COUNT }, () =>
  `h-${Math.random().toString(36).slice(2, 10)}`
);
const SPARKLE_IDS = Array.from({ length: SPARKLE_COUNT }, () =>
  `s-${Math.random().toString(36).slice(2, 10)}`
);

const rand = (min, max) => Math.random() * (max - min) + min;

const FloatingHeart = ({ index }) => {
  const cfg = useMemo(() => {
    const angle = rand(0, Math.PI * 2);
    const distance = rand(180, 480);
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 60;
    const size = rand(14, 30);
    const delay = 0.4 + index * 0.08;
    const duration = rand(2.6, 4.2);
    const rotate = rand(-25, 25);
    const opacity = rand(0.55, 0.95);
    const hue = ["#B76E79", "#C07C88", "#E8A4AC", "#FF98A0"][index % 4];
    return { tx, ty, size, delay, duration, rotate, opacity, hue };
  }, [index]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        color: cfg.hue,
        filter: "drop-shadow(0 4px 14px rgba(183,110,121,0.35))",
      }}
      initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
      animate={{
        x: cfg.tx,
        y: cfg.ty,
        scale: [0, 1.15, 1, 0.9, 0],
        opacity: [0, cfg.opacity, cfg.opacity, cfg.opacity * 0.7, 0],
        rotate: cfg.rotate,
      }}
      transition={{
        duration: cfg.duration,
        delay: cfg.delay,
        ease: [0.22, 1, 0.36, 1],
        repeat: Infinity,
        repeatDelay: rand(0.4, 1.4),
      }}
    >
      <Heart size={cfg.size} strokeWidth={1.4} fill={cfg.hue} fillOpacity={0.5} />
    </motion.div>
  );
};

const Sparkle = ({ index }) => {
  const cfg = useMemo(() => {
    const x = rand(-45, 45);
    const y = rand(-32, 32);
    const size = rand(10, 18);
    const delay = 0.2 + index * 0.12;
    return { x, y, size, delay };
  }, [index]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${50 + cfg.x}%`,
        top: `${50 + cfg.y}%`,
        color: "#E8A4AC",
      }}
      initial={{ scale: 0, opacity: 0, rotate: 0 }}
      animate={{
        scale: [0, 1, 0.6, 1, 0],
        opacity: [0, 1, 0.7, 1, 0],
        rotate: [0, 90, 180],
      }}
      transition={{
        duration: 2.6,
        delay: cfg.delay,
        repeat: Infinity,
        repeatDelay: rand(0.4, 1.2),
      }}
    >
      <Sparkles size={cfg.size} strokeWidth={1.4} />
    </motion.div>
  );
};

const LETTERS = ["I", " ", "l", "o", "v", "e", " ", "y", "o", "u"];

/**
 * Full-screen celebratory reveal that fires once all 7 wishes have been
 * discovered AND the user has closed the final message modal.
 */
export const LoveYouReveal = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          data-testid="love-you-reveal"
          role="dialog"
          aria-modal="true"
          aria-label="A love note"
        >
          {/* Glow backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255, 175, 187, 0.6) 0%, rgba(255, 209, 215, 0.85) 35%, rgba(253, 246, 245, 0.97) 75%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
            }}
            onClick={onClose}
            data-testid="love-you-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* Floating hearts radiating from center */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {HEART_IDS.map((id, i) => (
              <FloatingHeart key={id} index={i} />
            ))}
          </div>

          {/* Sparkles around the headline */}
          <div className="absolute inset-0 pointer-events-none">
            {SPARKLE_IDS.map((id, i) => (
              <Sparkle key={id} index={i} />
            ))}
          </div>

          {/* Main content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-sans-light text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-6"
              style={{ color: "#8A797A" }}
              data-testid="love-you-eyebrow"
            >
              and one last thing —
            </motion.div>

            <h2
              className="font-serif-display italic font-light leading-[0.95] mb-4 select-none"
              style={{
                fontSize: "clamp(4.5rem, 14vw, 11rem)",
                color: "#B76E79",
                letterSpacing: "-0.02em",
                textShadow: "0 8px 40px rgba(183,110,121,0.25)",
              }}
              data-testid="love-you-text"
            >
              {LETTERS.map((ch, i) => (
                <motion.span
                  key={`${ch}-${i}`}
                  initial={{ opacity: 0, y: 40, scale: 0.6, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  transition={{
                    delay: 0.7 + i * 0.12,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ display: "inline-block", whiteSpace: "pre" }}
                >
                  {ch}
                </motion.span>
              ))}
            </h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4, duration: 0.8 }}
              className="mx-auto h-px w-16 mb-6"
              style={{ background: "rgba(183,110,121,0.5)" }}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.9 }}
              className="font-serif-display italic font-light text-xl sm:text-2xl mb-3"
              style={{ color: "#4A3B3C" }}
              data-testid="love-you-subtitle"
            >
              Happy birthday, mahal ko.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.85, duration: 0.9 }}
              className="font-sans-light text-sm sm:text-base mb-8 max-w-lg mx-auto leading-relaxed"
              style={{ color: "#8A797A" }}
              data-testid="love-you-closing-line"
            >
              Here&apos;s to a wonderful, blessed year — full of love for you, Erika. And every year after this one.
            </motion.p>

            <motion.button
              type="button"
              data-testid="love-you-close"
              onClick={onClose}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.15, duration: 0.7 }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-sans-light text-xs tracking-[0.28em] uppercase transition-transform hover:scale-[1.04] active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg, #C07C88 0%, #B76E79 100%)",
                color: "#FDF6F5",
                boxShadow: "0 10px 28px rgba(183,110,121,0.4)",
              }}
            >
              <Heart size={12} strokeWidth={1.8} fill="#FDF6F5" />
              Hold the moment
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoveYouReveal;
