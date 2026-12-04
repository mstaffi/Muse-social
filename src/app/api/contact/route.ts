import { sql } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const message = String(body.message ?? "").trim();

  if (name.length < 2) {
    return Response.json({ error: "Enter your name" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email" }, { status: 400 });
  }
  if (message.length < 5) {
    return Response.json({ error: "Enter a message" }, { status: 400 });
  }

  await sql(
    `insert into contact_messages (name, email, message) values ($1, $2, $3)`,
    [name, email, message.slice(0, 4000)],
  );

  return Response.json({
    ok: true,
    message: "Thanks — your message has been received.",
  });
}