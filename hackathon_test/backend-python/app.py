import os
import psycopg
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="Hackathon Python API")
app.add_middleware(CORSMiddleware, allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")], allow_methods=["GET"], allow_headers=["*"])
def query():
    with psycopg.connect(host=os.getenv("DB_HOST","db"), port=int(os.getenv("DB_PORT","5432")), dbname=os.environ["POSTGRES_DB"], user=os.environ["POSTGRES_USER"], password=os.environ["POSTGRES_PASSWORD"], connect_timeout=3) as conn:
        with conn.cursor() as cur:
            cur.execute("SELECT id, message FROM test ORDER BY id")
            return [{"id": row[0], "message": row[1]} for row in cur.fetchall()]
@app.get("/health")
def health():
    try:
        query()
        return {"status":"ok","service":"python","database":"connected"}
    except Exception:
        raise HTTPException(status_code=503,detail="Database unavailable")
@app.get("/api/test")
def test():
    try:
        return {"service":"python","database":"connected","rows":query()}
    except Exception:
        raise HTTPException(status_code=503,detail="Database unavailable")
