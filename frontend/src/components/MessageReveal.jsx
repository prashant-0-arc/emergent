import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";

/**
 * Glassmorphism modal revealing a flower's personalized birthday message.
 * Shows AFTER a flower has zoomed/bloomed.
 */
export const MessageReveal = ({ flower, onClose }) => {
  return (
    <AnimatePresence>
      {flower && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          data-testid="message-reveal-overlay"
        >
          {/* Soft backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255, 209, 215, 0.55) 0%, rgba(253, 246, 245, 0.85) 60%, rgba(253, 246, 245, 0.95) 100%)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            onClick={onClose}
            data-testid="message-reveal-backdrop"
          />

          {/* Card */}
          <motion.div
            data-testid="message-reveal-card"
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl px-9 py-10 text-center"
            style={{
              background: "rgba(253, 246, 245, 0.72)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              border: "1px solid rgba(183, 110, 121, 0.22)",
              boxShadow:
                "0 30px 80px -20px rgba(183,110,121,0.35), 0 8px 24px rgba(183,110,121,0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <button
              type="button"
              data-testid="close-message-button"
              onClick={onClose}
              aria-label="Close message"
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#FFE0E3]/60 transition-colors"
              style={{ color: "#B76E79" }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>

            <div className="flex items-center justify-center mb-5">
              <div
                className="flex items-center gap-2 px-3 py-1 rounded-full"
                style={{
                  background: "rgba(183,110,121,0.08)",
                  border: "1px solid rgba(183,110,121,0.18)",
                }}
              >
                <Heart size={11} strokeWidth={1.8} style={{ color: "#B76E79" }} />
                <span
                  className="font-sans-light text-[10px] tracking-[0.28em] uppercase"
                  style={{ color: "#8A797A" }}
                  data-testid="message-flower-title"
                >
                  {flower.title}
                </span>
              </div>
            </div>

            <h2
              className="font-serif-display text-2xl sm:text-3xl font-light italic mb-5 leading-tight"
              style={{ color: "#B76E79" }}
              data-testid="message-flower-type"
            >
              A {flower.type} just for you
            </h2>

            <p
              className="font-sans-light text-base sm:text-lg leading-relaxed"
              style={{ color: "#4A3B3C" }}
              data-testid="message-text"
            >
              {flower.message}
            </p>

            <div
              className="mx-auto mt-7 h-px w-12"
              style={{ background: "rgba(183,110,121,0.4)" }}
            />

            <button
              type="button"
              data-testid="continue-button"
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2 rounded-full font-sans-light text-xs tracking-[0.22em] uppercase transition-all hover:scale-[1.03] active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #C07C88 0%, #B76E79 100%)",
                color: "#FDF6F5",
                boxShadow: "0 6px 18px rgba(183,110,121,0.35)",
              }}
            >
              Back to bouquet
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MessageReveal;
