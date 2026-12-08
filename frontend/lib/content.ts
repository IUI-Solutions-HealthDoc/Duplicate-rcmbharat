import { cookies, draftMode } from "next/headers";
import about from "@/content/about.json";
import blogPage from "@/content/blog-page.json";
import blogs from "@/content/blogs.json";
import contact from "@/content/contact.json";
import home from "@/content/home.json";
import leadership from "@/content/leadership.json";
import services from "@/content/services.json";
import servicesPage from "@/content/services-page.json";
import site from "@/content/site.json";
import type { Blog } from "@/lib/blog";
import type { Leader } from "@/lib/leadership";
import type { Service } from "@/lib/services";

// The files in /content are the starting text, and the fallback if no API is configured.
const defaults = {
  site,
  home,
  about,
  contact,
  leadership: leadership as Omit<typeof leadership, "leaders"> & { leaders: Leader[] },
  "services-page": servicesPage,
  services: services as { items: Service[] },
  "blog-page": blogPage,
  blogs: blogs as unknown as { items: Blog[] },
};

export type Content = typeof defaults;

const API = process.env.CONTENT_API_URL ?? (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : "");

/** The signed-in admin's cookie, only while they are previewing drafts. */
function previewCookie(): string | null {
  try {
    if (!draftMode().isEnabled) return null;
    const session = cookies().get("cms_session")?.value;
    return session ? `cms_session=${session}` : null;
  } catch {
    return null; // build time: there is no request
  }
}

export async function getContent<K extends keyof Content>(key: K): Promise<Content[K]> {
  if (!API) return defaults[key];
  const cookie = previewCookie();
  if (cookie) {
    const res = await fetch(`${API}/api/admin/documents/${key}`, { headers: { Cookie: cookie }, cache: "no-store" });
    if (res.ok) return (await res.json()).draft;
  }
  try {
    const res = await fetch(`${API}/api/content/${key}`, { next: { revalidate: 60, tags: [`content:${key}`] } });
    if (!res.ok) throw new Error(`Content API answered ${res.status} for ${key}`);
    return await res.json();
  } catch (error) {
    // On a live site, throwing keeps the last good copy of the page. While developing or
    // building there is none, so show the bundled text instead.
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw error;
    console.warn(`Content API unavailable, using bundled text for ${key}.`);
    return defaults[key];
  }
}
