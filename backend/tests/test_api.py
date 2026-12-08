import os
import tempfile

os.environ["DATA_DIR"] = tempfile.mkdtemp()

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import sessionmaker

from app import content
from app import main
from app.db import Admin, SessionLocal
from app.main import app
from app.security import hash_password

H = {"X-CMS": "1"}


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        with SessionLocal() as db:
            db.add(Admin(email="a@b.com", password_hash=hash_password("long-password-1")))
            db.commit()
        yield c


@pytest.mark.parametrize("key", content.TITLES)
def test_defaults_survive_validation_unchanged(key):
    assert content.validate(key, content.default(key)) == content.default(key)


def test_login_edit_publish_restore(client):
    assert client.get("/api/admin/documents").status_code == 401
    assert client.post("/api/auth/login", json={"email": "a@b.com", "password": "long-password-1"}).status_code == 403
    assert client.post("/api/auth/login", headers=H, json={"email": "a@b.com", "password": "nope"}).status_code == 401
    assert client.post("/api/auth/login", headers=H, json={"email": "a@b.com", "password": "long-password-1"}).status_code == 200

    url = "/api/admin/documents/home"
    doc = client.get(url).json()
    data = doc["draft"]
    original = data["hero"]["headline"]
    data["hero"]["headline"] = "New headline"
    saved = client.put(url, headers=H, json={"version": doc["version"], "data": data, "editor_name": "Asha Rao"}).json()
    assert saved["changed"]
    assert saved["created_by"] == "Asha Rao"
    assert saved["edited_by"] == "Asha Rao"
    assert client.get("/api/content/home").json()["hero"]["headline"] == original
    data["hero"]["headline"] = "Updated headline"
    updated = client.put(
        url, headers=H,
        json={"version": saved["version"], "data": data, "editor_name": "Dev Patel"},
    ).json()
    assert updated["created_by"] == "Asha Rao"
    assert updated["edited_by"] == "Dev Patel"
    assert updated["edited_at"]
    assert client.put(
        url, headers=H,
        json={"version": doc["version"], "data": data, "editor_name": "Dev Patel"},
    ).status_code == 409
    assert client.post(url + "/publish", headers=H, json={"version": updated["version"]}).status_code == 200
    assert client.get("/api/content/home").json()["hero"]["headline"] == "Updated headline"

    revision = client.get(url + "/history").json()[0]["id"]
    assert client.post(
        f"{url}/history/{revision}/restore", headers=H,
        json={"version": updated["version"]},
    ).status_code == 422
    restored = client.post(
        f"{url}/history/{revision}/restore", headers=H,
        json={"version": updated["version"], "editor_name": "Asha Rao"},
    ).json()
    assert restored["draft"]["hero"]["headline"] == original
    assert restored["created_by"] == "Asha Rao"
    assert restored["edited_by"] == "Asha Rao"
    assert client.post(
        url + "/discard", headers=H, json={"version": restored["version"]}
    ).status_code == 422
    discarded = client.post(
        url + "/discard", headers=H,
        json={"version": restored["version"], "editor_name": "Dev Patel"},
    ).json()
    assert discarded["created_by"] == "Asha Rao"
    assert discarded["edited_by"] == "Dev Patel"


def test_editor_name_is_required(client):
    url = "/api/admin/documents/about"
    doc = client.get(url).json()
    body = {"version": doc["version"], "data": doc["draft"]}

    assert client.put(url, headers=H, json=body).status_code == 422
    assert client.put(url, headers=H, json={**body, "editor_name": "   "}).status_code == 422
    assert client.get(url).json()["version"] == doc["version"]


def test_seed_adds_attribution_columns_to_existing_database(tmp_path, monkeypatch):
    legacy_engine = create_engine(f"sqlite:///{tmp_path / 'legacy.db'}")
    with legacy_engine.begin() as connection:
        connection.execute(text(
            "CREATE TABLE documents (key VARCHAR(60) PRIMARY KEY, draft JSON NOT NULL, "
            "published JSON NOT NULL, version INTEGER NOT NULL, updated_at DATETIME)"
        ))

    monkeypatch.setattr(main, "engine", legacy_engine)
    monkeypatch.setattr(main, "SessionLocal", sessionmaker(legacy_engine, expire_on_commit=False))
    main.seed()

    columns = {column["name"] for column in inspect(legacy_engine).get_columns("documents")}
    assert {"created_by", "edited_by", "edited_at"} <= columns
    legacy_engine.dispose()


def test_blog_articles_include_created_and_edited_by_fields_and_backfill(tmp_path, monkeypatch):
    blog_schema = content.schema("blogs")["fields"]["items"]["item"]["fields"]
    assert "createdBy" in blog_schema
    assert "editedBy" in blog_schema

    db_engine = create_engine(f"sqlite:///{tmp_path / 'existing.db'}")
    db_session = sessionmaker(db_engine, expire_on_commit=False)
    monkeypatch.setattr(main, "engine", db_engine)
    monkeypatch.setattr(main, "SessionLocal", db_session)
    main.seed()

    with db_session() as db:
        blogs_doc = db.get(main.Document, "blogs")
        legacy_items = [
            {k: v for k, v in item.items() if k not in ("createdBy", "editedBy")}
            for item in blogs_doc.draft["items"]
        ]
        blogs_doc.draft = {"items": legacy_items}
        blogs_doc.published = {"items": legacy_items}
        db.commit()

    main.seed()

    with db_session() as db:
        blogs_doc = db.get(main.Document, "blogs")
        assert blogs_doc.draft == blogs_doc.published
        for item in blogs_doc.draft["items"]:
            assert item["createdBy"] == ""
            assert item["editedBy"] == ""
    db_engine.dispose()


def test_blogs_endpoint_returns_published_slugs(client):
    blogs_doc = client.get("/api/admin/documents/blogs").json()
    assert "published_slugs" in blogs_doc
    assert "what-is-revenue-cycle-management" in blogs_doc["published_slugs"]


def test_unsafe_values_are_refused():
    data = content.validate("site", content.default("site"))
    data["headerButton"]["href"] = "javascript:alert(1)"
    with pytest.raises(content.Invalid):
        content.validate("site", data)
    blogs = content.validate("blogs", content.default("blogs"))
    blogs["items"][1]["slug"] = blogs["items"][0]["slug"]
    with pytest.raises(content.Invalid):
        content.validate("blogs", blogs)


def test_upload_checks_contents(client):
    bad = client.post("/api/admin/uploads", headers=H, files={"file": ("x.png", b"<script>", "image/png")})
    assert bad.status_code == 422
    good = client.post("/api/admin/uploads", headers=H, files={"file": ("x.png", b"\x89PNG\r\n\x1a\n0000", "image/png")})
    assert client.get(good.json()["url"]).status_code == 200
