import { runwayEvent, site } from "../data/eventData.js";
import SectionTitle from "./SectionTitle.jsx";
import GuestCard from "./GuestCard.jsx";
import Reveal from "./Reveal.jsx";
import Sparkles from "./Sparkles.jsx";
import { Icon } from "./Icons.jsx";

export default function RunwaySection() {
  const e = runwayEvent;
  return (
    <section id="runway" className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      {/* Spotlight beams + runway */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-20 left-[15%] h-[130%] w-40 origin-top animate-beam bg-gradient-to-b from-rose/40 via-rose/5 to-transparent blur-2xl" />
        <div className="absolute -top-20 right-[15%] h-[130%] w-40 origin-top animate-beam bg-gradient-to-b from-gold/40 via-gold/5 to-transparent blur-2xl [animation-delay:-3.5s]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(232,70,124,.15),transparent_70%)]" />
        <Sparkles count={22} color="bg-rose-light" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <Reveal>
            <span className="flex items-center justify-center gap-3 font-caps text-[11px] tracking-[0.35em] text-rose-light uppercase">
              <span className="hidden h-px w-8 bg-current opacity-60 sm:block" />{e.kicker}<span className="hidden h-px w-8 bg-current opacity-60 sm:block" />
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 font-display text-6xl leading-[0.9] font-bold italic sm:text-8xl lg:text-9xl">
              <span className="text-rose-gradient">Runway</span> <span className="text-gold-gradient">Sparks</span>
            </h2>
            <p className="mt-3 font-caps text-sm tracking-[0.6em] text-ivory/80 uppercase sm:text-base">{e.subtitle}</p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted sm:text-lg">{e.description}</p>
          </Reveal>
        </div>

        {/* Details band */}
        <Reveal variant="zoom" className="mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-3xl border border-rose/25 bg-ink-2/80 backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["calendar", "Date", site.date],
            ["clock", "Time", e.time],
            ["pin", "Venue", site.venue.address],
          ].map(([ic, k, v]) => (
            <div key={k} className="flex items-start gap-3 border-b border-rose/15 p-6 sm:border-r lg:border-b-0">
              <Icon name={ic} className="mt-0.5 h-5 w-5 shrink-0 text-rose-light" />
              <div>
                <p className="font-caps text-[10px] tracking-[0.25em] text-rose-light uppercase">{k}</p>
                <p className="mt-1 text-sm text-ivory">{v}</p>
              </div>
            </div>
          ))}
          <div className="flex flex-col justify-center bg-gradient-to-br from-rose to-[#b3245a] p-6 text-center">
            <p className="font-caps text-[10px] tracking-[0.3em] text-white/80 uppercase">Entry Fee</p>
            <p className="font-display text-5xl font-bold text-white">{e.entryFee}</p>
            <a href="#register" className="mt-2 text-xs font-semibold tracking-wider text-white underline-offset-4 hover:underline">Register now →</a>
          </div>
        </Reveal>

        <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-3">
          {e.highlights.map((h, i) => (
            <Reveal as="li" key={h} delay={i * 80} className="flex items-center gap-2 rounded-full border border-rose/25 bg-rose/5 px-4 py-2 text-sm text-ivory/90">
              <Icon name="sparkle" className="h-4 w-4 text-rose-light" />{h}
            </Reveal>
          ))}
        </ul>

        {/* Guests */}
        <div className="mt-24 text-center">
          <Reveal>
            <p className="font-caps text-[11px] tracking-[0.4em] text-rose-light uppercase">Gracing the Ramp</p>
            <h3 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Our Celebrity <em className="text-rose-gradient">Chief Guests</em></h3>
          </Reveal>
          {/* 5 guests: 2 cols mobile, 3 tablet, 5 desktop; centred last row */}
          <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-center gap-5 sm:gap-6">
            {e.guests.map((g, i) => (
              <div key={i} className="w-[calc(50%-0.625rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]">
                <GuestCard guest={g} index={i} tone="rose" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
