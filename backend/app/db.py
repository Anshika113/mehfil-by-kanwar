"""
Placeholder — no database in this demo build.

The site is a pitch demo, so content lives in app/content.py and form
submissions are held in memory. When a real DB is wanted:

1. pip install sqlalchemy psycopg2-binary   (or asyncpg)
2. Uncomment the engine below and point DATABASE_URL at Postgres.
3. In app/main.py, replace the _reservations / _enquiries lists with
   session.add(...) + session.commit().
4. Move MENU_SECTIONS / TASTING_MENU into tables and read them in the
   GET handlers. The response shapes stay identical, so the frontend
   needs no change at all.

# import os
# from sqlalchemy import create_engine
# from sqlalchemy.orm import declarative_base, sessionmaker
#
# DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./mehfil.db")
# engine = create_engine(DATABASE_URL, pool_pre_ping=True)
# SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
# Base = declarative_base()
"""
