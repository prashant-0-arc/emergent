import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useBouquetState } from "@/hooks/useBouquetState";
import Bouquet from "@/components/Bouquet";
import Petals from "@/components/Petals";
import MessageReveal from "@/components/MessageReveal";
import LoveYouReveal from "@/components/LoveYouReveal";
import BouquetHeader from "@/components/BouquetHeader";
import ProgressCounter from "@/components/ProgressCounter";

const PAGE_BG =
  "linear-gradient(180deg, #FFE9EC 0%, #FDF6F5 38%, #FCEEEC 100%)";

export default function BouquetPage() {
  const {
    bloomedIds,
    activeFlower,
    loveRevealOpen,
    discoveredCount,
    allDiscovered,
    handleFlowerClick,
    handleCloseMessage,
    handleReset,
    handleCloseLoveReveal,
  } = useBouquetState();

  return (
    <main
      className="relative min-h-screen grain"
      style={{ background: PAGE_BG }}
      data-testid="bouquet-page"
    >
      <Petals />

      <div className="absolute top-6 left-6 z-20 flex items-center gap-2 select-none">
        <div
          className="h-px w-8"
          style={{ background: "rgba(183,110,121,0.45)" }}
        />
        <span
          className="font-sans-light text-[10px] tracking-[0.32em] uppercase"
          style={{ color: "#8A797A" }}
        >
          For Erika, with love
        </span>
      </div>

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
        <BouquetHeader />

        <motion.div
          className="relative w-full max-w-[560px] mt-2"
          style={{ aspectRatio: "500 / 760" }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Bouquet onFlowerClick={handleFlowerClick} bloomedSet={bloomedIds} />
        </motion.div>
      </div>

      <ProgressCounter
        bloomedIds={bloomedIds}
        discoveredCount={discoveredCount}
        allDiscovered={allDiscovered}
      />

      <MessageReveal flower={activeFlower} onClose={handleCloseMessage} />
      <LoveYouReveal open={loveRevealOpen} onClose={handleCloseLoveReveal} />
    </main>
  );
}
