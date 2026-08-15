import { Link } from "react-router-dom";
import { Reveal, Rule } from "../components/primitives.jsx";
import { RESTAURANT as R } from "../data/site.js";

export function Privacy() {
  return (
    <section className="pagehead section">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Privacy</span>
          <h1>What we keep, and for how long</h1>
          <Rule />
          <p style={{ marginTop: "2rem" }}>
            A reservation stores your name, mobile number, date, time, party size and
            occasion. The host uses it to confirm the table and to seat you. Nothing is
            sold or shared with advertisers.
          </p>
          <p>
            Booking records are deleted after twelve months. To have yours removed
            sooner, write to <a href={`mailto:${R.email}`}>{R.email}</a> or call{" "}
            <a href={`tel:${R.phone_dial}`}>{R.phone_display}</a>.
          </p>
          <p>
            The site uses no advertising cookies. If analytics are switched on, they are
            anonymised and count visits only.
          </p>
          <p className="muted">
            Placeholder text for the demo. Replace with the client's own policy before
            the site goes live.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="pagehead section">
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1>That page isn't on the menu</h1>
        <p>The link may be old. Everything else is one tap away.</p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.6rem" }}>
          <Link className="btn btn--solid" to="/">
            Back to home
          </Link>
          <Link className="btn btn--ghost" to="/reserve">
            Reserve a table
          </Link>
        </div>
      </div>
    </section>
  );
}
