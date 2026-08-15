import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useScrolled } from "../hooks";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/private-dining", label: "Private dining" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();

  // close the drawer on route change so the next page isn't hidden behind it
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`nav ${scrolled || open ? "is-stuck" : ""}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__mark" aria-label="Mehfil by Kanwar, home">
          Mehfil
          <span>by Kanwar</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/reserve" className="btn btn--solid nav__cta">
            Reserve a table
          </Link>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      <div id="nav-drawer" className={`nav__drawer ${open ? "is-open" : ""}`}>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === "/"}>
            {l.label}
          </NavLink>
        ))}
        <NavLink to="/reserve">Reserve a table</NavLink>
      </div>
    </header>
  );
}
