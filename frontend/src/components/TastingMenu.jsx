import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks";
import { Reveal, Rule } from "./primitives.jsx";

/**
 * THE SIGNATURE ELEMENT — seven courses, one at a time.
 *
 * The track is (n + 1) viewport-heights tall and the stage is sticky inside it.
 * Scroll progress maps to a course index; each card flies in from depth, holds
 * at Z = 0, then falls back and away.
 *
 * Height comes only from the spacer divs. The cards are absolutely positioned
 * inside an overflow:hidden stage, so a card mid-flight can never add scrollable
 * height — which is exactly what produces the growing blank area under a footer.
 */
export default function TastingMenu({ courses }) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const n = courses.length;

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;

    const paint = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const distance = rect.height - vh;
      if (distance <= 0) return;

      // 0 at the moment the track sticks, 1 when it releases
      const p = Math.min(Math.max(-rect.top / distance, 0), 1);
      const pos = p * n - 0.5; // continuous course position

      let current = 0;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = pos - i; // -1 = coming, 0 = front, +1 = gone

        if (d > -0.02 && d < 0.98) current = i;

        if (d < -1.15 || d > 1.15) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          return;
        }
        el.style.visibility = "visible";

        if (d <= 0) {
          // rising out of depth
          const k = -d; // 0 → 1
          el.style.transform =
            `translate3d(0, ${k * 46}px, ${-460 * k}px) ` +
            `rotateX(${-k * 9}deg) scale(${1 - k * 0.06})`;
          el.style.opacity = String(Math.max(0, 1 - k * 1.05));
        } else {
          // passing over the viewer and away
          const k = d;
          el.style.transform =
            `translate3d(0, ${-k * 70}px, ${340 * k}px) ` +
            `rotateX(${k * 12}deg) scale(${1 + k * 0.05})`;
          el.style.opacity = String(Math.max(0, 1 - k * 1.35));
        }
      });
      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [n, reduced]);

  const intro = (
    <div className="wrap tasting__intro">
      <Reveal>
        <span className="eyebrow">The tasting menu</span>
        <h2 style={{ fontSize: "var(--step-3)", maxWidth: "16ch" }}>
          Seven courses, in the order the kitchen intends
        </h2>
        <p className="lede" style={{ marginTop: "1.4rem" }}>
          ₹4,800 per guest. Vegetarian and Jain versions of every course. The table is
          held for three hours.
        </p>
        <Rule />
      </Reveal>
    </div>
  );

  // Reduced motion: same content, plain list, no scroll hijack.
  if (reduced) {
    return (
      <section className="tasting" aria-labelledby="tasting-title">
        {intro}
        <div className="wrap section--tight">
          <div className="tasting__list">
            {courses.map((c) => (
              <article className="course" key={c.course}>
                <div className="course__no">Course {String(c.course).padStart(2, "0")}</div>
                <h3 className="course__name">{c.name}</h3>
                <p className="course__line">{c.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="tasting" aria-labelledby="tasting-title">
      {intro}

      <div className="tasting__track" ref={trackRef}>
        <div className="tasting__stage">
          <ol className="tasting__progress" aria-hidden="true">
            {courses.map((c, i) => (
              <li key={c.course} className={`tasting__dot ${i === active ? "is-on" : ""}`} />
            ))}
          </ol>

          <div className="tasting__deck">
            {courses.map((c, i) => (
              <article
                className="course"
                key={c.course}
                ref={(el) => (cardRefs.current[i] = el)}
                style={{ zIndex: n - i }}
              >
                <div className="course__no">Course {String(c.course).padStart(2, "0")}</div>
                <h3 className="course__name">{c.name}</h3>
                <p className="course__line">{c.line}</p>
              </article>
            ))}
          </div>
        </div>

        {/* scroll length — one viewport per course, plus one to land on */}
        {courses.map((c) => (
          <div className="tasting__spacer" key={`sp-${c.course}`} aria-hidden="true" />
        ))}
        <div className="tasting__spacer" aria-hidden="true" />
      </div>

      {/* Same content for screen readers and crawlers; the deck above is visual. */}
      <h2 id="tasting-title" className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
        The seven-course tasting menu
      </h2>
    </section>
  );
}
