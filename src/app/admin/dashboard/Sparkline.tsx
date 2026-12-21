/** A small line of per-period counts (oldest first). Decorative: the figure beside it says the same in text. */
export default function Sparkline({ values }: { values: number[] }) {
  const w = 80;
  const h = 30;
  const max = Math.max(1, ...values);
  const step = w / Math.max(1, values.length - 1);
  const points = values.map((v, i) => `${(i * step).toFixed(1)},${(h - 3 - (v / max) * (h - 8)).toFixed(1)}`);
  return (
    <svg className="admin-spark" viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <polyline points={`0,${h} ${points.join(" ")} ${w},${h}`} className="admin-spark-fill" />
      <polyline points={points.join(" ")} className="admin-spark-line" />
    </svg>
  );
}
