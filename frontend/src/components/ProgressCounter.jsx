import { motion, AnimatePresence } from "framer-motion";
import { FLOWERS, TOTAL_FLOWERS } from "@/data/flowers";

export const ProgressCounter = ({ bloomedIds, discoveredCount, allDiscovered }) => (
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
          every wish gathered — happy birthday, mahal ko.
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default ProgressCounter;
