#!/usr/bin/env bash
# Start the demo API on http://127.0.0.1:8000  (docs at /docs)
set -e
python -m venv .venv 2>/dev/null || true
. .venv/bin/activate
pip install -q -r requirements.txt
uvicorn app.main:app --reload --port 8000
