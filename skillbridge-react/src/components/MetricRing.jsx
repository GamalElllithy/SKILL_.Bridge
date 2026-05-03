export function MetricRing({ value, label, tone = "brand" }) {
  const stroke = 2 * Math.PI * 44;
  const dash = stroke - (stroke * value) / 100;
  const color = tone === "warm" ? "#ff825c" : "#0f766e";

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r="44" stroke="rgba(16, 32, 51, 0.08)" strokeWidth="12" fill="none" />
        <circle
          cx="60"
          cy="60"
          r="44"
          stroke={color}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={stroke}
          strokeDashoffset={dash}
        />
      </svg>
      <div className="absolute text-center">
        <strong className="block text-3xl font-extrabold text-[var(--color-ink)]">{value}%</strong>
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-copy)]">{label}</span>
      </div>
    </div>
  );
}
