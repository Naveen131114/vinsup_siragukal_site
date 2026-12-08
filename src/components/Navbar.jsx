import { useEffect, useState } from "react";
import { organisations } from "../data/eventData.js";
import Logo from "./Logo.jsx";
import { Icon } from "./Icons.jsx";

const links = [
  { href: "#schedule", label: "Schedule" },
  { href: "#career", label: "Career Guidance" },
  { href: "#runway", label: "Runway Sparks" },
  { href: "#register", label: "Register" },
  { href: "#testimonials", label: "Testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem("theme") === "light" ? "light" : "dark"
  ));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-gold/15 bg-ink/80 py-2.5 backdrop-blur-xl" : "py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Vinsup – home">
          <div className="flex -space-x-2">
            {organisations.map((o) => <Logo key={o.name} org={o} size="h-10 w-10 sm:h-11 sm:w-11" />)}
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="font-caps text-sm font-bold tracking-[0.18em] text-ivory">VINSUP</p>
            <p className="text-[10px] tracking-[0.22em] text-gold uppercase">Infotech · Fashion Academy</p>
          </div>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative text-sm text-ivory/80 transition hover:text-ivory">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            aria-pressed={theme === "light"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold transition hover:bg-gold/10"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <a
            href="#register"
            className="rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-4 py-2 text-xs font-bold tracking-wider text-ink uppercase shadow-[0_0_24px_-6px_rgba(212,175,55,.8)] transition hover:scale-105 sm:px-5 sm:text-[13px]"
          >
            Book ₹499
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 text-gold lg:hidden"
          >
            <Icon name="menu" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-ink/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-gold"
        >
          <Icon name="close" />
        </button>
        <ul className="flex h-full flex-col items-center justify-center gap-7">
          {links.map((l, i) => (
            <li
              key={l.href}
              className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
            >
              <a href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl text-ivory hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
