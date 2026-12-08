"""Settings. Everything has a local default; set real values in backend/.env when you deploy."""
import os
import secrets
from pathlib import Path

from dotenv import load_dotenv

BACKEND = Path(__file__).resolve().parent.parent
load_dotenv(BACKEND / ".env")

DATA_DIR = Path(os.getenv("DATA_DIR", BACKEND / "data"))
UPLOAD_DIR = DATA_DIR / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

CONTENT_DIR = Path(os.getenv("CONTENT_DIR", BACKEND.parent / "frontend" / "content"))
DATABASE_URL = os.getenv("DATABASE_URL", f"sqlite:///{(DATA_DIR / 'cms.db').as_posix()}")
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"
SESSION_HOURS = 8


def _secret() -> str:
    if value := os.getenv("JWT_SECRET"):
        if len(value) < 32:
            raise RuntimeError("JWT_SECRET must be at least 32 characters")
        return value
    path = DATA_DIR / "secret.key"
    if not path.exists():
        path.write_text(secrets.token_hex(32))
    return path.read_text().strip()


JWT_SECRET = _secret()
