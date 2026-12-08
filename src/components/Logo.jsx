import { useState } from "react";

/** Organisation logo with a text-badge fallback until the real logo is added. */
export default function Logo({ org, size = "h-11 w-11" }) {
  const [failed, setFailed] = useState(false);
  const letter = org.short.replace("Vinsup", "").trim()[0] || "V";
  return failed ? (
    <span className={`${size} grid shrink-0 place-items-center rounded-full border border-gold/50 bg-ink-2 font-caps text-sm font-bold text-gold`}>
      V{letter}
    </span>
  ) : (
    <img
      src={org.logo}
      alt={`${org.name} logo`}
      onError={() => setFailed(true)}
      className={`${size} shrink-0 rounded-full bg-white/95 object-contain p-1 ring-1 ring-gold/40`}
    />
  );
}
