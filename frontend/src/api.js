/**
 * Thin API layer. Every read falls back to src/data/site.js if FastAPI isn't
 * running, so the demo never shows an error screen in front of a client.
 * Writes (reservation, enquiry) fall back to a locally generated reference.
 */

import {
  RESTAURANT,
  MENU_SECTIONS,
  TASTING_MENU,
  PRIVATE_DINING,
  REVIEWS,
} from "./data/site.js";

const BASE = import.meta.env.VITE_API_BASE ?? ""; // "" → Vite proxies /api

async function get(path, fallback) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout ? AbortSignal.timeout(3500) : undefined,
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch {
    return fallback;
  }
}

async function post(path, body, fallback) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.detail || "Request failed");
    return data;
  } catch (err) {
    if (err?.message && !/fetch|network|failed to fetch/i.test(err.message)) {
      throw err; // real validation error from the API — show it
    }
    return fallback();
  }
}

const ref = (prefix) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

export const api = {
  restaurant: () => get("/api/restaurant", RESTAURANT),
  menu: () => get("/api/menu", { sections: MENU_SECTIONS }),
  tasting: () => get("/api/tasting-menu", { courses: TASTING_MENU }),
  privateDining: () => get("/api/private-dining", PRIVATE_DINING),
  reviews: () => get("/api/reviews", REVIEWS),

  reserve: (payload) =>
    post("/api/reservations", payload, () => ({
      reference: ref("MBK"),
      status: "requested",
      message:
        "Table requested. The host will confirm on WhatsApp within 30 minutes.",
    })),

  enquire: (payload) =>
    post("/api/enquiries", payload, () => ({
      reference: ref("PD"),
      message: "Enquiry received. Kanwar's team replies within one working day.",
    })),
};
