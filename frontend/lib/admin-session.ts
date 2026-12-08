import { cookies } from "next/headers";

const API = process.env.CONTENT_API_URL || "http://127.0.0.1:8000";

export async function isAdmin(): Promise<boolean> {
  const session = cookies().get("cms_session")?.value;
  if (!session) return false;
  const res = await fetch(`${API}/api/auth/me`, { headers: { Cookie: `cms_session=${session}` }, cache: "no-store" });
  return res.ok;
}
