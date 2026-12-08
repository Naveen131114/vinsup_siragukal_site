const items = ["4th Anniversary", "Career Guidance Programme", "Runway Sparks", "Fashion Show", "12 · 12 · 2026", "Madurai", "Vinsup Infotech", "Vinsup Fashion Academy"];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" className="relative overflow-hidden py-4">
     <div className="-mx-8 -rotate-1 overflow-hidden border-y border-gold/25 bg-gradient-to-r from-gold-deep via-gold to-gold-deep py-3 sm:py-4">
      <div className="flex w-max animate-marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-6 px-6 font-caps text-sm font-bold tracking-[0.25em] text-ink uppercase sm:text-base">
            {t} <span className="text-lg">✦</span>
          </span>
        ))}
      </div>
     </div>
    </div>
  );
}
