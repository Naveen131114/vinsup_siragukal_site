import SmartImage from "./SmartImage.jsx";
import Reveal from "./Reveal.jsx";

/** Portrait card for a chief guest. tone: "gold" | "rose" */
export default function GuestCard({ guest, index = 0, tone = "gold" }) {
  const ring = tone === "rose" ? "from-rose via-rose-light to-gold-light" : "from-gold-deep via-gold-light to-gold";
  return (
    <Reveal variant="zoom" delay={index * 120} className="group w-full">
      <figure className="guest-frame text-center">
        <div className={`relative mx-auto aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br p-[1.5px] ${ring}`}>
          <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1.5px)] bg-ink-2">
            <SmartImage src={guest.photo} alt={guest.name} name={guest.name} className="guest-photo h-full w-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
            <span className={`absolute top-4 left-4 rounded-full border px-3 py-1 font-caps text-[9px] tracking-[0.25em] uppercase backdrop-blur ${tone === "rose" ? "border-rose-light/40 bg-rose/20 text-rose-light" : "border-gold/40 bg-gold/15 text-gold-light"}`}>
              Chief Guest
            </span>
            <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
              <p className="font-display text-lg leading-tight font-semibold text-ivory sm:text-2xl">{guest.name}</p>
              <p className={`mt-1 text-xs leading-snug tracking-wide sm:text-sm ${tone === "rose" ? "text-rose-light" : "text-gold-light"}`}>{guest.designation}</p>
            </figcaption>
          </div>
        </div>
      </figure>
    </Reveal>
  );
}
