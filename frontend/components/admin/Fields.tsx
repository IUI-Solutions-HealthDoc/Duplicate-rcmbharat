"use client";

import { useEffect, useState } from "react";
import { api, type Schema } from "./api";

const input = "w-full rounded-xl border border-[#dce7ef] bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-teal-mid focus:ring-2 focus:ring-teal-mid/10";
const small = "rounded-lg border border-[#dce7ef] bg-white px-2.5 py-1.5 text-xs font-semibold text-teal-deep transition hover:border-[#9dcce9] hover:bg-[#f4f9fd] disabled:cursor-not-allowed disabled:opacity-40";
const MEDIA = ["image", "logo", "poster", "englishVideo", "hindiVideo"];

const label = (name: string) =>
  ({
    q: "Question",
    a: "Answer",
    desc: "Description",
    seo: "Search engine listing",
    cta: "Call-to-action band",
    createdBy: "Created by name",
    editedBy: "Edited by name",
  })[name] ??
  name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

const blank = (schema: Schema): unknown =>
  schema.type === "string"
    ? ""
    : schema.type === "list"
      ? []
      : Object.fromEntries(Object.entries(schema.fields).map(([k, s]) => [k, blank(s)]));

/** A short name for a collapsed list item. */
const summary = (value: unknown, i: number) => {
  if (typeof value !== "object" || !value) return `Item ${i + 1}`;
  const v = value as Record<string, string>;
  return v.title || v.heading || v.name || v.label || v.q || v.eyebrow || `Item ${i + 1}`;
};

type Props = {
  name: string;
  schema: Schema;
  value: unknown;
  icons: string[];
  publishedSlugs?: string[];
  resetToken?: number;
  hiddenFields?: string[];
  onChange: (value: unknown) => void;
};

export function Field({ name, schema, value, icons, publishedSlugs, resetToken, hiddenFields, onChange }: Props) {
  if (schema.type === "object") {
    const object = value as Record<string, unknown>;
    return (
      <div className="space-y-4">
        {Object.entries(schema.fields)
          .filter(([key]) => !hiddenFields?.includes(key))
          .map(([key, child]) => (
            <div key={key} className={child.type === "object" ? "rounded-xl border border-[#e1eaf1] bg-[#F7FAFD] p-4" : ""}>
              <div className="mb-2 text-[13px] font-semibold text-teal-deep">{label(key)}</div>
              <div className={child.type === "object" ? "border-l-2 border-teal-mid/40 pl-4" : ""}>
                <Field name={key} schema={child} value={object[key]} icons={icons} publishedSlugs={publishedSlugs} resetToken={resetToken} onChange={(next) => onChange({ ...object, [key]: next })} />
              </div>
            </div>
          ))}
      </div>
    );
  }
  if (schema.type === "list") {
    return (
      <List
        name={name}
        item={schema.item ?? { type: "string" }}
        value={value as unknown[]}
        icons={icons}
        publishedSlugs={name === "items" ? publishedSlugs : undefined}
        resetToken={resetToken}
        onChange={onChange}
      />
    );
  }
  const text = typeof value === "string" ? value : "";
  if (name === "icon" || name === "orientation") {
    const options = name === "icon" ? icons : ["portrait", "landscape"];
    return (
      <select aria-label={label(name)} className={input} value={text} onChange={(e) => onChange(e.target.value)}>
        {!options.includes(text) && <option value={text}>{text || "Choose…"}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    );
  }
  if (MEDIA.includes(name)) return <Media name={name} value={text} onChange={onChange} />;
  const long = text.length > 70 || text.includes("\n") || /desc|text|paragraph|about|address|teaser|excerpt|whatIsIt$|benefits|points|closing|^a$/i.test(name);
  return long ? (
    <textarea aria-label={label(name)} className={input} rows={Math.min(10, Math.max(3, Math.ceil(text.length / 80)))} value={text} onChange={(e) => onChange(e.target.value)} />
  ) : (
    <input aria-label={label(name)} className={input} value={text} onChange={(e) => onChange(e.target.value)} />
  );
}

function Media({ name, value, onChange }: { name: string; value: string; onChange: (v: string) => void }) {
  const [message, setMessage] = useState("");
  const video = name.endsWith("Video");

  async function upload(file: File) {
    setMessage("Uploading…");
    const form = new FormData();
    form.append("file", file);
    try {
      onChange((await api<{ url: string }>("/admin/uploads", "POST", form)).url);
      setMessage("Uploaded. Save to keep it.");
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {value && !video && <img src={value} alt="" className="h-14 w-20 rounded border border-line object-contain" />}
      <input aria-label={label(name)} className={`${input} min-w-[200px] flex-1`} value={value} onChange={(e) => onChange(e.target.value)} />
      <label className={`${small} cursor-pointer`}>
        Upload {video ? "video" : "image"}
        <input type="file" className="sr-only" accept={video ? "video/mp4" : "image/png,image/jpeg,image/webp"}
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </label>
      {value && !video && (
        <button type="button" className={small} onClick={() => { onChange(""); setMessage("Image cleared. Save and publish to hide it from the website."); }}>
          Remove image
        </button>
      )}
      {message && <span role="status" className="text-xs text-ink-soft">{message}</span>}
      {!video && <p className="w-full text-xs text-ink-soft">Optional — leave blank to hide this image on the page.</p>}
    </div>
  );
}

function List({ name, item, value, icons, publishedSlugs, resetToken, onChange }: { name: string; item: Schema; value: unknown[]; icons: string[]; publishedSlugs?: string[]; resetToken?: number; onChange: (v: unknown[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const publishedKey = publishedSlugs?.join("\0");
  const [isNewFlags, setIsNewFlags] = useState<boolean[]>(() =>
    publishedSlugs
      ? value.map((entry) => !publishedSlugs.includes(String((entry as Record<string, unknown> | null)?.slug ?? "")))
      : [],
  );

  useEffect(() => {
    if (!publishedSlugs) return;
    setIsNewFlags(
      value.map((entry) => !publishedSlugs.includes(String((entry as Record<string, unknown> | null)?.slug ?? ""))),
    );
    // Reset new-item flags only when published slugs change or draft is discarded/restored.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publishedKey, resetToken]);

  function move(from: number, to: number) {
    const next = [...value];
    [next[from], next[to]] = [next[to], next[from]];
    if (publishedSlugs) {
      setIsNewFlags((flags) => {
        const nextFlags = [...flags];
        [nextFlags[from], nextFlags[to]] = [nextFlags[to], nextFlags[from]];
        return nextFlags;
      });
    }
    onChange(next);
    setOpen(null);
  }

  return (
    <div className="space-y-2">
      {value.map((entry, i) => {
        const hiddenFields = publishedSlugs ? (isNewFlags[i] ? ["editedBy"] : ["createdBy"]) : undefined;
        return (
          <div key={i} className="rounded-xl border border-[#e1eaf1] bg-[#F7FAFD] p-2">
            <div className="flex flex-wrap items-center gap-2">
              {item.type === "string" ? (
                <div className="min-w-[200px] flex-1">
                  <Field name={name} schema={item} value={entry} icons={icons} onChange={(next) => onChange(value.map((v, j) => (j === i ? next : v)))} />
                </div>
              ) : (
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}
                  className="min-w-0 flex-1 truncate text-left text-sm font-medium text-ink">
                  {open === i ? "▾" : "▸"} {summary(entry, i)}
                </button>
              )}
              <button type="button" className={small} disabled={i === 0} onClick={() => move(i, i - 1)} aria-label="Move up">↑</button>
              <button type="button" className={small} disabled={i === value.length - 1} onClick={() => move(i, i + 1)} aria-label="Move down">↓</button>
              <button type="button" className={small} onClick={() => {
                if (confirm("Remove this item?")) {
                  if (publishedSlugs) setIsNewFlags((flags) => flags.filter((_, j) => j !== i));
                  onChange(value.filter((_, j) => j !== i));
                  setOpen(null);
                }
              }}>Remove</button>
            </div>
            {item.type !== "string" && open === i && (
              <div className="mt-3 border-t border-line-soft pt-3">
                <Field name={name} schema={item} value={entry} icons={icons} hiddenFields={hiddenFields} onChange={(next) => onChange(value.map((v, j) => (j === i ? next : v)))} />
              </div>
            )}
          </div>
        );
      })}
      <button type="button" className={small} onClick={() => {
        if (publishedSlugs) setIsNewFlags((flags) => [...flags, true]);
        onChange([...value, blank(item)]);
        setOpen(value.length);
      }}>+ Add</button>
    </div>
  );
}
