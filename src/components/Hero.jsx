import { organisations, site, careerEvent, runwayEvent } from "../data/eventData.js";
import Logo from "./Logo.jsx";
import Countdown from "./Countdown.jsx";
import Sparkles from "./Sparkles.jsx";
import { Icon } from "./Icons.jsx";

const Words = ({ text, start = 0, step = 90, className = "" }) =>
  text.split(" ").map((w, i) => (
    <span key={i} className={`word-in ${className}`} style={{ "--d": `${start + i * step}ms` }}>
      {w}&nbsp;
    </span>
  ));

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-28">
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(212,175,55,.22),transparent_70%)]" />
        <div className="absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-rose/10 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" />
        {/* Rotating ornament ring */}
        <svg viewBox="0 0 600 600" className="absolute top-1/2 left-1/2 h-[140vmin] w-[140vmin] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-[0.12]">
          <defs>
            <path id="circ" d="M300,300 m-250,0 a250,250 0 1,1 500,0 a250,250 0 1,1 -500,0" />
          </defs>
          <circle cx="300" cy="300" r="280" fill="none" stroke="#d4af37" strokeWidth=".6" />
          <circle cx="300" cy="300" r="220" fill="none" stroke="#d4af37" strokeWidth=".4" strokeDasharray="2 6" />
          <text fill="#d4af37" fontSize="15" letterSpacing="9" fontFamily="Cinzel">
            <textPath href="#circ">FOUR YEARS OF EXCELLENCE · VINSUP INFOTECH · VINSUP FASHION ACADEMY · MADURAI · </textPath>
          </text>
        </svg>
        <Sparkles count={34} />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        {/* Logos + names */}
        <div className="rise mx-auto flex max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8" style={{ "--d": "0ms" }}>
          {organisations.map((o, i) => (
            <div key={o.name} className="flex items-center gap-3">
              {i === 1 && <span className="hidden h-10 w-px bg-gold/40 sm:block" />}
              <Logo org={o} size="h-14 w-14 sm:h-16 sm:w-16" />
              <span className="text-left font-caps text-[13px] leading-snug font-semibold tracking-[0.16em] text-ivory sm:text-sm">
                {o.name}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-10 font-caps text-[11px] tracking-[0.5em] text-gold uppercase sm:text-xs">
          <Words text="Proudly Celebrating Our" start={300} />
        </p>

        <h1 className="mt-4 font-display leading-[0.9] font-semibold">
          <span className="word-in relative inline-flex items-start" style={{ "--d": "650ms" }}>
            <span className="text-gold-gradient text-[8.5rem] sm:text-[12rem] lg:text-[15rem]">4</span>
            <span className="text-gold-gradient mt-6 text-4xl sm:mt-10 sm:text-6xl lg:text-7xl">th</span>
          </span>
          <span className="block text-4xl text-ivory sm:text-6xl lg:text-7xl">
            <Words text="Anniversary Celebration" start={900} step={140} />
          </span>
        </h1>

        <p className="rise mx-auto mt-6 max-w-2xl text-base text-muted italic sm:text-lg" style={{ "--d": "1300ms" }}>
          {site.tagline}
        </p>

        {/* Two events pills */}
        <div className="rise mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2" style={{ "--d": "1500ms" }}>
          <a href="#career" className="lux-card group flex items-center gap-4 rounded-2xl p-4 text-left transition hover:-translate-y-1">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Icon name="laptop" className="h-6 w-6" /></span>
            <span>
              <span className="block text-[11px] tracking-[0.2em] text-gold uppercase">{careerEvent.time}</span>
              <span className="block font-display text-xl text-ivory">{careerEvent.title}</span>
            </span>
            <Icon name="arrow" className="ml-auto h-5 w-5 text-gold transition group-hover:translate-x-1" />
          </a>
          <a href="#runway" className="lux-card group flex items-center gap-4 rounded-2xl p-4 text-left transition hover:-translate-y-1">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose/15 text-rose-light"><Icon name="sparkle" className="h-6 w-6" /></span>
            <span>
              <span className="block text-[11px] tracking-[0.2em] text-rose-light uppercase">{runwayEvent.time}</span>
              <span className="block font-display text-xl text-ivory">{runwayEvent.title} <em className="text-muted">— {runwayEvent.subtitle}</em></span>
            </span>
            <Icon name="arrow" className="ml-auto h-5 w-5 text-rose-light transition group-hover:translate-x-1" />
          </a>
        </div>

        <div className="rise mt-10 flex flex-col items-center gap-6" style={{ "--d": "1750ms" }}>
          <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ivory/85">
            <span className="flex items-center gap-2"><Icon name="calendar" className="h-4 w-4 text-gold" />{site.date}</span>
            <span className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-gold" />Madurai</span>
          </p>
          <Countdown target={site.countdownTo} />
        </div>
      </div>

      <a href="#schedule" aria-label="Scroll down" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col lg:flex items-center gap-2 text-[10px] tracking-[0.3em] text-gold/70 uppercase">
        Scroll
        <span className="h-10 w-px animate-float bg-gradient-to-b from-gold to-transparent" />
      </a>
    </section>
  );
}
