import { useState } from "react";
import { api } from "../api.js";
import { useAsync } from "../hooks";
import { Photo, Reveal, Rule, Tilt3D, rupees } from "../components/primitives.jsx";
import { PRIVATE_DINING, RESTAURANT as R } from "../data/site.js";

export default function PrivateDining() {
  const { data } = useAsync(() => api.privateDining(), PRIVATE_DINING);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: 14,
    room: "baithak",
    message: "",
  });
  const [state, setState] = useState({ status: "idle", error: "", result: null });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (form.name.trim().length < 2) return setState({ status: "idle", error: "Enter a name." });
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, "").slice(-10)))
      return setState({ status: "idle", error: "Enter a 10-digit mobile number." });

    setState({ status: "sending", error: "", result: null });
    try {
      const result = await api.enquire({ ...form, guests: Number(form.guests) });
      setState({ status: "done", error: "", result });
    } catch (err) {
      setState({ status: "idle", error: err.message || "Could not send. Try WhatsApp instead." });
    }
  }

  if (state.status === "done") {
    return (
      <section className="pagehead section">
        <div className="wrap">
          <div className="confirm">
            <span className="eyebrow">Enquiry sent</span>
            <div className="confirm__ref">{state.result.reference}</div>
            <p>{state.result.message}</p>
            <p className="formnote">
              Faster on WhatsApp:{" "}
              <a href={`https://wa.me/${R.whatsapp}`} target="_blank" rel="noreferrer">
                {R.phone_display}
              </a>
            </p>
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
            <span className="eyebrow">Private dining</span>
            <h1>Two rooms, both off the main floor</h1>
            <p>{data.intro}</p>
            <Rule />
          </Reveal>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <div className="rooms">
            {data.rooms.map((room, i) => (
              <Reveal key={room.id} delay={i * 110}>
                <Tilt3D max={6} innerClassName="room">
                  <Photo src={room.photo} label={room.name} ratio="16 / 10" />
                  <div className="room__body">
                    <h2 className="room__name tilt__lift--sm">{room.name}</h2>
                    <p className="muted">{room.note}</p>
                    <dl>
                      <div className="spec">
                        <dt>Seated</dt>
                        <dd>{room.seated} guests</dd>
                      </div>
                      <div className="spec">
                        <dt>Standing</dt>
                        <dd>{room.standing} guests</dd>
                      </div>
                      <div className="spec">
                        <dt>Minimum spend</dt>
                        <dd>{rupees(room.minimum_spend)}</dd>
                      </div>
                    </dl>
                  </div>
                </Tilt3D>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap chef">
          <Reveal>
            <span className="eyebrow">Included</span>
            <ul className="included">
              {data.included.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="muted" style={{ marginTop: "2rem" }}>
              A third photo of the room, the projector and the private entrance goes here —
              replace with your actual photos.
            </p>
            <Photo src="/baithak-room.webp" label="The Baithak, set for fourteen" ratio="16 / 9" />
          </Reveal>

          <Reveal delay={100}>
            <span className="eyebrow">Enquire</span>
            <h2 style={{ fontSize: "var(--step-2)", marginBottom: "1.6rem" }}>
              Tell us the date and the headcount
            </h2>

            <form className="form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="pd-name">Name</label>
                <input id="pd-name" value={form.name} onChange={set("name")} autoComplete="name" required />
              </div>

              <div className="row2">
                <div className="field">
                  <label htmlFor="pd-phone">Mobile</label>
                  <input
                    id="pd-phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="98765 43210"
                    value={form.phone}
                    onChange={set("phone")}
                    autoComplete="tel"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="pd-date">Date</label>
                  <input id="pd-date" type="date" value={form.date} onChange={set("date")} />
                </div>
              </div>

              <div className="row2">
                <div className="field">
                  <label htmlFor="pd-guests">Guests</label>
                  <input
                    id="pd-guests"
                    type="number"
                    min="6"
                    max="120"
                    value={form.guests}
                    onChange={set("guests")}
                  />
                </div>
                <div className="field">
                  <label htmlFor="pd-room">Room</label>
                  <select id="pd-room" value={form.room} onChange={set("room")}>
                    {data.rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                    <option value="either">Either — advise me</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="pd-msg">Anything else</label>
                <textarea
                  id="pd-msg"
                  rows="3"
                  value={form.message}
                  onChange={set("message")}
                  placeholder="Occasion, dietary needs, timings"
                />
              </div>

              {state.error && <p className="error">{state.error}</p>}

              <div>
                <button className="btn btn--solid" disabled={state.status === "sending"}>
                  {state.status === "sending" ? "Sending" : "Send enquiry"}
                </button>
              </div>
              <p className="formnote">
                Or message the host directly on WhatsApp — usually answered within the hour.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
