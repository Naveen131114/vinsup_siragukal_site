import { useEffect, useRef, useState } from "react";

/** Fades/slides children into view when scrolled to. */
export default function Reveal({ as: Tag = "div", variant = "", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const v = variant ? `reveal-${variant}` : "";
  return (
    <Tag
      ref={ref}
      style={{ "--d": `${delay}ms` }}
      className={`reveal ${v} ${visible ? "is-visible" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
