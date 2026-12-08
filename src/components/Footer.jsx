import { organisations, site } from "../data/eventData.js";
import Logo from "./Logo.jsx";
import Reveal from "./Reveal.jsx";
import { Icon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink-2">
      {/* Closing CTA */}
      <div className="relative px-4 py-20 text-center sm:px-6 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(212,175,55,.15),transparent)]" />
        <Reveal className="relative">
          <p className="font-caps text-[11px] tracking-[0.4em] text-gold uppercase">See you on</p>
          <p className="mt-4 font-display text-5xl font-semibold sm:text-7xl"><span className="text-gold-gradient">12 · 12 · 2026</span></p>
          <p className="mt-4 text-muted">{site.venue.name}, {site.venue.address}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#register" className="rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-7 py-3.5 text-sm font-bold tracking-wide text-ink uppercase transition hover:scale-105">Register Now</a>
            <a href={site.venue.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-3.5 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink">
              <Icon name="pin" className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 border-t border-gold/10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex -space-x-2">{organisations.map((o) => <Logo key={o.name} org={o} />)}</div>
          <p className="mt-4 font-caps text-sm tracking-[0.15em] text-ivory">{organisations.map((o) => o.name).join(" & ")}</p>
          <p className="mt-2 text-sm text-muted">Madurai, Tamil Nadu</p>
        </div>
        <div>
          <p className="font-caps text-xs tracking-[0.25em] text-gold uppercase">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ivory/80">
            {[["#career", "Career Guidance"], ["#runway", "Runway Sparks"], ["#register", "Register"], ["#testimonials", "Testimonials"]].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-caps text-xs tracking-[0.25em] text-gold uppercase">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/80">
            <li><a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-gold"><Icon name="phone" className="h-4 w-4 text-gold" />{site.contact.phone}</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 hover:text-gold"><Icon name="mail" className="h-4 w-4 text-gold" />{site.contact.email}</a></li>
            <li><a href={site.contact.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-gold"><Icon name="instagram" className="h-4 w-4 text-gold" />Instagram</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-gold/10 py-6 text-center text-xs text-muted">© 2026 Vinsup Infotech Pvt Ltd & Vinsup Fashion Academy · Celebrating 4 Years</p>
    </footer>
  );
}
