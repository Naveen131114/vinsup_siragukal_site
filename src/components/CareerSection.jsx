import { careerEvent, site } from "../data/eventData.js";
import SectionTitle from "./SectionTitle.jsx";
import GuestCard from "./GuestCard.jsx";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

export default function CareerSection() {
  const e = careerEvent;
  return (
    <section id="career" className="relative overflow-hidden bg-ink-2 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      {/* subtle circuit grid */}
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#d4af37_1px,transparent_1px),linear-gradient(90deg,#d4af37_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_1fr]">
          <SectionTitle align="left" kicker={e.kicker} title="IT Career" accent="Guidance Programme" sub={e.description} />
          <Reveal variant="right" className="lux-card rounded-3xl p-6 sm:p-8">
            <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                ["calendar", "Date", site.date],
                ["clock", "Time", e.time],
                ["pin", "Venue", site.venue.address],
                ["ticket", "Entry", "Free for registered students"],
              ].map(([ic, k, v]) => (
                <div key={k} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Icon name={ic} /></span>
                  <div>
                    <dt className="font-caps text-[10px] tracking-[0.25em] text-gold uppercase">{k}</dt>
                    <dd className="mt-0.5 text-ivory">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {e.highlights.map((h, i) => (
            <Reveal as="li" key={h} delay={i * 90} className="flex items-start gap-3 rounded-2xl border border-gold/10 bg-ink/50 p-4 text-sm text-ivory/90">
              <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{h}
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 text-center">
          <Reveal>
            <p className="font-caps text-[11px] tracking-[0.4em] text-gold uppercase">Honouring Our</p>
            <h3 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Chief <em className="text-gold-gradient">Guests</em></h3>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {e.guests.map((g, i) => (
              <div key={i} className={"w-full " + (i === 2 ? "sm:col-span-2 sm:mx-auto sm:max-w-[calc(50%-1rem)] lg:col-span-1 lg:max-w-none" : "")}>
                <GuestCard guest={g} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
