import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export const BouquetHeader = () => (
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
        For my love, Erika
      </span>
    </div>

    <h1
      className="font-serif-display font-light tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
      style={{ color: "#4A3B3C" }}
      data-testid="page-heading"
    >
      Happy Birthday, Erika
      <br />
      <em className="font-light italic" style={{ color: "#B76E79" }}>
        one petal at a time.
      </em>
    </h1>

    <p
      className="mt-5 font-sans-light text-sm sm:text-base max-w-md mx-auto leading-relaxed"
      style={{ color: "#8A797A" }}
      data-testid="page-subtitle"
    >
      Tap each tulip and lily, mahal — a little wish waits inside every one of them.
    </p>
  </motion.div>
);

export default BouquetHeader;
