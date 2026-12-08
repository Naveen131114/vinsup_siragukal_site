import { useEffect, useState } from "react";

function diff(target) {
  const ms = new Date(target).getTime() - Date.now();
  if (ms <= 0) return null;
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor((ms / 36e5) % 24),
    Minutes: Math.floor((ms / 6e4) % 60),
    Seconds: Math.floor((ms / 1e3) % 60),
  };
}

export default function Countdown({ target }) {
  const [t, setT] = useState(() => diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!t)
    return (
      <p className="font-display text-2xl text-gold-gradient italic sm:text-3xl">
        The celebration is here — thank you for being part of it!
      </p>
    );

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Time left until the event">
      {Object.entries(t).map(([label, val]) => (
        <div key={label} className="lux-card rounded-2xl px-2 py-3 text-center sm:min-w-24 sm:px-4 sm:py-4">
          <span key={val} className="block font-display text-3xl font-semibold text-ivory tabular-nums sm:text-5xl">
            {String(val).padStart(2, "0")}
          </span>
          <span className="mt-1 block font-caps text-[9px] tracking-[0.25em] text-gold uppercase sm:text-[10px]">{label}</span>
        </div>
      ))}
    </div>
  );
}
