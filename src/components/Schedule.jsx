import { careerEvent, runwayEvent, site } from "../data/eventData.js";
import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

const items = [
  { time: careerEvent.time, title: careerEvent.title, kicker: careerEvent.kicker, href: "#career", tone: "gold", guests: careerEvent.guests.length, icon: "laptop" },
  { time: runwayEvent.time, title: `${runwayEvent.title} ${runwayEvent.subtitle}`, kicker: runwayEvent.kicker, href: "#runway", tone: "rose", guests: runwayEvent.guests.length, icon: "sparkle", fee: runwayEvent.entryFee },
];

export default function Schedule() {
  return (
    <section id="schedule" className="relative px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionTitle kicker="One Day · Two Celebrations" title="The Day's" accent="Programme" sub={`${site.date} — a morning to shape futures, an afternoon to set the stage on fire.`} />

      <div className="relative mx-auto mt-16 max-w-5xl">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-gold via-gold/40 to-rose md:left-1/2" />
        {items.map((it, i) => (
          <Reveal key={it.title} variant={i % 2 ? "right" : "left"} delay={i * 150}
            className={`relative mb-10 flex pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}>
            <span aria-hidden="true" className={`absolute top-6 left-6 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-ink ${it.tone === "rose" ? "bg-rose" : "bg-gold"} ${i % 2 ? "md:left-0" : "md:left-full"} shadow-[0_0_20px_4px_rgba(212,175,55,.5)]`} />
            <a href={it.href} className="lux-card group block w-full rounded-3xl p-6 transition duration-500 hover:-translate-y-1 sm:p-8">
              <span className={`inline-flex items-center gap-2 font-caps text-[11px] tracking-[0.25em] uppercase ${it.tone === "rose" ? "text-rose-light" : "text-gold"}`}>
                <Icon name="clock" className="h-4 w-4" />{it.time}
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold text-ivory sm:text-4xl">{it.title}</h3>
              <p className="mt-2 text-sm text-muted">{it.kicker} · {it.guests} Chief Guests{it.fee ? ` · Entry ${it.fee}` : ""}</p>
              <span className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${it.tone === "rose" ? "text-rose-light" : "text-gold"}`}>
                View details <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
