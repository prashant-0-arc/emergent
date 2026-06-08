import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RotateCcw } from "lucide-react";
import Bouquet from "@/components/Bouquet";
import Petals from "@/components/Petals";
import MessageReveal from "@/components/MessageReveal";
import LoveYouReveal from "@/components/LoveYouReveal";
import { FLOWERS, TOTAL_FLOWERS } from "@/data/flowers";

export default function BouquetPage() {
  const [bloomedIds, setBloomedIds] = useState(() => new Set());
  const [activeFlowerId, setActiveFlowerId] = useState(null);
  const [loveRevealOpen, setLoveRevealOpen] = useState(false);
  const loveRevealShownRef = useRef(false);

  const flowerMap = useMemo(() => {
    const m = new Map();
    FLOWERS.forEach((f) => m.set(f.id, f));
    return m;
  }, []);

  const handleFlowerClick = useCallback((id) => {
    setBloomedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    // Slight delay so the bloom is visible before the message opens
    setTimeout(() => setActiveFlowerId(id), 480);
  }, []);

  const handleCloseMessage = useCallback(() => {
    setActiveFlowerId(null);
  }, []);

  const handleReset = useCallback(() => {
    setBloomedIds(new Set());
    setActiveFlowerId(null);
    setLoveRevealOpen(false);
    loveRevealShownRef.current = false;
  }, []);

  // Trigger the "I love you" reveal once all 7 wishes are found AND
  // the final message modal has been dismissed.
  useEffect(() => {
    if (
      bloomedIds.size === TOTAL_FLOWERS &&
      activeFlowerId === null &&
      !loveRevealShownRef.current
    ) {
      const t = setTimeout(() => {
        setLoveRevealOpen(true);
        loveRevealShownRef.current = true;
      }, 700);
      return () => clearTimeout(t);
    }
  }, [bloomedIds, activeFlowerId]);

  const handleCloseLoveReveal = useCallback(() => {
    setLoveRevealOpen(false);
  }, []);

  const activeFlower = activeFlowerId ? flowerMap.get(activeFlowerId) : null;
  const discoveredCount = bloomedIds.size;
  const allDiscovered = discoveredCount === TOTAL_FLOWERS;

  return (
    <main
      className="relative min-h-screen grain"
      style={{
        background:
          "linear-gradient(180deg, #FFE9EC 0%, #FDF6F5 38%, #FCEEEC 100%)",
      }}
      data-testid="bouquet-page"
    >
      {/* Floating petals background */}
      <Petals />

      {/* Top-left subtle ornamental mark */}
      <div className="absolute top-6 left-6 z-20 flex items-center gap-2 select-none">
        <div
          className="h-px w-8"
          style={{ background: "rgba(183,110,121,0.45)" }}
        />
        <span
          className="font-sans-light text-[10px] tracking-[0.32em] uppercase"
          style={{ color: "#8A797A" }}
        >
          A gift, hand-arranged
        </span>
      </div>

      {/* Reset button (top-right) */}
      <button
        type="button"
        data-testid="reset-button"
        onClick={handleReset}
        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full font-sans-light text-[10px] tracking-[0.22em] uppercase transition-all hover:scale-[1.04]"
        style={{
          background: "rgba(255, 255, 255, 0.55)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(183,110,121,0.25)",
          color: "#B76E79",
        }}
        aria-label="Reset the bouquet"
      >
        <RotateCcw size={11} strokeWidth={1.6} />
        Re-arrange
      </button>

      <div className="relative z-10 flex flex-col items-center pt-20 pb-24 px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-2"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5"
            style={{
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(183,110,121,0.2)",
              backdropFilter: "blur(8px)",
            }}
            data-testid="badge-birthday"
          >
            <Sparkles size={11} strokeWidth={1.8} style={{ color: "#B76E79" }} />
            <span
              className="font-sans-light text-[10px] tracking-[0.32em] uppercase"
              style={{ color: "#8A797A" }}
            >
              For someone deeply special
            </span>
          </div>

          <h1
            className="font-serif-display font-light tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
            style={{ color: "#4A3B3C" }}
            data-testid="page-heading"
          >
            Happy Birthday,
            <br />
            <em
              className="font-light italic"
              style={{ color: "#B76E79" }}
            >
              one petal at a time.
            </em>
          </h1>

          <p
            className="mt-5 font-sans-light text-sm sm:text-base max-w-md mx-auto leading-relaxed"
            style={{ color: "#8A797A" }}
            data-testid="page-subtitle"
          >
            Tap each tulip and lily to watch it bloom — a little wish waits inside every one.
          </p>
        </motion.div>

        {/* The Bouquet */}
        <motion.div
          className="relative w-full max-w-[560px] mt-2"
          style={{ aspectRatio: "500 / 760" }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Bouquet
            onFlowerClick={handleFlowerClick}
            bloomedSet={bloomedIds}
          />
        </motion.div>
      </div>

      {/* Progress counter (fixed bottom-center) */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        data-testid="progress-counter"
      >
        <div
          className="px-5 py-2.5 rounded-full flex items-center gap-3"
          style={{
            background: "rgba(253, 246, 245, 0.78)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(183,110,121,0.22)",
            boxShadow: "0 8px 24px rgba(183,110,121,0.18)",
          }}
        >
          <div className="flex items-center gap-1.5">
            {FLOWERS.map((f) => (
              <span
                key={f.id}
                className="block rounded-full transition-all duration-500"
                style={{
                  width: bloomedIds.has(f.id) ? 16 : 6,
                  height: 6,
                  background: bloomedIds.has(f.id) ? "#B76E79" : "#E8C6CB",
                }}
                data-testid={`progress-dot-${f.id}`}
              />
            ))}
          </div>
          <span
            className="font-sans-light text-[10px] tracking-[0.28em] uppercase"
            style={{ color: "#8A797A" }}
            data-testid="progress-text"
          >
            {discoveredCount} / {TOTAL_FLOWERS} wishes found
          </span>
        </div>

        {/* All discovered celebratory line */}
        <AnimatePresence>
          {allDiscovered && (
            <motion.div
              key="all-found"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif-display italic text-sm"
              style={{ color: "#B76E79" }}
              data-testid="all-discovered-message"
            >
              every wish gathered — happy birthday again, beautiful one.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Message Modal */}
      <MessageReveal flower={activeFlower} onClose={handleCloseMessage} />

      {/* Grand "I love you" reveal after all 7 wishes found */}
      <LoveYouReveal open={loveRevealOpen} onClose={handleCloseLoveReveal} />
    </main>
  );
}
