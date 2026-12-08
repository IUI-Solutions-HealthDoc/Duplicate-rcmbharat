"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronRight,
  Clock3,
  Eye,
  FileText,
  Globe2,
  Home,
  Info,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  Newspaper,
  RotateCcw,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { api, ApiError, type Doc } from "./api";
import { Field } from "./Fields";

const button = "inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce7ef] bg-white px-4 py-2.5 text-sm font-semibold text-[#0A2540] shadow-sm transition hover:border-[#0080DF]/40 hover:bg-[#f4f9fd] disabled:cursor-not-allowed disabled:opacity-40";
const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#0080DF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0080DF]/20 transition hover:bg-[#0872bd] disabled:cursor-not-allowed disabled:opacity-40";
const loginInput = "w-full rounded-xl border border-[#dce7ef] bg-white px-4 py-3 text-sm text-[#0A2540] outline-none transition placeholder:text-[#94a3b8] focus:border-[#0080DF] focus:ring-2 focus:ring-[#0080DF]/10";
const loginPrimary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#0080DF] px-4 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#0080DF]/20 transition hover:bg-[#0872bd] disabled:cursor-not-allowed disabled:opacity-40";
const pageIcons: Record<string, LucideIcon> = {
  site: Globe2,
  home: Home,
  about: LayoutDashboard,
  leadership: Users,
  "services-page": Briefcase,
  services: Briefcase,
  "blog-page": Newspaper,
  blogs: FileText,
  contact: Mail,
};
const PREVIEW: Record<string, string> = {
  site: "/", home: "/", about: "/about", leadership: "/leadership", "services-page": "/services",
  services: "/services", "blog-page": "/blog", blogs: "/blog", contact: "/contact",
};

type Summary = { key: string; title: string; changed: boolean };
type Revision = { id: number; replaced_at: string; by: string };

export default function AdminApp() {
  const [email, setEmail] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    api<{ email: string }>("/auth/me").then((me) => setEmail(me.email)).catch(() => setEmail(null));
  }, []);

  if (email === undefined) return (
    <main className="flex min-h-screen items-center justify-center bg-bg">
      <div className="rounded-xl border border-line bg-paper px-6 py-4 text-sm font-semibold text-teal-deep shadow-soft">
        Loading RCM Bharat admin…
      </div>
    </main>
  );
  if (email === null) return <Login onSignedIn={setEmail} />;
  return <Panel email={email} onSignedOut={() => setEmail(null)} />;
}

function Login({ onSignedIn }: { onSignedIn: (email: string) => void }) {
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    try {
      const me = await api<{ email: string }>("/auth/login", "POST", { email: form.get("email"), password: form.get("password") });
      onSignedIn(me.email);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F4F8FD] text-[#0A2540]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#0080DF]/10 blur-3xl" />
        <div className="absolute -bottom-48 right-0 h-[34rem] w-[34rem] rounded-full bg-[#DC2626]/[0.04] blur-3xl" />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: "repeating-linear-gradient(to bottom, transparent, transparent 39px, #cbd5e1 40px)",
            maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
          }}
        />
      </div>
      <div className="relative mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-2">
        <section className="hidden flex-col justify-between px-10 py-10 lg:flex xl:px-16">
          <a href="/" className="inline-flex w-fit items-center gap-3">
            <span className="inline-flex rounded-xl border border-[#e1eaf1] bg-white px-2.5 py-1.5 shadow-sm shadow-[#0A2540]/5">
              <img src="/logo.png" alt="RCM Bharat Private Limited" className="h-10 w-auto object-contain" />
            </span>
          </a>

          <div className="max-w-xl py-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe6f6] bg-white/80 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0874bd]">
              <Sparkles size={14} className="text-[#0080DF]" />
              RCM Bharat · Content management
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.12] tracking-tight text-[#0A2540] xl:text-6xl">
              Your content,
              <br />
              <span className="text-[#0080DF]">beautifully</span> in sync.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-[#64788a]">
              Keep every page, story and service up to date from one calm, simple workspace.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {["Edit with confidence", "Preview before publishing", "Your changes stay in control"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2 rounded-full border border-[#e1eaf1] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#526b7d]">
                  <Check size={14} className="text-[#0080DF]" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#dce7ef] pt-5 text-xs text-[#7b8b98]">
            <span>Thoughtful tools for a healthier web.</span>
            <span className="inline-flex items-center gap-1.5 text-[#526b7d]"><ShieldCheck size={14} className="text-[#0080DF]" /> Secure admin access</span>
          </div>
        </section>

        <section className="flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
          <a href="/" className="mb-6 inline-flex lg:hidden">
            <span className="inline-flex rounded-xl border border-[#e1eaf1] bg-white px-2.5 py-1.5 shadow-sm shadow-[#0A2540]/5">
              <img src="/logo.png" alt="RCM Bharat Private Limited" className="h-10 w-auto object-contain" />
            </span>
          </a>
          <form onSubmit={submit} className="relative w-full max-w-[440px] overflow-hidden rounded-3xl border border-[#e1eaf1] bg-white p-7 shadow-xl shadow-[#0A2540]/[0.08] sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-[#0080DF]" />
            <div className="mb-8 flex items-center justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5FC] text-[#0874bd] ring-1 ring-[#cfe6f6]">
                <LockKeyhole size={24} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Secure sign in
              </span>
            </div>
            <div className="mb-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#0080DF]">Welcome back</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540]">Sign in to your studio</h2>
              <p className="mt-2 text-sm leading-6 text-[#718392]">Manage website content and publications in one place.</p>
            </div>

            <div className="space-y-5">
              <label className="block text-sm font-semibold text-[#18334c]">
                ID
                <input name="email" type="text" required autoComplete="username" placeholder="Enter your ID" className={`${loginInput} mt-2.5`} />
              </label>
              <label className="block text-sm font-semibold text-[#18334c]">
                Password
                <input name="password" type="password" required autoComplete="current-password" placeholder="Enter your password" className={`${loginInput} mt-2.5`} />
              </label>
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <button className={`${loginPrimary} w-full`}>
                Sign in to dashboard
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="mt-7 border-t border-[#e8eef3] pt-5">
              <a href="/" className="group flex items-center justify-between rounded-xl px-2 py-2 text-sm font-medium text-[#718392] transition hover:bg-[#F4F8FD] hover:text-[#0874bd]">
                Back to RCM Bharat website
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

function Panel({ email, onSignedOut }: { email: string; onSignedOut: () => void }) {
  const [list, setList] = useState<Summary[]>([]);
  const [selected, setSelected] = useState("home");
  const [dirty, setDirty] = useState(false);

  const refresh = useCallback(() => {
    api<Summary[]>("/admin/documents").then(setList).catch((e) => e instanceof ApiError && e.status === 401 && onSignedOut());
  }, [onSignedOut]);
  useEffect(refresh, [refresh]);

  const leaveOk = () => !dirty || confirm("You have unsaved changes. Discard them?");

  async function signOut() {
    if (!leaveOk()) return;
    await api("/auth/logout", "POST");
    onSignedOut();
  }

  async function changePassword() {
    const current_password = prompt("Current password (it will be visible):");
    if (!current_password) return;
    const new_password = prompt("New password, at least 10 characters:");
    if (!new_password) return;
    try {
      await api("/auth/password", "POST", { current_password, new_password });
      alert("Password changed.");
    } catch (error) {
      alert((error as Error).message);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F8FD] md:grid md:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="border-b border-[#e1eaf1] bg-white p-5 text-[#18334c] md:sticky md:top-0 md:flex md:h-screen md:self-start md:flex-col md:overflow-y-auto md:border-b-0 md:border-r md:px-5 md:py-6">
        <div className="mb-6 flex items-center justify-between border-b border-[#e8eef3] pb-5">
          <a href="/" className="inline-flex items-center" aria-label="RCM Bharat home">
            <span className="inline-flex rounded-lg bg-white px-2 py-1">
              <img src="/logo.png" alt="RCM Bharat" className="h-9 w-auto object-contain" />
            </span>
          </a>
          <span className="rounded-full bg-[#EAF5FC] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0874bd]">CMS</span>
        </div>

        <div className="mb-7 flex items-center gap-3 rounded-xl border border-[#e5eff6] bg-[#F4F8FD] p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCEFFC] font-mono text-xs font-semibold text-[#0874bd]">
            {email.split("@")[0].slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#7b8b98]">Signed in</p>
            <p className="mt-1 truncate text-xs font-medium text-[#273c4d]" title={email}>{email}</p>
          </div>
          <BadgeCheck size={15} className="shrink-0 text-[#0080DF]" />
        </div>

        <div className="mb-3 flex items-center justify-between px-1">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#7b8b98]">Website pages</p>
          <span className="rounded-full bg-[#F0F5F9] px-2 py-0.5 font-mono text-[10px] text-[#62788a]">{String(list.length).padStart(2, "0")}</span>
        </div>
        <nav aria-label="Website content" className="flex flex-wrap gap-2 md:flex-col md:gap-1">
          {list.map((doc) => {
            const Icon = pageIcons[doc.key] ?? FileText;
            return (
            <button key={doc.key} onClick={() => { if (doc.key !== selected && leaveOk()) { setDirty(false); setSelected(doc.key); } }}
              aria-current={doc.key === selected ? "page" : undefined}
              className={`group/nav flex w-[calc(50%-0.25rem)] items-center gap-2 rounded-xl border px-2.5 py-2.5 text-left text-xs transition md:w-full md:gap-3 md:px-3 md:text-sm ${doc.key === selected ? "border-[#cfe6f6] bg-[#EAF5FC] font-semibold text-[#0A416b] shadow-sm" : "border-transparent text-[#667b8b] hover:border-[#e5eff6] hover:bg-[#F7FAFD] hover:text-[#18334c]"}`}>
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition ${doc.key === selected ? "bg-white text-[#0874bd]" : "text-[#8798a5] group-hover/nav:text-[#0874bd]"}`}>
                <Icon size={16} />
              </span>
              <span className="min-w-0 flex-1 truncate">{doc.title}</span>
              {doc.changed && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" title="Unpublished changes" />}
            </button>
            );
          })}
        </nav>
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#e8eef3] pt-5 md:mt-auto md:grid-cols-1">
          <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce7ef] bg-white px-3 py-2.5 text-center text-xs font-semibold text-[#526b7d] transition hover:border-[#9dcce9] hover:bg-[#F4F9FD] hover:text-[#0A416b]">
            <Globe2 size={15} /> View website
          </a>
          <button onClick={changePassword} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce7ef] bg-white px-3 py-2.5 text-xs font-semibold text-[#526b7d] transition hover:border-[#9dcce9] hover:bg-[#F4F9FD] hover:text-[#0A416b]">
            <LockKeyhole size={15} /> Password
          </button>
          <button onClick={signOut} className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFF1F0] px-3 py-2.5 text-xs font-semibold text-[#a4382e] transition hover:bg-[#FDE4E2] md:col-span-1">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </aside>
      <Editor key={selected} docs={list} docKey={selected} dirty={dirty} setDirty={setDirty} onChanged={refresh} onSignedOut={onSignedOut} />
    </div>
  );
}

type EditorProps = { docs: Summary[]; docKey: string; dirty: boolean; setDirty: (v: boolean) => void; onChanged: () => void; onSignedOut: () => void };

function Editor({ docs, docKey, dirty, setDirty, onChanged, onSignedOut }: EditorProps) {
  const [doc, setDoc] = useState<Doc | null>(null);
  const [data, setData] = useState<Record<string, unknown>>({});
  const [history, setHistory] = useState<Revision[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [editorName, setEditorName] = useState("");
  const [resetToken, setResetToken] = useState(0);
  const url = `/admin/documents/${docKey}`;
  const draftsToReview = docs.filter((item) => item.changed).length;

  const apply = useCallback(async (next: Doc) => {
    setDoc(next);
    setData(next.draft);
    setDirty(false);
    setHistory(await api<Revision[]>(`${url}/history`));
    onChanged();
  }, [url, setDirty, onChanged]);

  useEffect(() => {
    api<Doc>(url).then(apply).catch((e) => setMessage(e.message));
  }, [url, apply]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function run(action: () => Promise<string>) {
    setBusy(true);
    setMessage("");
    try {
      setMessage(await action());
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) onSignedOut();
      else setMessage((error as Error).message);
    }
    setBusy(false);
  }

  if (!doc) return (
    <main className="min-h-screen min-w-0 bg-[#F4F8FD] p-6 md:p-10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-[#e5eff6] bg-white p-8 shadow-xl shadow-[#0A2540]/5">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-teal-mid" />
          {message || "Preparing your workspace…"}
        </div>
        <div className="mt-8 space-y-4">
          <div className="h-5 w-1/4 animate-pulse rounded-full bg-slate-100" />
          <div className="h-12 w-2/3 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-32 animate-pulse rounded-2xl bg-slate-50" />
        </div>
      </div>
    </main>
  );

  const save = async () => {
    const name = editorName.trim();
    if (!name) throw new Error("Enter your name to record this change.");
    const saved = await api<Doc>(url, "PUT", { version: doc.version, data, editor_name: name });
    setEditorName("");
    await apply(saved);
    return saved;
  };

  const publish = () =>
    run(async () => {
      const current = dirty ? await save() : doc;
      await apply(await api<Doc>(`${url}/publish`, "POST", { version: current.version }));
      const res = await fetch("/api/revalidate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: docKey }) });
      return res.ok ? "Published. The website is updated." : "Published. The website will update within a minute.";
    });

  return (
    <main className="min-w-0 bg-[#F4F8FD] px-4 pb-12 md:px-8">
      <header className="sticky top-0 z-10 -mx-4 mb-6 border-b border-[#e1eaf1] bg-[#F4F8FD]/95 px-4 pb-5 pt-5 backdrop-blur md:-mx-8 md:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#7b8b98]">
              <span className="inline-flex items-center gap-1.5"><Sparkles size={12} className="text-[#0080DF]" /> Content studio</span>
              <ChevronRight size={13} />
              <span className="truncate text-[#123b60]">{doc.title}</span>
            </div>
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${dirty ? "border-amber-200 bg-amber-50 text-amber-700" : doc.changed ? "border-sky-200 bg-sky-50 text-sky-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${dirty ? "bg-amber-500" : doc.changed ? "bg-sky-500" : "bg-emerald-600"}`} />
              {dirty ? "Unsaved changes" : doc.changed ? "Draft changes" : "All changes published"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="mr-auto min-w-[180px]">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] md:text-[34px]">{doc.title}</h2>
              <p className="mt-1 text-xs text-[#718392]">Edit your website content. Drafts stay private until you publish.</p>
            </div>
            <label className="min-w-[190px] text-[10px] font-semibold text-[#526574]">
              Your name <span className="text-[#b33b30]">*</span>
              <input
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                aria-label="Your name, required for change attribution"
                value={editorName}
                onChange={(event) => setEditorName(event.target.value)}
                placeholder="Name for this change"
                className="mt-1 block w-full rounded-xl border border-[#dce7ef] bg-white px-3 py-2 text-xs font-normal text-[#18334c] outline-none transition placeholder:text-[#9aa1a5] focus:border-[#0080DF] focus:ring-2 focus:ring-[#0080DF]/10"
              />
              <span className="mt-1 block font-normal text-[#899197]">Recorded in this dashboard only.</span>
            </label>
            <button className={button} disabled={busy || !dirty || !editorName.trim()} onClick={() => run(async () => { await save(); return "Draft saved. Visitors don't see it yet."; })}>
              <Save size={15} /> <span>Save draft</span>
            </button>
            <button className={button} disabled={dirty} title={dirty ? "Save first" : ""} onClick={() => window.open(`/api/preview?path=${PREVIEW[docKey]}`, "_blank")}>
              <Eye size={15} /> <span>Preview</span>
            </button>
            <button className={button} disabled={busy || !(doc.changed || dirty) || !editorName.trim()}
              onClick={() => confirm("Throw away unpublished changes?") && run(async () => {
                const discarded = await api<Doc>(`${url}/discard`, "POST", { version: doc.version, editor_name: editorName.trim() });
                setEditorName("");
                setResetToken((n) => n + 1);
                await apply(discarded);
                return "Back to the published version.";
              })}>
              <RotateCcw size={15} /> <span>Discard</span>
            </button>
            <button className={primary} disabled={busy || !(doc.changed || dirty) || (dirty && !editorName.trim())} onClick={publish}>
              <Send size={15} /> <span>Publish</span>
            </button>
          </div>
          {message && <p role="status" className="mt-3 flex items-center gap-2 rounded-xl border border-[#dce7ef] bg-white px-4 py-2.5 text-sm text-slate-600"><Info size={15} className="shrink-0 text-[#0080DF]" />{message}</p>}
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] space-y-5">
        <section aria-label="Publishing overview" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#e1eaf1] bg-white px-5 py-4 shadow-sm shadow-[#0A2540]/[0.03]">
            <div className="flex items-start justify-between">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7b8b98]">Pages in workspace</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5FC] text-[#0080DF]"><Globe2 size={17} /></span>
            </div>
            <p className="mt-2 font-display text-3xl font-semibold text-[#0A2540]">{docs.length}</p>
          </div>
          <div className="rounded-2xl border border-[#e1eaf1] bg-white px-5 py-4 shadow-sm shadow-[#0A2540]/[0.03]">
            <div className="flex items-start justify-between">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7b8b98]">Drafts to review</p>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${draftsToReview > 0 ? "bg-[#FFF1F0] text-[#DC2626]" : "bg-emerald-50 text-emerald-600"}`}><FileText size={17} /></span>
            </div>
            <p className="mt-2 flex items-baseline gap-2 font-display text-3xl font-semibold text-[#0A2540]">
              {draftsToReview}
              {draftsToReview > 0 && <span className="font-sans text-[10px] font-semibold text-[#a4382e]">Needs attention</span>}
            </p>
          </div>
          <div className="rounded-2xl border border-[#e1eaf1] bg-white px-5 py-4 shadow-sm shadow-[#0A2540]/[0.03]">
            <div className="flex items-start justify-between">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7b8b98]">Created by</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0F5F9] text-[#62788a]"><Users size={17} /></span>
            </div>
            <p className="mt-2 truncate text-sm font-semibold text-[#12324b]" title={doc.created_by ?? undefined}>{doc.created_by || "Not recorded yet"}</p>
          </div>
          <div className="rounded-2xl border border-[#e1eaf1] bg-white px-5 py-4 shadow-sm shadow-[#0A2540]/[0.03]">
            <div className="flex items-start justify-between">
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7b8b98]">Edited by</p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF5FC] text-[#0080DF]"><Clock3 size={17} /></span>
            </div>
            <p className="mt-2 truncate text-sm font-semibold text-[#12324b]" title={doc.edited_by ?? undefined}>{doc.edited_by || "Not recorded yet"}</p>
            {doc.edited_at && <time dateTime={doc.edited_at} className="mt-1 block text-[10px] text-[#7b8b98]">{new Date(doc.edited_at).toLocaleString()}</time>}
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e1eaf1] bg-white shadow-sm shadow-[#0A2540]/[0.03]">
          <div className="flex items-center gap-3 border-b border-[#e8eef3] px-5 py-4 md:px-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5FC] text-[#0874bd]">
              <FileText size={18} />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[#18334c]">Page content</h3>
              <p className="mt-0.5 text-xs text-[#78848c]">Words, images and sections shown on your website.</p>
            </div>
          </div>
          <div className="p-5 md:p-7">
            <Field name="" schema={doc.schema} value={data} icons={doc.icons} publishedSlugs={docKey === "blogs" ? doc.published_slugs : undefined} resetToken={resetToken} onChange={(next) => { setData(next as Record<string, unknown>); setDirty(true); }} />
          </div>
        </section>

        {history.length > 0 && (
          <section className="overflow-hidden rounded-2xl border border-[#e1eaf1] bg-white shadow-sm shadow-[#0A2540]/[0.03]">
            <div className="flex items-center gap-3 border-b border-[#e8eef3] px-5 py-4 md:px-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5F9] text-[#657481]">
                <RotateCcw size={18} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-[#18334c]">Version history</h3>
                <p className="mt-0.5 text-xs text-[#78848c]">Restore an earlier published version as a draft.</p>
              </div>
            </div>
            <ul className="divide-y divide-[#ece9e2] px-5 md:px-7">
              {history.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center bg-[#f5f3ee] text-slate-400"><Clock3 size={15} /></span>
                    <span className="text-sm text-slate-600">
                      Replaced {new Date(r.replaced_at.endsWith("Z") || r.replaced_at.includes("+") ? r.replaced_at : `${r.replaced_at}Z`).toLocaleString()} by <span className="font-medium text-slate-800">{r.by}</span>
                    </span>
                  </div>
                  <button className={button} disabled={busy || !editorName.trim()} title={!editorName.trim() ? "Enter your name to record this change." : ""}
                    onClick={() => confirm("Load this version into the draft?") && run(async () => {
                      const restored = await api<Doc>(`${url}/history/${r.id}/restore`, "POST", { version: doc.version, editor_name: editorName.trim() });
                      setEditorName("");
                      setResetToken((n) => n + 1);
                      await apply(restored);
                      return "Restored into the draft. Publish to put it live.";
                    })}>
                    <RotateCcw size={14} /> Restore version
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
