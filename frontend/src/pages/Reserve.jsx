import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { Reveal, Rule } from "../components/primitives.jsx";
import { RESTAURANT as R } from "../data/site.js";

/* Pills, not a dropdown — one tap instead of three, and every option is visible. */
const DINNER = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"];
const LUNCH = ["12:30", "13:00", "13:30", "14:00"];

const OCCASIONS = [
  { id: "none", label: "No occasion" },
  { id: "birthday", label: "Birthday" },
  { id: "anniversary", label: "Anniversary" },
  { id: "business", label: "Business dinner" },
  { id: "celebration", label: "Celebration" },
];

const label12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  const s = h >= 12 ? "pm" : "am";
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${s}`;
};

const today = () => new Date().toISOString().slice(0, 10);

export default function Reserve() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: today(),
    time: "20:00",
    party_size: 2,
    occasion: "none",
  });
  const [state, setState] = useState({ status: "idle", error: "", result: null });

  // Lunch only runs on weekends, so the pills change with the chosen date.
  const slots = useMemo(() => {
    const day = new Date(form.date || today()).getDay(); // 0 Sun, 6 Sat
    return day === 0 || day === 6 ? [...LUNCH, ...DINNER] : DINNER;
  }, [form.date]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    const phone = form.phone.replace(/\D/g, "").slice(-10);
    if (form.name.trim().length < 2)
      return setState({ ...state, error: "Enter a name for the booking." });
    if (!/^\d{10}$/.test(phone))
      return setState({ ...state, error: "Enter a 10-digit mobile number." });
    if (!slots.includes(form.time))
      return setState({ ...state, error: "Pick a time slot." });

    setState({ status: "sending", error: "", result: null });
    try {
      const result = await api.reserve({
        ...form,
        phone,
        party_size: Number(form.party_size),
      });
      setState({ status: "done", error: "", result });
    } catch (err) {
      setState({
        status: "idle",
        error: err.message || "Could not send. Call or WhatsApp the host instead.",
        result: null,
      });
    }
  }

  if (state.status === "done") {
    const waText = encodeURIComponent(
      `Hi, I booked a table. Reference ${state.result.reference} — ${form.name}, ` +
        `${form.party_size} guests, ${form.date} at ${label12(form.time)}.`,
    );
    return (
      <section className="pagehead section">
        <div className="wrap">
          <div className="confirm">
            <span className="eyebrow">Table requested</span>
            <div className="confirm__ref">{state.result.reference}</div>
            <p>{state.result.message}</p>
            <p className="muted">
              {form.name} · {form.party_size} guests · {form.date} at {label12(form.time)}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.6rem" }}>
              <a
                className="btn btn--solid"
                href={`https://wa.me/${R.whatsapp}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
              >
                Confirm on WhatsApp
              </a>
              <Link className="btn btn--ghost" to="/menu">
                See the menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pagehead">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Reserve</span>
            <h1>Six fields. No account.</h1>
            <p>
              The host confirms on WhatsApp within thirty minutes. Tables of more than
              twelve are handled by <Link to="/private-dining">private dining</Link>.
            </p>
            <Rule />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Reveal>
            <form className="form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="r-name">Name</label>
                <input
                  id="r-name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="row2">
                <div className="field">
                  <label htmlFor="r-phone">Mobile</label>
                  <input
                    id="r-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="r-date">Date</label>
                  <input
                    id="r-date"
                    type="date"
                    min={today()}
                    value={form.date}
                    onChange={(e) => set("date", e.target.value)}
                    required
                  />
                </div>
              </div>

              <fieldset className="fieldset">
                <legend>Time</legend>
                <div className="slots">
                  {slots.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`slot ${form.time === t ? "is-on" : ""}`}
                      aria-pressed={form.time === t}
                      onClick={() => set("time", t)}
                    >
                      {label12(t)}
                    </button>
                  ))}
                </div>
                <p className="formnote">
                  Lunch runs on Saturday and Sunday only.
                </p>
              </fieldset>

              <div className="row2">
                <div className="field">
                  <label htmlFor="r-party">Guests</label>
                  <select
                    id="r-party"
                    value={form.party_size}
                    onChange={(e) => set("party_size", e.target.value)}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="r-occasion">Occasion</label>
                  <select
                    id="r-occasion"
                    value={form.occasion}
                    onChange={(e) => set("occasion", e.target.value)}
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {state.error && <p className="error">{state.error}</p>}

              <div>
                <button className="btn btn--solid" disabled={state.status === "sending"}>
                  {state.status === "sending" ? "Sending" : "Request the table"}
                </button>
              </div>

              <p className="formnote">
                Prefer to talk? Call{" "}
                <a href={`tel:${R.phone_dial}`}>{R.phone_display}</a> — the host picks up
                from 11 am.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
