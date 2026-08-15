import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useAsync } from "../hooks";
import { Photo, Reveal, Rule, Tilt3D, rupees } from "../components/primitives.jsx";
import { Reviews } from "../components/site.jsx";
import TastingMenu from "../components/TastingMenu.jsx";
import { MENU_SECTIONS, TASTING_MENU, RESTAURANT as R } from "../data/site.js";

export default function Home() {
  const { data: tasting } = useAsync(() => api.tasting(), { courses: TASTING_MENU });
  const { data: menu } = useAsync(() => api.menu(), { sections: MENU_SECTIONS });

  const signatures = menu.sections
    .flatMap((s) => s.items)
    .filter((i) => i.signature)
    .slice(0, 6);

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="hero">
        <div className="hero__stage" aria-hidden="true">
          {/* Drop the client's 8-second dining-room loop in here and delete the
              <img> below. Keep it muted, autoplay, playsInline, with a poster.
          <video className="hero__video" autoPlay muted loop playsInline
                 poster="/hero-poster.webp">
            <source src="/dining-room.mp4" type="video/mp4" />
          </video> */}
          <img className="hero__still" src="/hero-poster.webp" alt="" fetchpriority="high" />
          <div className="hero__poster" />
          <div className="hero__haze" />
          <div className="hero__scrim" />
        </div>

        <div className="wrap hero__content">
          <span className="eyebrow">Hazratganj, Lucknow</span>
          <h1 className="hero__title">North Indian, cooked slowly.</h1>
          <p className="hero__line">
            Dinner from seven. The nihari has been on the fire since four.
          </p>
          <div className="hero__actions">
            {/* Primary CTA sits above the fold on desktop and mobile */}
            <Link to="/reserve" className="btn btn--solid">
              Reserve a table
            </Link>
            <Link to="/menu" className="btn btn--ghost">
              See the menu
            </Link>
          </div>
          <div className="hero__meta">
            <span>Seven-course tasting</span>
            <span>Two private rooms</span>
            <span>Valet parking</span>
          </div>
        </div>
        <span className="hero__scroll" aria-hidden="true">
          Scroll
        </span>
      </section>

      {/* ----------------------------------------------------------- chef note */}
      <section className="section" aria-labelledby="chef-title">
        <div className="wrap chef">
          <Reveal>
            <Tilt3D max={7}>
              <Photo src="/chef-kanwar.webp" alt="Kanwar Pratap Singh, chef and owner" label="Kanwar Pratap Singh" ratio="4 / 5" eager />
            </Tilt3D>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">The kitchen</span>
            <h2 className="chef__name" id="chef-title">
              Kanwar Pratap Singh
            </h2>
            <div className="chef__role">Chef and owner</div>
            <p>
              I cooked in other people's kitchens for nineteen years. Most of them were
              in a hurry. This one is not — the dal sits for a full day, the nihari
              starts in the afternoon, and the bread is baked when your table orders it.
            </p>
            <p>
              The recipes are my grandmother's, written down in a notebook I still keep
              in the pass. I have changed the salt and almost nothing else.
            </p>
            <p>
              We seat forty-two people a night. That is deliberate. It is the number my
              kitchen can cook for properly.
            </p>
            <div className="chef__sign">Kanwar</div>
            <Rule />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------- six signature dishes */}
      <section className="section section--tight" aria-labelledby="sig-title">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow" id="sig-title">
              Six dishes worth photographing
            </span>
          </Reveal>
          <div className="signatures">
            {signatures.map((d, i) => (
              <Reveal key={d.name} delay={i * 70}>
                <Tilt3D max={9} innerClassName="sigcard">
                  <Photo src={d.photo} label={d.name} ratio="3 / 4" />
                  <div className="sigcard__body tilt__lift--sm">
                    <div className="sigcard__name">{d.name}</div>
                    <div className="sigcard__price">{rupees(d.price)}</div>
                  </div>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link to="/menu" className="btn btn--ghost">
              Full menu
            </Link>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------- SIGNATURE ELEMENT */}
      <TastingMenu courses={tasting.courses} />

      {/* --------------------------------------------------------- private line */}
      <section className="section" aria-labelledby="pd-title">
        <div className="wrap chef">
          <Reveal>
            <span className="eyebrow" id="pd-title">
              Private dining
            </span>
            <h2 style={{ fontSize: "var(--step-2)", maxWidth: "16ch" }}>
              Two rooms with doors that close
            </h2>
            <p style={{ marginTop: "1.2rem" }}>
              Fourteen seated in the Baithak, thirty-two in the Durbar. Both have their
              own host and a set menu planned with the chef.
            </p>
            <Link to="/private-dining" className="btn btn--ghost">
              See both rooms
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <Tilt3D max={6}>
              <Photo src="/durbar-room.webp" label="The Durbar" ratio="16 / 11" />
            </Tilt3D>
          </Reveal>
        </div>
      </section>

      <Reviews />

      {/* ------------------------------------------------------------- closing */}
      <section className="section section--tight">
        <div className="wrap" style={{ textAlign: "center" }}>
          <Reveal>
            <h2 style={{ fontSize: "var(--step-3)", margin: "0 auto 1.6rem", maxWidth: "14ch" }}>
              A table takes a minute to book
            </h2>
            <p className="muted" style={{ margin: "0 auto 2rem" }}>
              {R.hours[0].day.slice(0, 3)}–Fri from 7 pm · Weekends from 12:30 pm
            </p>
            <Link to="/reserve" className="btn btn--solid">
              Reserve a table
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
