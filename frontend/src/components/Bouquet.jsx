import { motion } from "framer-motion";
import { Tulip } from "@/components/Tulip";
import { Lily } from "@/components/Lily";
import { FillerFoliage } from "@/components/FillerFoliage";
import { FLOWERS } from "@/data/flowers";

// Bouquet base point (where stems converge & wrap begins)
const BASE_X = 250;
const BASE_Y = 580;

const Stem = ({ x, y }) => {
  // Curved stem from flower head (x,y) to bouquet base.
  // Add slight inward curve via quadratic control.
  const dx = BASE_X - x;
  const cx = x + dx * 0.4;
  const cy = (y + BASE_Y) / 2 + 18;
  return (
    <path
      d={`M ${x} ${y + 6} Q ${cx} ${cy} ${BASE_X} ${BASE_Y - 4}`}
      stroke="#6B8E5A"
      strokeWidth="2.4"
      fill="none"
      strokeLinecap="round"
      opacity="0.85"
    />
  );
};

const Leaf = ({ x, y, side = "left", rotate = 0 }) => {
  const flip = side === "right" ? -1 : 1;
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate}) scale(${flip} 1)`}>
      <path
        d="M 0 0 Q -22 -6 -34 8 Q -22 22 0 14 Q 4 8 0 0 Z"
        fill="#7BA269"
        stroke="#6B8E5A"
        strokeWidth="0.6"
      />
      <path
        d="M -2 6 Q -16 6 -28 10"
        stroke="#5A7A4D"
        strokeWidth="0.5"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
};

const Wrapping = () => {
  return (
    <g>
      {/* Cone wrapping paper */}
      <path
        d="M 130 575 Q 250 555 370 575 L 320 730 Q 250 752 180 730 Z"
        fill="#FFF0F1"
        stroke="#C07C88"
        strokeWidth="1.2"
      />
      {/* Inner shadow */}
      <path
        d="M 140 580 Q 250 562 360 580 L 318 720 Q 250 740 182 720 Z"
        fill="none"
        stroke="#B76E79"
        strokeWidth="0.5"
        opacity="0.4"
      />
      {/* Paper folds */}
      <path d="M 180 590 L 215 725" stroke="#C07C88" strokeWidth="0.6" opacity="0.5" fill="none" />
      <path d="M 250 585 L 250 738" stroke="#C07C88" strokeWidth="0.6" opacity="0.4" fill="none" />
      <path d="M 320 590 L 285 725" stroke="#C07C88" strokeWidth="0.6" opacity="0.5" fill="none" />

      {/* Ribbon band */}
      <rect x="178" y="618" width="144" height="22" fill="#B76E79" rx="2" />
      <rect x="178" y="618" width="144" height="6" fill="#C07C88" rx="2" />
      <rect x="178" y="635" width="144" height="5" fill="#9D5D67" rx="2" opacity="0.6" />

      {/* Ribbon bow */}
      <g transform="translate(250,629)">
        <path d="M -2 0 Q -22 -12 -28 2 Q -22 14 -2 4 Z" fill="#C07C88" stroke="#9D5D67" strokeWidth="0.5" />
        <path d="M 2 0 Q 22 -12 28 2 Q 22 14 2 4 Z" fill="#C07C88" stroke="#9D5D67" strokeWidth="0.5" />
        <ellipse cx="0" cy="2" rx="4" ry="5" fill="#9D5D67" />
        {/* Tails */}
        <path d="M -3 6 Q -10 26 -16 38" stroke="#C07C88" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M 3 6 Q 10 26 16 38" stroke="#C07C88" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * The full bouquet SVG. Each flower is independently clickable via onFlowerClick(id).
 */
export const Bouquet = ({ onFlowerClick, bloomedSet }) => {
  return (
    <svg
      viewBox="0 0 500 760"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMax meet"
      data-testid="bouquet-svg"
      aria-label="An interactive birthday bouquet of tulips and lilies"
      role="group"
    >
      {/* Soft halo behind whole bouquet */}
      <defs>
        <radialGradient id="bouquetHalo" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFE0E3" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FDF6F5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="250" cy="320" rx="240" ry="280" fill="url(#bouquetHalo)" />

      {/* Stems first (background) */}
      <g>
        {FLOWERS.map((f) => (
          <Stem key={`stem-${f.id}`} x={f.x} y={f.y} />
        ))}
      </g>

      {/* Decorative leaves around the bouquet base */}
      <Leaf x={150} y={520} side="left" rotate={-20} />
      <Leaf x={350} y={520} side="right" rotate={-20} />
      <Leaf x={120} y={500} side="left" rotate={-50} />
      <Leaf x={380} y={500} side="right" rotate={-50} />
      <Leaf x={200} y={540} side="left" rotate={10} />
      <Leaf x={300} y={540} side="right" rotate={10} />

      {/* Filler foliage & decorative flowers (greenery, baby's breath, rose buds, berries) */}
      <FillerFoliage />

      {/* Wrapping paper (in front of stems, behind ribbon bow already inside) */}
      <Wrapping />

      {/* Flowers (front-most layer) */}
      <g>
        {FLOWERS.map((f, idx) => {
          const bloomed = bloomedSet.has(f.id);
          return (
            <g
              key={f.id}
              transform={`translate(${f.x},${f.y}) rotate(${f.rotate}) scale(${f.scale})`}
            >
              <motion.g
                data-testid={`flower-${f.id}`}
                data-flower-id={f.id}
                className="flower-clickable"
                role="button"
                tabIndex={0}
                aria-label={`${f.type} — click to bloom and read ${f.title}`}
                onClick={() => onFlowerClick(f.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onFlowerClick(f.id);
                  }
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + idx * 0.1,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {f.type === "tulip" ? (
                  <Tulip bloomed={bloomed} palette={f.palette} />
                ) : (
                  <Lily bloomed={bloomed} palette={f.palette} />
                )}
              </motion.g>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export default Bouquet;
