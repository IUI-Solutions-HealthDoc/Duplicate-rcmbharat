# Website admin portal: setup and use

Next.js website + FastAPI backend (`backend/`). Admin portal: `/admin`.

## Install it (Windows PowerShell)

You need Node.js (LTS) and Python 3.10 or newer (tick "Add Python to PATH" when installing).

**1. Back up, then copy the files.** Make a copy of your original project folder
(the one that still has your images in `public`). Extract this zip, then copy
everything inside its `bharatrcm` folder into that copy and choose "Replace the files".
Do not replace the whole folder, or you will lose your images.

**2. Start the backend** (first terminal, in the project root):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python create_admin.py you@example.com
.\.venv\Scripts\python -m uvicorn app.main:app --port 8000
```

**3. Start the website** (second terminal, in the project root):

```powershell
cd frontend
npm install
npm run dev
```

**4.** Open http://localhost:3000/admin and sign in.

Next time, only the last command of step 2 and `npm run dev` are needed.

## Using the admin

1. Pick a page on the left and change the fields. Click a list item to open it.
2. **Save draft** keeps your changes private. **Preview** shows them to you only.
3. **Publish** makes them live.
4. **Discard** returns to the live version. **Restore** loads an earlier one into the draft.

- Enter your name before saving, discarding, or restoring. The dashboard records
  **Created by** on the first named change and **Edited by** on the latest one;
  this attribution is private to the admin dashboard. Existing sections show
  “Not recorded yet” until their first named change.
- To add or remove a leadership photo, open **Leadership page** and expand the leader's entry. Upload an image, then save and publish; use **Remove image** to hide it.
- New blog or service: open Blog articles or Services, click **+ Add**, and fill in a
  unique `slug` (like `my-new-article`) and a title. The first blog in the list is the featured one.
- Uploads: PNG, JPG or WebP up to 5 MB; MP4 up to 100 MB.
- The service links in the footer are edited under "Menu, footer and call-to-action".
- Forgot your password: run `create_admin.py` again with the same email.

## Putting it online

- Host `backend/` on a server that runs Python **and keeps its disk** between restarts
  (a VPS, or a host with a persistent volume). Your content and uploads live in `backend/data`; back it up.
  Copy the `content` folder along with `backend` (or set `CONTENT_DIR` to where it is).
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
- Backend settings: `JWT_SECRET` (long random text) and `COOKIE_SECURE=true`. Use HTTPS.
- Website setting: `CONTENT_API_URL=https://your-backend-address`, then rebuild the website.
- Without `CONTENT_API_URL`, the live website shows the starting text from `content/`.

## For developers

- `content/*.json`: starting text, and the list of fields the admin shows.
  To add a field, add it there, use it in the component, and restart the backend.
- The database is filled from these files only the first time. Later edits are made in the admin.
- `lib/content.ts`: how pages read content.
- Tests: `pip install -r requirements-dev.txt`, then `python -m pytest` in `backend`.
