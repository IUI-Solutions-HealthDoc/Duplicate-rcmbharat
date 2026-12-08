import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-session";

export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Please sign in at /admin first.", { status: 401 });
  const path = new URL(request.url).searchParams.get("path") ?? "/";
  draftMode().enable();
  redirect(/^\/(?!\/)[a-z0-9\-/]*$/.test(path) ? path : "/");
}
