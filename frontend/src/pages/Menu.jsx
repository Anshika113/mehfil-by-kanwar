import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { useAsync } from "../hooks";
import { Photo, Reveal, Rule, Tilt3D, rupees } from "../components/primitives.jsx";
import { MENU_SECTIONS } from "../data/site.js";

const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "veg", label: "Vegetarian" },
  { id: "non-veg", label: "Non-vegetarian" },
  { id: "jain", label: "Jain" },
];

const DIET_LABEL = { veg: "Vegetarian", "non-veg": "Non-vegetarian", jain: "Jain" };

export default function Menu() {
  const { data } = useAsync(() => api.menu(), { sections: MENU_SECTIONS });
  const [filter, setFilter] = useState("all");

  const sections = useMemo(() => {
    if (filter === "all") return data.sections;
    return data.sections
      .map((s) => ({ ...s, items: s.items.filter((i) => i.diet === filter) }))
      .filter((s) => s.items.length);
  }, [data, filter]);

  const signatures = useMemo(
    () => data.sections.flatMap((s) => s.items).filter((i) => i.signature).slice(0, 6),
    [data],
  );

  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">The menu</span>
            <h1>Prices are per plate. Portions are for sharing.</h1>
            <p>
              Kitchen closes half an hour before the room does. Anything can be made
              without onion and garlic — tell the host when you sit.
            </p>
            <Rule />
          </Reveal>
        </div>
      </section>

      {/* Only the six signature dishes carry a photo. The rest is type — that
          restraint is what reads as expensive. */}
      <section className="section section--tight">
        <div className="wrap">
          <div className="signatures">
            {signatures.map((d, i) => (
              <Reveal key={d.name} delay={i * 60}>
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

          <div className="menu__filters" role="group" aria-label="Filter the menu">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`pill ${filter === f.id ? "is-on" : ""}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          {sections.length === 0 && (
            <p className="muted">
              Nothing on the printed menu matches that. The kitchen will still cook it —
              ask the host.
            </p>
          )}

          {sections.map((s) => (
            <section className="menu__section" key={s.id} aria-labelledby={`sec-${s.id}`}>
              <Reveal>
                <div className="menu__head">
                  <h2 id={`sec-${s.id}`}>{s.title}</h2>
                  {s.note && <span className="menu__note">{s.note}</span>}
                </div>
                <Rule />
              </Reveal>

              {s.items.map((d, i) => (
                <Reveal className="dish" key={d.name} delay={Math.min(i * 45, 180)}>
                  <h3 className="dish__name">
                    <span
                      className={`diet diet--${d.diet}`}
                      title={DIET_LABEL[d.diet]}
                      aria-label={DIET_LABEL[d.diet]}
                      role="img"
                    />
                    {d.name}
                  </h3>
                  <span className="dish__price">{rupees(d.price)}</span>
                  <p className="dish__desc">{d.description}</p>
                </Reveal>
              ))}
            </section>
          ))}

          <Reveal style={{ marginTop: "clamp(3rem, 7vw, 5rem)" }}>
            <p className="muted">
              A 5% service charge applies to tables of six and above. Taxes as
              applicable.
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
