import uuid
from contextlib import asynccontextmanager

from fastapi import APIRouter, Depends, FastAPI, HTTPException, Response, UploadFile
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from sqlalchemy import inspect, select, text
from sqlalchemy.orm import Session

from app import content, security
from app.config import COOKIE_SECURE, SESSION_HOURS, UPLOAD_DIR
from app.db import Admin, Base, Document, Revision, SessionLocal, engine, now
from app.security import COOKIE, current_admin, get_db


def seed() -> None:
    """Create tables and load today's website text. Never overwrites your edits."""
    Base.metadata.create_all(engine)
    columns = {column["name"] for column in inspect(engine).get_columns("documents")}
    with engine.begin() as connection:
        for name in ("created_by", "edited_by", "edited_at"):
            if name not in columns:
                column_type = Document.__table__.c[name].type.compile(dialect=engine.dialect)
                connection.execute(text(f"ALTER TABLE documents ADD COLUMN {name} {column_type}"))
    with SessionLocal() as db:
        for key in content.TITLES:
            existing = db.get(Document, key)
            if existing is None:
                data = content.validate(key, content.default(key))
                db.add(Document(key=key, draft=data, published=data))
            else:
                filled_draft = content.fill_missing(key, existing.draft)
                filled_published = content.fill_missing(key, existing.published)
                if filled_draft != existing.draft:
                    existing.draft = filled_draft
                if filled_published != existing.published:
                    existing.published = filled_published
        db.commit()


@asynccontextmanager
async def lifespan(_: FastAPI):
    seed()
    yield


app = FastAPI(title="RCM Bharat CMS", lifespan=lifespan)
api = APIRouter(prefix="/api", dependencies=[Depends(security.require_header)])
admin_api = APIRouter(prefix="/admin", dependencies=[Depends(current_admin)])


class Login(BaseModel):
    email: str
    password: str


class PasswordChange(BaseModel):
    current_password: str
    new_password: str


class Draft(BaseModel):
    version: int
    data: dict
    editor_name: str = Field(min_length=1, max_length=120)


class Version(BaseModel):
    version: int


class DraftAction(BaseModel):
    version: int
    editor_name: str = Field(min_length=1, max_length=120)


def _set_cookie(response: Response, admin: Admin) -> None:
    response.set_cookie(COOKIE, security.make_token(admin), max_age=SESSION_HOURS * 3600, httponly=True,
                        secure=COOKIE_SECURE, samesite="strict", path="/")


@api.post("/auth/login")
def login(body: Login, response: Response, db: Session = Depends(get_db)):
    email = body.email.strip().lower()
    security.check_rate(email)
    admin = db.scalar(select(Admin).where(Admin.email == email))
    ok = security.check_password(body.password, admin.password_hash if admin else security.DUMMY_HASH)
    if not admin or not ok:
        security.record_failure(email)
        raise HTTPException(401, "Wrong email or password.")
    _set_cookie(response, admin)
    return {"email": admin.email}


@api.post("/auth/logout")
def logout(response: Response):
    response.delete_cookie(COOKIE, path="/")
    return {"ok": True}


@api.get("/auth/me")
def me(admin: Admin = Depends(current_admin)):
    return {"email": admin.email}


@api.post("/auth/password")
def change_password(body: PasswordChange, response: Response, admin: Admin = Depends(current_admin), db: Session = Depends(get_db)):
    if not security.check_password(body.current_password, admin.password_hash):
        raise HTTPException(400, "Your current password is wrong.")
    if len(body.new_password) < security.MIN_PASSWORD:
        raise HTTPException(400, f"Use at least {security.MIN_PASSWORD} characters.")
    admin = db.get(Admin, admin.id)
    admin.password_hash = security.hash_password(body.new_password)
    admin.session_version += 1
    db.commit()
    _set_cookie(response, admin)
    return {"ok": True}


@api.get("/content/{key}")
def published(key: str, db: Session = Depends(get_db)):
    """Public: what visitors see."""
    document = db.get(Document, key)
    if document is None:
        raise HTTPException(404, "Not found.")
    return document.published


def _load(db: Session, key: str) -> Document:
    document = db.get(Document, key, with_for_update=True) if key in content.TITLES else None
    if document is None:
        raise HTTPException(404, "Not found.")
    return document


def _check_version(document: Document, version: int) -> None:
    if document.version != version:
        raise HTTPException(409, "This was changed somewhere else. Reload the page and try again.")


def _validated(key: str, data: dict) -> dict:
    try:
        return content.validate(key, data)
    except content.Invalid as error:
        raise HTTPException(422, str(error)) from None


def _out(document: Document) -> dict:
    out = {
        "key": document.key, "title": content.TITLES[document.key], "version": document.version,
        "draft": document.draft, "changed": document.draft != document.published,
        "schema": content.schema(document.key), "icons": sorted(content.ICONS),
        "created_by": document.created_by, "edited_by": document.edited_by,
        "edited_at": document.edited_at,
    }
    if document.key == "blogs":
        out["published_slugs"] = [
            item["slug"] for item in document.published.get("items", [])
            if isinstance(item, dict) and isinstance(item.get("slug"), str)
        ]
    return out


def _write(db: Session, document: Document, data: dict, editor_name: str) -> dict:
    editor_name = editor_name.strip()
    if not editor_name:
        raise HTTPException(422, "Enter your name to record this change.")
    document.draft = data
    document.version += 1
    document.updated_at = now()
    document.created_by = document.created_by or editor_name
    document.edited_by = editor_name
    document.edited_at = now()
    db.commit()
    return _out(document)


@admin_api.get("/documents")
def documents(db: Session = Depends(get_db)):
    rows = {d.key: d for d in db.scalars(select(Document))}
    return [{"key": k, "title": t, "changed": rows[k].draft != rows[k].published} for k, t in content.TITLES.items()]


@admin_api.get("/documents/{key}")
def document(key: str, db: Session = Depends(get_db)):
    return _out(_load(db, key))


@admin_api.put("/documents/{key}")
def save(key: str, body: Draft, db: Session = Depends(get_db)):
    doc = _load(db, key)
    _check_version(doc, body.version)
    return _write(db, doc, _validated(key, body.data), body.editor_name)


@admin_api.post("/documents/{key}/publish")
def publish(key: str, body: Version, admin: Admin = Depends(current_admin), db: Session = Depends(get_db)):
    doc = _load(db, key)
    _check_version(doc, body.version)
    if doc.draft == doc.published:
        raise HTTPException(409, "There are no changes to publish.")
    # Keep what is being replaced, so it can be restored.
    db.add(Revision(key=key, data=doc.published, published_by=admin.email))
    doc.published = doc.draft
    db.commit()
    return _out(doc)


@admin_api.post("/documents/{key}/discard")
def discard(key: str, body: DraftAction, db: Session = Depends(get_db)):
    doc = _load(db, key)
    _check_version(doc, body.version)
    return _write(db, doc, doc.published, body.editor_name)


@admin_api.get("/documents/{key}/history")
def history(key: str, db: Session = Depends(get_db)):
    rows = db.scalars(select(Revision).where(Revision.key == key).order_by(Revision.id.desc()).limit(20))
    return [{"id": r.id, "replaced_at": r.created_at.isoformat(), "by": r.published_by} for r in rows]


@admin_api.post("/documents/{key}/history/{revision_id}/restore")
def restore(key: str, revision_id: int, body: DraftAction, db: Session = Depends(get_db)):
    doc = _load(db, key)
    _check_version(doc, body.version)
    revision = db.get(Revision, revision_id)
    if revision is None or revision.key != key:
        raise HTTPException(404, "Version not found.")
    return _write(db, doc, _validated(key, revision.data), body.editor_name)


FILE_TYPES = {
    "png": (lambda b: b.startswith(b"\x89PNG"), 5),
    "jpg": (lambda b: b.startswith(b"\xff\xd8\xff"), 5),
    "jpeg": (lambda b: b.startswith(b"\xff\xd8\xff"), 5),
    "webp": (lambda b: b[:4] == b"RIFF" and b[8:12] == b"WEBP", 5),
    "mp4": (lambda b: b[4:8] == b"ftyp", 100),
}


@admin_api.post("/uploads")
def upload(file: UploadFile):
    ext = (file.filename or "").rsplit(".", 1)[-1].lower()
    if ext not in FILE_TYPES:
        raise HTTPException(422, "Upload a PNG, JPG, WebP or MP4 file.")
    matches, limit_mb = FILE_TYPES[ext]
    first = file.file.read(1024 * 1024)
    if not matches(first):
        raise HTTPException(422, "The file's contents don't match its type.")
    name = f"{uuid.uuid4().hex}.{ext}"
    size, chunk = 0, first
    with (UPLOAD_DIR / name).open("wb") as out:
        while chunk:
            size += len(chunk)
            if size > limit_mb * 1024 * 1024:
                break
            out.write(chunk)
            chunk = file.file.read(1024 * 1024)
    if size > limit_mb * 1024 * 1024:
        (UPLOAD_DIR / name).unlink()
        raise HTTPException(413, f"The file must be {limit_mb} MB or smaller.")
    return {"url": f"/uploads/{name}"}


@admin_api.get("/uploads")
def uploads():
    files = sorted(UPLOAD_DIR.iterdir(), key=lambda p: p.stat().st_mtime, reverse=True)
    return [{"url": f"/uploads/{p.name}"} for p in files]


api.include_router(admin_api)
app.include_router(api)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")
