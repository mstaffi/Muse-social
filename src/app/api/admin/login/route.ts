import { setAdminSession, verifyAdminPassword } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  if (!verifyAdminPassword(String(body.password ?? ""))) {
    return Response.json({ error: "Invalid password" }, { status: 401 });
  }

  await setAdminSession();
  return Response.json({ ok: true });
}