import time
from datetime import timedelta

import bcrypt
import jwt
from fastapi import Depends, HTTPException, Request
from sqlalchemy.orm import Session

from app.config import JWT_SECRET, SESSION_HOURS
from app.db import Admin, SessionLocal, now

COOKIE = "cms_session"
MIN_PASSWORD = 10


def get_db():
    with SessionLocal() as db:
        yield db


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode()[:72], bcrypt.gensalt()).decode()


def check_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode()[:72], hashed.encode())


DUMMY_HASH = hash_password("not-a-real-password")


def make_token(admin: Admin) -> str:
    return jwt.encode({"sub": str(admin.id), "ver": admin.session_version, "exp": now() + timedelta(hours=SESSION_HOURS)},
                      JWT_SECRET, algorithm="HS256")


def current_admin(request: Request, db: Session = Depends(get_db)) -> Admin:
    try:
        data = jwt.decode(request.cookies.get(COOKIE, ""), JWT_SECRET, algorithms=["HS256"], options={"require": ["exp", "sub"]})
        admin = db.get(Admin, int(data["sub"]))
    except (jwt.PyJWTError, ValueError):
        admin = None
    if admin is None or admin.session_version != data.get("ver"):
        raise HTTPException(401, "Please sign in.")
    return admin


def require_header(request: Request) -> None:
    """Stops other websites from sending changes with your cookie: they cannot add this header."""
    if request.method not in ("GET", "HEAD", "OPTIONS") and request.headers.get("x-cms") != "1":
        raise HTTPException(403, "Request not allowed.")


_failures: dict[str, list[float]] = {}


def check_rate(email: str) -> None:
    recent = [t for t in _failures.get(email, []) if time.time() - t < 300]
    _failures[email] = recent
    if len(recent) >= 5:
        raise HTTPException(429, "Too many attempts. Wait 5 minutes and try again.")


def record_failure(email: str) -> None:
    _failures.setdefault(email, []).append(time.time())
