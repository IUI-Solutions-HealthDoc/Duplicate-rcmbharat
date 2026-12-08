"""Create an admin, or reset an admin's password:  python create_admin.py you@example.com"""
import getpass
import sys

from sqlalchemy import select

from app.db import Admin, SessionLocal
from app.main import seed
from app.security import MIN_PASSWORD, hash_password

if len(sys.argv) != 2 or "@" not in sys.argv[1]:
    sys.exit("Usage: python create_admin.py you@example.com")
email = sys.argv[1].strip().lower()
password = getpass.getpass("Password (typing stays hidden): ")
if len(password) < MIN_PASSWORD:
    sys.exit(f"Use at least {MIN_PASSWORD} characters.")
seed()
with SessionLocal() as db:
    admin = db.scalar(select(Admin).where(Admin.email == email))
    if admin is None:
        db.add(Admin(email=email, password_hash=hash_password(password)))
    else:
        admin.password_hash = hash_password(password)
        admin.session_version += 1
    db.commit()
print(f"Admin {email} is ready.")
