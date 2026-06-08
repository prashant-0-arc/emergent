// 7 flowers arranged in the bouquet — mix of tulips and lilies.
// Each carries a personalized birthday message that reveals on bloom.
// Positions are SVG coordinates inside a 500x750 viewBox.

export const FLOWERS = [
  {
    id: "lily-crown",
    type: "lily",
    x: 250,
    y: 165,
    rotate: 0,
    scale: 1.05,
    palette: "cream",
    title: "Wish No. 1",
    message:
      "Happy birthday, my favourite person. The sun rose a little softer today — it knew it had to share the sky with you.",
  },
  {
    id: "tulip-left-high",
    type: "tulip",
    x: 158,
    y: 215,
    rotate: -14,
    scale: 0.95,
    palette: "blush",
    title: "Wish No. 2",
    message:
      "Every tulip in this bouquet is a little memory of you laughing. I gathered them all so you'd never run out.",
  },
  {
    id: "tulip-right-high",
    type: "tulip",
    x: 342,
    y: 215,
    rotate: 14,
    scale: 0.95,
    palette: "rose",
    title: "Wish No. 3",
    message:
      "May this year bring you slow mornings, golden afternoons, and someone (me, hopefully) who notices every small win.",
  },
  {
    id: "lily-left",
    type: "lily",
    x: 120,
    y: 320,
    rotate: -18,
    scale: 0.9,
    palette: "blush",
    title: "Wish No. 4",
    message:
      "You bloom in every room you walk into. Today the whole world gets to celebrate what I get to witness every day.",
  },
  {
    id: "lily-right",
    type: "lily",
    x: 380,
    y: 320,
    rotate: 18,
    scale: 0.9,
    palette: "cream",
    title: "Wish No. 5",
    message:
      "Make a wish. I already made mine — and somehow, it keeps coming true the longer I know you.",
  },
  {
    id: "tulip-left-low",
    type: "tulip",
    x: 198,
    y: 380,
    rotate: -8,
    scale: 0.88,
    palette: "rose",
    title: "Wish No. 6",
    message:
      "Here's to your laugh, your curiosity, the way you make tea, the way you tell stories — to all of it, today and every day.",
  },
  {
    id: "tulip-right-low",
    type: "tulip",
    x: 302,
    y: 380,
    rotate: 8,
    scale: 0.88,
    palette: "blush",
    title: "Final Wish",
    message:
      "If a bouquet could whisper, this one would say: you are deeply, ridiculously, unmistakably loved. Happy birthday.",
  },
];

export const TOTAL_FLOWERS = FLOWERS.length;
