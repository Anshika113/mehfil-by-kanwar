from typing import Literal, Optional

from pydantic import BaseModel, EmailStr, Field


class ReservationIn(BaseModel):
    """Six fields, guest checkout, no account — matches the reserve form."""

    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=8, max_length=16, description="10-digit Indian mobile")
    date: str = Field(description="ISO date, e.g. 2026-09-14")
    time: str = Field(description="24h slot, e.g. 20:30")
    party_size: int = Field(ge=1, le=20)
    occasion: Optional[
        Literal["none", "birthday", "anniversary", "business", "celebration"]
    ] = "none"
    note: Optional[str] = Field(default=None, max_length=300)


class EnquiryIn(BaseModel):
    """Private dining enquiry."""

    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=8, max_length=16)
    email: Optional[EmailStr] = None
    date: Optional[str] = None
    guests: int = Field(ge=6, le=120)
    room: Optional[str] = None
    message: Optional[str] = Field(default=None, max_length=500)
