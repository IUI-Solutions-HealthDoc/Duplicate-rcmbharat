import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-session";

/** Called after publishing so visitors see the change straight away. */
export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const { key } = await request.json();
  if (typeof key !== "string" || !/^[a-z-]+$/.test(key)) return NextResponse.json({ error: "Bad key." }, { status: 400 });
  revalidateTag(`content:${key}`);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
