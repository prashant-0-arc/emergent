// Decorative filler flowers and foliage — non-interactive. These flesh out the
// bouquet so the seven main flowers feel embedded in a lush arrangement.
// pointerEvents disabled so they never steal clicks from the real flowers.

const BabysBreath = ({ x, y, scale = 1, tint = "#FFF6F0" }) => {
  const positions = [
    [0, 0, 2.4],
    [6, -3, 1.8],
    [-6, -3, 1.8],
    [4, 5, 1.6],
    [-4, 5, 1.6],
    [9, 2, 1.4],
    [-9, 2, 1.4],
    [0, -7, 1.6],
    [3, 9, 1.3],
    [-3, 9, 1.3],
  ];
  return (
    <g
      transform={`translate(${x},${y}) scale(${scale})`}
      style={{ pointerEvents: "none" }}
    >
      {positions.map(([cx, cy, r]) => (
        <g key={`bb-${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill={tint}
            stroke="#E8C6CB"
            strokeWidth="0.35"
          />
          <circle cx={cx - 0.4} cy={cy - 0.4} r={r * 0.35} fill="#FFE4E7" opacity="0.8" />
          <circle cx={cx} cy={cy} r="0.5" fill="#C99CA4" />
        </g>
      ))}
    </g>
  );
};

const RoseBud = ({ x, y, scale = 1, color = "#D88A95", rotate = 0 }) => (
  <g
    transform={`translate(${x},${y}) rotate(${rotate}) scale(${scale})`}
    style={{ pointerEvents: "none" }}
  >
    {/* Sepals */}
    <path d="M -6 4 Q -10 12 -2 10 Z" fill="#7BA269" stroke="#6B8E5A" strokeWidth="0.3" />
    <path d="M 6 4 Q 10 12 2 10 Z" fill="#7BA269" stroke="#6B8E5A" strokeWidth="0.3" />
    {/* Outer petal */}
    <path
      d="M -7 0 Q -7 -8 0 -10 Q 7 -8 7 0 Q 5 4 0 5 Q -5 4 -7 0 Z"
      fill={color}
      stroke="#9D5D67"
      strokeWidth="0.4"
    />
    {/* Inner spiral */}
    <path
      d="M -4 -1 Q -2 -5 2 -4 Q 4 -1 2 1 Q -1 2 -3 0"
      fill="#9D5D67"
      opacity="0.7"
    />
    <path
      d="M -2 -3 Q 0 -5 2 -3"
      stroke="#FFCBCC"
      strokeWidth="0.6"
      fill="none"
      opacity="0.8"
    />
  </g>
);

const EucalyptusSprig = ({ x, y, rotate = 0, scale = 1, flip = false }) => {
  const leaves = [
    [-6, -6],
    [6, -14],
    [-6, -22],
    [6, -30],
    [-5, -38],
    [5, -46],
  ];
  return (
    <g
      transform={`translate(${x},${y}) rotate(${rotate}) scale(${flip ? -scale : scale}, ${scale})`}
      style={{ pointerEvents: "none" }}
    >
      <path
        d="M 0 0 Q 2 -22 0 -50"
        stroke="#7BA269"
        strokeWidth="0.7"
        fill="none"
      />
      {leaves.map(([lx, ly]) => (
        <g key={`euc-${lx}-${ly}`}>
          <ellipse
            cx={lx}
            cy={ly}
            rx="3.6"
            ry="6"
            fill="#A8C29A"
            stroke="#7BA269"
            strokeWidth="0.4"
            transform={`rotate(${lx < 0 ? -22 : 22} ${lx} ${ly})`}
          />
          <ellipse
            cx={lx + (lx < 0 ? -0.6 : 0.6)}
            cy={ly - 1}
            rx="1.4"
            ry="3"
            fill="#C5D8B6"
            opacity="0.6"
            transform={`rotate(${lx < 0 ? -22 : 22} ${lx} ${ly})`}
          />
        </g>
      ))}
    </g>
  );
};

const FernLeaf = ({ x, y, rotate = 0, scale = 1, flip = false }) => (
  <g
    transform={`translate(${x},${y}) rotate(${rotate}) scale(${flip ? -scale : scale}, ${scale})`}
    style={{ pointerEvents: "none" }}
  >
    <path
      d="M 0 0 Q 1 -20 0 -48"
      stroke="#6B8E5A"
      strokeWidth="0.6"
      fill="none"
    />
    {[6, 14, 22, 30, 38].map((dy) => (
      <g key={`fern-${dy}`}>
        <path
          d={`M 0 ${-dy} Q -8 ${-dy - 4} -14 ${-dy - 1}`}
          stroke="#7BA269"
          strokeWidth="0.6"
          fill="none"
        />
        <path
          d={`M 0 ${-dy} Q 8 ${-dy - 4} 14 ${-dy - 1}`}
          stroke="#7BA269"
          strokeWidth="0.6"
          fill="none"
        />
        <ellipse
          cx="-7"
          cy={-dy - 2}
          rx="3"
          ry="1.2"
          fill="#9BB58E"
          opacity="0.7"
        />
        <ellipse
          cx="7"
          cy={-dy - 2}
          rx="3"
          ry="1.2"
          fill="#9BB58E"
          opacity="0.7"
        />
      </g>
    ))}
  </g>
);

const Berry = ({ x, y, color = "#C07C88" }) => (
  <g transform={`translate(${x},${y})`} style={{ pointerEvents: "none" }}>
    <circle r="2.4" fill={color} stroke="#9D5D67" strokeWidth="0.3" />
    <circle cx="-0.6" cy="-0.8" r="0.8" fill="#FFCBCC" opacity="0.8" />
  </g>
);

/**
 * All the filler & foliage layered between stems and main flowers.
 * Rendered in two layers: foliage_back (behind main flowers) and
 * filler_front (in front of stems but tucked between/behind main flowers).
 */
export const FillerFoliage = () => (
  <g data-testid="filler-foliage">
    {/* Back-most foliage — eucalyptus & ferns radiating out from behind the bouquet */}
    <EucalyptusSprig x={90} y={420} rotate={-38} scale={1.2} />
    <EucalyptusSprig x={410} y={420} rotate={38} scale={1.2} flip />
    <EucalyptusSprig x={60} y={350} rotate={-58} scale={1.05} />
    <EucalyptusSprig x={440} y={350} rotate={58} scale={1.05} flip />
    <FernLeaf x={70} y={280} rotate={-72} scale={0.95} />
    <FernLeaf x={430} y={280} rotate={72} scale={0.95} flip />
    <EucalyptusSprig x={250} y={140} rotate={-4} scale={1.1} />
    <EucalyptusSprig x={210} y={150} rotate={-18} scale={0.9} />
    <EucalyptusSprig x={290} y={150} rotate={18} scale={0.9} flip />

    {/* Baby's breath clusters interspersed */}
    <BabysBreath x={205} y={195} scale={1} />
    <BabysBreath x={295} y={195} scale={1} />
    <BabysBreath x={170} y={290} scale={0.95} />
    <BabysBreath x={330} y={290} scale={0.95} />
    <BabysBreath x={250} y={260} scale={1.1} />
    <BabysBreath x={250} y={350} scale={1} />
    <BabysBreath x={150} y={400} scale={0.9} />
    <BabysBreath x={350} y={400} scale={0.9} />
    <BabysBreath x={225} y={440} scale={0.85} />
    <BabysBreath x={275} y={440} scale={0.85} />
    <BabysBreath x={188} y={350} scale={0.75} />
    <BabysBreath x={312} y={350} scale={0.75} />

    {/* Tiny rose buds peeking between */}
    <RoseBud x={232} y={245} scale={0.75} color="#E8A4AC" rotate={-12} />
    <RoseBud x={268} y={245} scale={0.75} color="#D88A95" rotate={12} />
    <RoseBud x={160} y={360} scale={0.78} color="#C07C88" rotate={-18} />
    <RoseBud x={340} y={360} scale={0.78} color="#E8A4AC" rotate={18} />
    <RoseBud x={250} y={420} scale={0.82} color="#B76E79" rotate={0} />
    <RoseBud x={210} y={410} scale={0.7} color="#E8A4AC" rotate={-10} />
    <RoseBud x={290} y={410} scale={0.7} color="#D88A95" rotate={10} />

    {/* Berries scattered for dimension */}
    <Berry x={195} y={310} color="#9D5D67" />
    <Berry x={305} y={310} color="#9D5D67" />
    <Berry x={240} y={300} color="#C07C88" />
    <Berry x={260} y={300} color="#C07C88" />
    <Berry x={180} y={250} color="#B76E79" />
    <Berry x={320} y={250} color="#B76E79" />
  </g>
);

export default FillerFoliage;
