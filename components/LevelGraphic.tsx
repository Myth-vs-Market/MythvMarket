// A simple picture of a trade's recorded levels: entry, stop and target on a price scale.
// Drawn from the numbers in lib/receipts.ts. It is NOT a price chart: no candles, no history.
// The caption must stay, so it's never mistaken for an original screenshot.

type Props = {
  id: string;
  pair: string;
  direction: "Long" | "Short";
  entry: string;
  stop: string;
  target: string;
};

const W = 370;
const H = 190;
const TOP = 18;
const BOTTOM = 18;
const ZONE_X = 92;
const ZONE_W = 140;
const LABEL_X = ZONE_X + ZONE_W + 12;

// "1.12191 (0.618 Fibonacci level)" → { n: 1.12191, s: "1.12191" }
function num(v: string): { n: number; s: string } | null {
  const s = v.trim().split(/\s+/)[0];
  const n = Number(s);
  return Number.isFinite(n) ? { n, s } : null;
}

export default function LevelGraphic({ id, pair, direction, entry, stop, target }: Props) {
  const e = num(entry);
  const st = num(stop);
  const tg = num(target);
  if (!e || !st || !tg) return null;

  const hi = Math.max(e.n, st.n, tg.n);
  const lo = Math.min(e.n, st.n, tg.n);
  const span = hi - lo || 1;
  const y = (p: number) => TOP + ((hi - p) / span) * (H - TOP - BOTTOM);

  const yE = y(e.n), yS = y(st.n), yT = y(tg.n);
  const short = direction === "Short";
  const arrowX = ZONE_X - 24;
  const arrowEnd = yT + (short ? -8 : 8);

  // Keep labels from overlapping when two levels are close together.
  const labels = [
    { key: "Target", y: yT, v: tg.s, color: "#047857" },
    { key: "Entry", y: yE, v: e.s, color: "#0f172a" },
    { key: "Stop", y: yS, v: st.s, color: "#b91c1c" },
  ].sort((a, b) => a.y - b.y);
  for (let i = 1; i < labels.length; i++) {
    if (labels[i].y - labels[i - 1].y < 16) labels[i].y = labels[i - 1].y + 16;
  }

  const desc = `${pair} ${direction.toLowerCase()}: entry ${e.s}, stop ${st.s}, target ${tg.s}.`;

  return (
    <figure className="level-graphic">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`lg-${id}`}>
        <title id={`lg-${id}`}>{`Illustration of the recorded levels for ${desc}`}</title>
        {/* Reward zone (entry → target) and risk zone (entry → stop) */}
        <rect x={ZONE_X} y={Math.min(yE, yT)} width={ZONE_W} height={Math.abs(yT - yE)} fill="#16a34a" opacity="0.12" />
        <rect x={ZONE_X} y={Math.min(yE, yS)} width={ZONE_W} height={Math.abs(yS - yE)} fill="#dc2626" opacity="0.12" />
        {/* Level lines */}
        <line x1={ZONE_X} x2={ZONE_X + ZONE_W} y1={yT} y2={yT} stroke="#047857" strokeWidth="2" strokeDasharray="6 4" />
        <line x1={ZONE_X} x2={ZONE_X + ZONE_W} y1={yE} y2={yE} stroke="#0f172a" strokeWidth="2.5" />
        <line x1={ZONE_X} x2={ZONE_X + ZONE_W} y1={yS} y2={yS} stroke="#b91c1c" strokeWidth="2" strokeDasharray="6 4" />
        {/* Direction arrow from entry toward target */}
        <line x1={arrowX} x2={arrowX} y1={yE} y2={arrowEnd} stroke="#0f172a" strokeWidth="2" />
        <polygon
          points={
            short
              ? `${arrowX - 6},${arrowEnd - 9} ${arrowX + 6},${arrowEnd - 9} ${arrowX},${arrowEnd + 1}`
              : `${arrowX - 6},${arrowEnd + 9} ${arrowX + 6},${arrowEnd + 9} ${arrowX},${arrowEnd - 1}`
          }
          fill="#0f172a"
        />
        <text x={arrowX - 8} y={(yE + yT) / 2} textAnchor="end" dominantBaseline="middle" fontSize="11" fontWeight="700" fill="#0f172a">
          {direction.toUpperCase()}
        </text>
        {/* Labels */}
        {labels.map((l) => (
          <text key={l.key} x={LABEL_X} y={l.y} dominantBaseline="middle" fontSize="12" fill={l.color}>
            <tspan fontWeight="700">{l.key}</tspan> {l.v}
          </text>
        ))}
      </svg>
      <figcaption>Illustration of the recorded levels. Not the original chart.</figcaption>
    </figure>
  );
}
