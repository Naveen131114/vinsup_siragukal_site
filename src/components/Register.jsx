import { useEffect, useState } from "react";
import { registrations, runwayEvent } from "../data/eventData.js";
import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

function FormModal({ form, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={`${form.title} registration`} className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="flex h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-gold/30 bg-ink-2 sm:h-[85vh] sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3 border-b border-gold/15 px-5 py-4">
          <p className="font-display text-xl text-ivory sm:text-2xl">{form.title} <span className="text-gold">Registration</span></p>
          <div className="flex items-center gap-2">
            <a href={form.url} target="_blank" rel="noreferrer" className="hidden rounded-full border border-gold/30 px-3 py-1.5 text-xs text-gold sm:inline-flex">Open in new tab</a>
            <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-gold"><Icon name="close" className="h-4 w-4" /></button>
          </div>
        </div>
        <iframe src={form.embed} title={form.title} className="w-full flex-1 bg-white" loading="lazy">Loading…</iframe>
      </div>
    </div>
  );
}

export default function Register() {
  const [active, setActive] = useState(null);

  return (
    <section id="register" className="relative bg-ink-2 px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <SectionTitle kicker="Be Part of Runway Sparks" title="Register" accent="Now" tone="gold"
        sub={`Choose your role and fill the form — it takes less than two minutes. Viewer entry ${runwayEvent.entryFee}. Seats are limited.`} />

      <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
        {registrations.map((f, i) => {
          const open = (e) => { if (f.embed) { e.preventDefault(); setActive(f); } };
          return (
            <Reveal key={f.id} delay={i * 140} variant="zoom"
              className={`lux-card group relative flex flex-col overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-2 sm:p-8 ${f.featured ? "md:-mt-4 md:mb-4 border-gold/50 shadow-[0_30px_80px_-30px_rgba(212,175,55,.55)]" : ""}`}>
              <div aria-hidden="true" className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl transition duration-700 group-hover:bg-gold/25" />
              {f.featured && (
                <span className="absolute top-5 right-5 rounded-full bg-gold px-3 py-1 font-caps text-[9px] font-bold tracking-[0.2em] text-ink uppercase">Entry {runwayEvent.entryFee}</span>
              )}
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold transition duration-500 group-hover:rotate-6 group-hover:bg-gold group-hover:text-ink">
                <Icon name={f.icon} className="h-7 w-7" />
              </span>
              <p className="mt-6 font-caps text-[10px] tracking-[0.3em] text-gold uppercase">Registration Form 0{i + 1}</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-ivory">{f.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{f.text}</p>
              <a href={f.url} target="_blank" rel="noreferrer" onClick={open}
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide uppercase transition ${
                  f.featured
                    ? "bg-gradient-to-r from-gold-deep via-gold to-gold-light text-ink hover:shadow-[0_0_30px_-4px_rgba(212,175,55,.9)]"
                    : "border border-gold/40 text-gold hover:bg-gold hover:text-ink"}`}>
                Register <Icon name={f.embed ? "arrow" : "external"} className="h-4 w-4" />
              </a>
            </Reveal>
          );
        })}
      </div>

      {active && <FormModal form={active} onClose={() => setActive(null)} />}
    </section>
  );
}
