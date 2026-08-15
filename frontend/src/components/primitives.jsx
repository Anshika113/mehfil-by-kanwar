import { useCallback, useRef, useState } from "react";
import { useInView, useReducedMotion } from "../hooks";

/* --------------------------------------------------------------------------
   Reveal — slow fade + 26px rise. #root has overflow-x: clip, so the pre-reveal
   offset can't add scrollable height below the footer.
   -------------------------------------------------------------------------- */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Brass hairline that draws itself left-to-right when it enters view. */
export function Rule({ className = "" }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  return <div ref={ref} className={`rule ${inView ? "is-in" : ""} ${className}`.trim()} />;
}

/* --------------------------------------------------------------------------
   Tilt3D — pointer-driven perspective tilt.
   Children can use .tilt__lift to sit forward on the Z axis, which is what
   makes it read as depth instead of a flat rotation. Disabled for touch
   (no hover) and for prefers-reduced-motion.
   -------------------------------------------------------------------------- */
export function Tilt3D({
  max = 8,
  scale = 1.015,
  className = "",
  innerClassName = "",
  sheen = true,
  children,
  ...rest
}) {
  const innerRef = useRef(null);
  const frame = useRef(0);
  const reduced = useReducedMotion();

  const onMove = useCallback(
    (e) => {
      if (reduced) return;
      const el = innerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.transition = "transform .12s linear";
        el.style.transform =
          `rotateY(${(px - 0.5) * max * 2}deg) ` +
          `rotateX(${(0.5 - py) * max * 2}deg) ` +
          `scale(${scale})`;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      });
    },
    [max, scale, reduced],
  );

  const onLeave = useCallback(() => {
    const el = innerRef.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.transition = "transform .6s cubic-bezier(.22,.61,.36,1)";
    el.style.transform = "";
  }, []);

  return (
    <div
      className={`tilt ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      <div ref={innerRef} className={`tilt__inner ${innerClassName}`.trim()}>
        {children}
        {sheen && <span className="tilt__sheen" aria-hidden="true" />}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Photo — renders the real image when `src` is set, otherwise a labelled
   placeholder. Research rule: never ship stock photos in a demo; make the
   swap-in obvious to the client instead.
   -------------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
   Photo — renders the image when `src` is set. If the file is missing or
   corrupt the <img> is dropped and the labelled placeholder shows through,
   so a bad filename degrades to a readable frame instead of a blank box.
   -------------------------------------------------------------------------- */
export function Photo({ src, alt = "", label, ratio = "4 / 5", className = "", eager = false }) {
  const [failed, setFailed] = useState(false);
  const show = src && !failed;

  return (
    <div className={`photo ${className}`.trim()} style={{ "--ratio": ratio }}>
      <p className="photo__hint" aria-hidden={show ? "true" : undefined}>
        <b>{label}</b>
        Replace with your actual photo
      </p>
      {show && (
        <img
          src={src}
          alt={alt || label || ""}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
