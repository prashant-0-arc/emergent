import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { FLOWERS, TOTAL_FLOWERS } from "@/data/flowers";

/**
 * All state, handlers, and effects for the interactive bouquet experience.
 * Extracted from BouquetPage so the page component stays focused on layout.
 */
export function useBouquetState() {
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
    // Brief delay so the bloom is visible before the message opens.
    setTimeout(() => setActiveFlowerId(id), 480);
  }, []);

  const handleCloseMessage = useCallback(() => setActiveFlowerId(null), []);

  const handleReset = useCallback(() => {
    setBloomedIds(new Set());
    setActiveFlowerId(null);
    setLoveRevealOpen(false);
    loveRevealShownRef.current = false;
  }, []);

  const handleCloseLoveReveal = useCallback(() => setLoveRevealOpen(false), []);

  // Trigger the "I love you" reveal once all wishes are discovered AND
  // the user has dismissed the final message modal.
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

  const activeFlower = activeFlowerId ? flowerMap.get(activeFlowerId) : null;
  const discoveredCount = bloomedIds.size;
  const allDiscovered = discoveredCount === TOTAL_FLOWERS;

  return {
    bloomedIds,
    activeFlower,
    loveRevealOpen,
    discoveredCount,
    allDiscovered,
    handleFlowerClick,
    handleCloseMessage,
    handleReset,
    handleCloseLoveReveal,
  };
}
