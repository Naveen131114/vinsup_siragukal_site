import { useState } from "react";

const initials = (name = "") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "★";

/** Image that falls back to a gold monogram if the file is missing. */
export default function SmartImage({ src, alt, name, className = "", fallbackClass = "" }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#2a2418,#0f0d0a_70%)] ${fallbackClass}`}
      >
        <span className="font-display text-5xl font-semibold text-gold-gradient">{initials(name || alt)}</span>
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
