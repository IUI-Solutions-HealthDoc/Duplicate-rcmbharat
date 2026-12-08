"""The shape of each document comes from content/<key>.json, so editors can change words,
images and list items but cannot break the layout by removing a field the page needs."""
import json
import re
from functools import lru_cache
from typing import Any

from app.config import CONTENT_DIR

TITLES = {
    "site": "Menu, footer and call-to-action", "home": "Home page", "about": "About page",
    "leadership": "Leadership page", "services-page": "Services page", "services": "Services",
    "blog-page": "Blog page", "blogs": "Blog articles", "contact": "Contact page",
}
ICONS = {"Star", "Shield", "Handshake", "Bulb", "Clipboard", "Link", "Cycle", "Billing", "CheckCircle", "Layers", "Scale"}
# Lists the pages cannot render when empty.
NON_EMPTY = {("blogs", "items"), ("services", "items"), ("home", "stages")}
IMAGE_KEYS = {"image", "logo", "poster"}
VIDEO_KEYS = {"englishVideo", "hindiVideo"}
LINK_KEYS = {"href", "emailHref", "phoneHref", "linkedin", "instagram"}
MAX_TEXT, MAX_ITEMS = 20000, 200


class Invalid(ValueError):
    pass


@lru_cache
def default(key: str) -> dict:
    return json.loads((CONTENT_DIR / f"{key}.json").read_text(encoding="utf-8"))


def _merge(a: dict | None, b: dict) -> dict:
    if a is None:
        return b
    if a["type"] == "object" and b["type"] == "object":
        fields = dict(a["fields"])
        for name, node in b["fields"].items():
            fields[name] = _merge(fields.get(name), node)
        return {"type": "object", "fields": fields}
    if a["type"] == "list" and b["type"] == "list":
        item = a["item"] if b["item"] is None else _merge(a["item"], b["item"])
        return {"type": "list", "item": item}
    return a


def _infer(value: Any) -> dict:
    if isinstance(value, dict):
        return {"type": "object", "fields": {k: _infer(v) for k, v in value.items()}}
    if isinstance(value, list):
        item = None
        for entry in value:
            item = _merge(item, _infer(entry))
        return {"type": "list", "item": item}
    return {"type": "string"}


@lru_cache
def schema(key: str) -> dict:
    return _infer(default(key))


def _check_string(name: str, value: str, path: str) -> str:
    value = value.replace("\r\n", "\n")
    # Spaces in ordinary text can matter (" into the system."), so only addresses are trimmed.
    if name in IMAGE_KEYS | VIDEO_KEYS | LINK_KEYS | {"slug"}:
        value = value.strip()
    if len(value) > MAX_TEXT:
        raise Invalid(f"{path}: text is too long")
    if name in IMAGE_KEYS | VIDEO_KEYS and value:
        if not (re.match(r"^/(?!/)", value) and ".." not in value or value.startswith("https://")):
            raise Invalid(f"{path}: use an uploaded file, a path starting with / or an https:// address")
    if name in LINK_KEYS and value:
        if not re.match(r"^(/(?!/)|#|https?://|mailto:|tel:)", value):
            raise Invalid(f"{path}: links must start with /, #, https://, mailto: or tel:")
    if name == "icon" and value not in ICONS:
        raise Invalid(f"{path}: choose one of {', '.join(sorted(ICONS))}")
    return value


def _clean(node: dict, value: Any, name: str, path: str, key: str) -> Any:
    if node["type"] == "object":
        if not isinstance(value, dict):
            raise Invalid(f"{path}: expected a group of fields")
        return {k: _clean(n, value.get(k, _blank(n)), k, f"{path}.{k}" if path else k, key) for k, n in node["fields"].items()}
    if node["type"] == "list":
        if not isinstance(value, list) or len(value) > MAX_ITEMS:
            raise Invalid(f"{path}: expected a list of at most {MAX_ITEMS} items")
        if not value and (key, name) in NON_EMPTY:
            raise Invalid(f"{path}: keep at least one item")
        item = node["item"] or {"type": "string"}
        return [_clean(item, v, name, f"{path}.{i + 1}", key) for i, v in enumerate(value)]
    if not isinstance(value, str):
        raise Invalid(f"{path}: expected text")
    return _check_string(name, value, path)


def _blank(node: dict) -> Any:
    if node["type"] == "object":
        return {k: _blank(n) for k, n in node["fields"].items()}
    return [] if node["type"] == "list" else ""


def fill_missing(key: str, data: Any) -> Any:
    """Populate newly added schema fields on existing stored content without overwriting edits."""
    def _fill(node: dict, value: Any) -> Any:
        if node["type"] == "object":
            if not isinstance(value, dict):
                return _blank(node)
            return {k: _fill(n, value.get(k, _blank(n))) for k, n in node["fields"].items()}
        if node["type"] == "list":
            if not isinstance(value, list):
                return []
            item = node["item"] or {"type": "string"}
            return [_fill(item, v) for v in value]
        return value if isinstance(value, str) else ""

    return _fill(schema(key), data)


def validate(key: str, data: Any) -> dict:
    cleaned = _clean(schema(key), data, "", "", key)
    if key in ("blogs", "services"):
        seen = set()
        for i, item in enumerate(cleaned["items"], 1):
            slug = item["slug"]
            if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug):
                raise Invalid(f"items.{i}.slug: use small letters, numbers and hyphens, e.g. my-new-page")
            if slug in seen:
                raise Invalid(f"items.{i}.slug: '{slug}' is used twice")
            if not item["title"]:
                raise Invalid(f"items.{i}.title: a title is required")
            seen.add(slug)
    return cleaned
