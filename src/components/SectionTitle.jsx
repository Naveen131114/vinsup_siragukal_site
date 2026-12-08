import Reveal from "./Reveal.jsx";

export default function SectionTitle({ kicker, title, accent, sub, align = "center", tone = "gold" }) {
  const al = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${al}`}>
      {kicker && (
        <span className={`flex items-center gap-3 font-caps text-[11px] tracking-[0.35em] uppercase ${tone === "rose" ? "text-rose-light" : "text-gold"}`}>
          <span className="hidden h-px w-8 bg-current opacity-60 sm:block" />
          {kicker}
          <span className="hidden h-px w-8 bg-current opacity-60 sm:block" />
        </span>
      )}
      <h2 className="font-display text-4xl leading-[1.05] font-semibold text-ivory sm:text-5xl lg:text-6xl">
        {title}{" "}
        {accent && <em className={`${tone === "rose" ? "text-rose-gradient" : "text-gold-gradient"} italic`}>{accent}</em>}
      </h2>
      {sub && <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </Reveal>
  );
}
