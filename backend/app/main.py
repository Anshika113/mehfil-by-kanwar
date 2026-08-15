"""
Mehfil by Kanwar — demo backend.

Demo build: NO database is connected. All content is served from app/content.py
(in-memory). Reservations and enquiries are appended to an in-process list so the
UI can show a confirmation, and are dropped when the server restarts.

When a DB is needed later, see app/db.py — the swap points are marked there.
"""

from datetime import datetime
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .content import (
    MENU_SECTIONS,
    TASTING_MENU,
    PRIVATE_DINING,
    REVIEWS,
    RESTAURANT,
)
from .schemas import EnquiryIn, ReservationIn

app = FastAPI(
    title="Mehfil by Kanwar API",
    version="1.0.0",
    description="Demo API for the Mehfil by Kanwar restaurant site. No DB attached.",
)

# Vite dev server + preview + any local origin. Tighten this before going live.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ],
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- in-memory "storage" (demo only) -----------------------------------------
_reservations: list[dict] = []
_enquiries: list[dict] = []


@app.get("/api/health")
def health():
    return {"status": "ok", "database": "not connected (demo mode)"}


@app.get("/api/restaurant")
def restaurant():
    """NAP, hours, dress code, parking — used by footer + schema markup."""
    return RESTAURANT


@app.get("/api/menu")
def menu():
    return {"sections": MENU_SECTIONS}


@app.get("/api/tasting-menu")
def tasting_menu():
    return {"courses": TASTING_MENU}


@app.get("/api/private-dining")
def private_dining():
    return PRIVATE_DINING


@app.get("/api/reviews")
def reviews():
    """
    Demo stand-in for the live Google reviews widget. In production this proxies
    the Google Business Profile / Places API so the key never reaches the browser.
    """
    return {"source": "sample", "rating": 4.8, "count": 412, "reviews": REVIEWS}


@app.post("/api/reservations", status_code=201)
def create_reservation(payload: ReservationIn):
    if payload.party_size > 12:
        raise HTTPException(
            status_code=400,
            detail="Parties above 12 are handled by private dining. Use the enquiry form.",
        )
    record = payload.model_dump()
    record["id"] = f"MBK-{uuid4().hex[:6].upper()}"
    record["created_at"] = datetime.utcnow().isoformat()
    record["status"] = "requested"
    _reservations.append(record)
    return {
        "reference": record["id"],
        "status": record["status"],
        "message": "Table requested. The host will confirm on WhatsApp within 30 minutes.",
    }


@app.post("/api/enquiries", status_code=201)
def create_enquiry(payload: EnquiryIn):
    record = payload.model_dump()
    record["id"] = f"PD-{uuid4().hex[:6].upper()}"
    record["created_at"] = datetime.utcnow().isoformat()
    _enquiries.append(record)
    return {
        "reference": record["id"],
        "message": "Enquiry received. Kanwar's team replies within one working day.",
    }


# --- admin peek (demo convenience, remove or protect before shipping) ---------
@app.get("/api/_demo/submissions")
def submissions():
    return {"reservations": _reservations, "enquiries": _enquiries}
