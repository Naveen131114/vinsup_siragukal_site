import { useMemo } from "react";

/** Gentle twinkling gold particles. Deterministic positions so SSR/hydration stays stable. */
export default function Sparkles({ count = 28, color = "bg-gold-light" }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n) => ((Math.sin(i * 9301 + n * 49297) + 1) / 2);
        return { top: r(1) * 100, left: r(2) * 100, size: 1.5 + r(3) * 2.5, delay: r(4) * 4, dur: 2.5 + r(5) * 3 };
      }),
    [count]
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${color} animate-twinkle shadow-[0_0_8px_2px_rgba(243,226,169,.45)]`}
          style={{ top: `${d.top}%`, left: `${d.left}%`, width: d.size, height: d.size, animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}
        />
      ))}
    </div>
  );
}
