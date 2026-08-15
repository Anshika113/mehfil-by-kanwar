import { Link } from "react-router-dom";
import { RESTAURANT as R } from "../data/site.js";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function to12h(t) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 && h < 24 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""} ${suffix}`;
}

export default function Footer() {
  const today = DAYS[new Date().getDay()];
  const a = R.address;
  const mapQuery = encodeURIComponent(
    `${R.name}, ${a.street}, ${a.locality}, ${a.city} ${a.postal_code}`,
  );

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          {/* NAP as selectable text, never inside an image — Google has to read it */}
          <div>
            <h3>Find us</h3>
            <address>
              {R.name}
              <br />
              {a.street}
              <br />
              {a.locality}, {a.city}
              <br />
              {a.region} {a.postal_code}
              <br />
              <a href={`tel:${R.phone_dial}`}>{R.phone_display}</a>
              <br />
              <a href={`mailto:${R.email}`}>{R.email}</a>
            </address>
            <p style={{ marginTop: "1.2rem" }}>
              <a
                className="btn btn--ghost"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
            </p>
          </div>

          <div>
            <h3>Hours</h3>
            <div className="hours">
              {R.hours.map((h) => (
                <div key={h.day} className={h.day === today ? "is-today" : ""}>
                  <span>{h.day}</span>
                  <span>
                    {to12h(h.opens)} – {to12h(h.closes)}
                  </span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginTop: "1.4rem", fontSize: "0.86rem" }}>
              {R.dress_code}
              <br />
              {R.parking}
            </p>
          </div>

          <div>
            <h3>The room</h3>
            <iframe
              className="map"
              title={`Map to ${R.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
            />
            <nav
              aria-label="Footer"
              style={{ display: "grid", gap: ".5rem", marginTop: "1.2rem" }}
            >
              <Link to="/menu">Menu</Link>
              <Link to="/private-dining">Private dining</Link>
              <Link to="/reserve">Reserve a table</Link>
              <Link to="/privacy">Privacy policy</Link>
            </nav>
          </div>
        </div>

        <div className="footer__base">
          <span>
            © {new Date().getFullYear()} {R.name}. Design and Developed by <a href="tel:+918604438328" style={{ color: "white", textDecoration: "underline" }}>Anshika</a>
          </span>
          <span className="pay">
            {R.payments.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
