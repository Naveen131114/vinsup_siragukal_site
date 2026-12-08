import { testimonials, site } from "../data/eventData.js";
import SectionTitle from "./SectionTitle.jsx";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

/** Turns any Instagram reel/post URL into its embed URL. Returns null for placeholders. */
function toEmbed(url = "") {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!m || m[2].startsWith("REPLACE")) return null;
  const type = m[1] === "reels" ? "reel" : m[1];
  return `https://www.instagram.com/${type}/${m[2]}/embed/`;
}

function ReelCard({ t, i }) {
  const src = toEmbed(t.url);
  return (
    <Reveal delay={i * 110} variant="zoom"
      className="w-[78vw] max-w-[340px] shrink-0 snap-center sm:w-[300px] lg:w-auto lg:max-w-none">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-gold-light via-gold-deep to-rose p-[1.5px] shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-ink-3">
          {src ? (
            <iframe src={src} title={t.name} loading="lazy" allowFullScreen scrolling="no"
              className="absolute inset-0 h-full w-full border-0 bg-white" />
          ) : (
            <a href={t.url} target="_blank" rel="noreferrer" className="theme-dark-surface group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_30%,#2b2418,#0e0c09_75%)] p-6 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/40 transition group-hover:scale-110 group-hover:bg-gold group-hover:text-ink">
                <Icon name="play" className="ml-1 h-7 w-7" />
              </span>
              <span className="font-display text-xl text-ivory">{t.name}</span>
              <span className="text-xs text-muted">Add the Instagram reel link in eventData.js</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <div aria-hidden="true" className="absolute top-20 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <SectionTitle kicker="Voices of Vinsup" title="Stories From Our" accent="Students"
        sub="Hear it from the people who walked through our doors — real experiences, straight from Instagram." />

      {/* Swipe on mobile/tablet, 5-up grid on large screens */}
      <div className="no-scrollbar relative -mx-4 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:px-6 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {testimonials.map((t, i) => <ReelCard key={i} t={t} i={i} />)}
      </div>
      <p className="mt-2 text-center text-xs text-muted lg:hidden">← Swipe to see more →</p>

      <Reveal className="mt-10 text-center">
        <a href={site.contact.instagram} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">
          <Icon name="instagram" className="h-5 w-5" /> Follow us on Instagram
        </a>
      </Reveal>
    </section>
  );
}
