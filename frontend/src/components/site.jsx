import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { RESTAURANT as R } from "../data/site.js";
import { useAsync } from "../hooks";
import { api } from "../api.js";
import { Reveal } from "./primitives.jsx";

/* Pre-filled WhatsApp message — the single biggest lead driver on these sites. */
export function WhatsAppFloat({ message = "Hi, I saw your website. I'd like to book a table." }) {
  const href = `https://wa.me/${R.whatsapp}?text=${encodeURIComponent(message)}`;
  return (
    <a className="wa" href={href} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 14.16c-.25.69-1.44 1.32-1.99 1.36-.53.05-1.02.24-3.45-.72-2.9-1.14-4.74-4.1-4.88-4.29-.14-.19-1.17-1.55-1.17-2.96 0-1.41.74-2.1 1-2.39.25-.29.55-.36.74-.36.18 0 .37 0 .53.01.17.01.4-.07.63.48.24.58.8 2 .87 2.14.07.15.12.32.02.51-.09.19-.14.31-.28.48-.14.17-.3.37-.42.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.09 1.66.78 1.95.93.29.14.48.21.55.33.07.12.07.69-.18 1.36Z" />
      </svg>
    </a>
  );
}

/* Two actions only. Three or more and nothing gets tapped. */
export function StickyBar() {
  return (
    <nav className="stickybar" aria-label="Quick actions">
      <Link to="/reserve">Reserve</Link>
      <a href={`tel:${R.phone_dial}`}>Call</a>
    </nav>
  );
}

/* React Router keeps scroll position between routes; on a long page that lands
   you mid-content on the next one. Reset on every navigation. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);
  return null;
}

/* Restaurant schema — servesCuisine, priceRange, acceptsReservations. */
export function Schema() {
  useEffect(() => {
    const a = R.address;
    const json = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: R.name,
      description: R.tagline,
      servesCuisine: R.cuisine,
      priceRange: R.price_range,
      acceptsReservations: "True",
      telephone: R.phone_dial,
      email: R.email,
      url: window.location.origin,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${a.street}, ${a.locality}`,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postal_code,
        addressCountry: a.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: R.geo.lat, longitude: R.geo.lng },
      openingHoursSpecification: R.hours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${h.day}`,
        opens: h.opens,
        closes: h.closes,
      })),
      paymentAccepted: R.payments.join(", "),
      hasMenu: `${window.location.origin}/menu`,
    };

    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.text = JSON.stringify(json);
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);
  return null;
}

/* Live Google reviews go here. Demo reads the API/sample set. */
export function Reviews() {
  const { data } = useAsync(() => api.reviews(), null);
  if (!data) return null;

  return (
    <section className="section section--tight" aria-labelledby="reviews-title">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow" id="reviews-title">
            From Google
          </span>
          <div className="gscore">
            <b>{data.rating.toFixed(1)}</b>
            <span className="muted">{data.count} reviews · updated weekly</span>
          </div>
        </Reveal>
        <div className="reviews">
          {data.reviews.map((r, i) => (
            <Reveal key={r.author} className="review" delay={i * 90}>
              <div className="review__stars" aria-label={`${r.rating} out of 5`}>
                {"★".repeat(r.rating)}
                <span style={{ opacity: 0.25 }}>{"★".repeat(5 - r.rating)}</span>
              </div>
              <p style={{ margin: "0.8rem 0 1rem" }}>{r.text}</p>
              <div className="review__who">
                {r.author} · {r.when}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
