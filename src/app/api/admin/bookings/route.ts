import { requireAdmin } from "@/lib/auth";
import { createDepositCheckout, paymentCapability } from "@/lib/payments";
import { sql } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  const bookings = await sql(
    `select id, created_at, updated_at, status, package_id, event_date::text as event_date,
            event_type, venue, location, duration, add_ons, guest_name, guest_email,
            guest_phone, notes, quote_amount_cents, quote_notes, deposit_amount_cents,
            deposit_status, admin_notes, estimated_total_cents, notify_emailed
     from bookings
     order by created_at desc
     limit 200`,
  );
  const blocked = await sql(
    `select id, blocked_date::text as blocked_date, reason
     from blocked_dates
     order by blocked_date asc`,
  );

  return Response.json(
    {
      bookings,
      blocked,
      payments: paymentCapability(),
      sampleData: !process.env.DATABASE_URL?.trim(),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}

export async function PATCH(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const id = String(body.id ?? "");
  if (!id) return Response.json({ error: "Missing booking id" }, { status: 400 });

  const allowedStatuses = new Set([
    "pending",
    "quoted",
    "approved",
    "deposit_requested",
    "deposit_received",
    "declined",
    "cancelled",
  ]);

  const status = body.status != null ? String(body.status) : null;
  if (status && !allowedStatuses.has(status)) {
    return Response.json({ error: "Invalid status" }, { status: 400 });
  }

  const quoteAmount =
    body.quoteAmountCents === null || body.quoteAmountCents === undefined
      ? undefined
      : Number(body.quoteAmountCents);
  const depositAmount =
    body.depositAmountCents === null || body.depositAmountCents === undefined
      ? undefined
      : Number(body.depositAmountCents);
  const quoteNotes =
    body.quoteNotes === undefined ? undefined : String(body.quoteNotes).slice(0, 4000);
  const adminNotes =
    body.adminNotes === undefined ? undefined : String(body.adminNotes).slice(0, 4000);
  const depositStatus =
    body.depositStatus === undefined ? undefined : String(body.depositStatus);

  const rows = await sql(
    `update bookings set
      status = coalesce($2, status),
      quote_amount_cents = coalesce($3, quote_amount_cents),
      quote_notes = coalesce($4, quote_notes),
      deposit_amount_cents = coalesce($5, deposit_amount_cents),
      deposit_status = coalesce($6, deposit_status),
      admin_notes = coalesce($7, admin_notes),
      updated_at = now()
     where id = $1::uuid
     returning id, status, guest_email, guest_name, deposit_amount_cents`,
    [
      id,
      status,
      Number.isFinite(quoteAmount) ? quoteAmount : null,
      quoteNotes ?? null,
      Number.isFinite(depositAmount) ? depositAmount : null,
      depositStatus ?? null,
      adminNotes ?? null,
    ],
  );

  if (!rows[0]) {
    return Response.json({ error: "Booking not found" }, { status: 404 });
  }

  let deposit: Awaited<ReturnType<typeof createDepositCheckout>> | null = null;
  if (status === "deposit_requested" && Number(rows[0].deposit_amount_cents) > 0) {
    deposit = await createDepositCheckout({
      bookingId: String(rows[0].id),
      amountCents: Number(rows[0].deposit_amount_cents),
      customerEmail: String(rows[0].guest_email),
      description: `MUSE SOCIAL deposit — ${rows[0].guest_name}`,
    });
  }

  return Response.json(
    { booking: rows[0], deposit },
    { headers: { "cache-control": "private, no-store" } },
  );
}

export async function PUT(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const action = String(body.action ?? "");
  if (action === "block_date") {
    const blockedDate = String(body.blockedDate ?? "");
    const reason = String(body.reason ?? "").slice(0, 500);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(blockedDate)) {
      return Response.json({ error: "Invalid date" }, { status: 400 });
    }
    await sql(
      `insert into blocked_dates (blocked_date, reason)
       values ($1::date, $2)
       on conflict (blocked_date) do update set reason = excluded.reason`,
      [blockedDate, reason],
    );
    return Response.json({ ok: true });
  }

  if (action === "unblock_date") {
    const id = String(body.id ?? "");
    await sql(`delete from blocked_dates where id = $1::uuid`, [id]);
    return Response.json({ ok: true });
  }

  return Response.json({ error: "Unknown action" }, { status: 400 });
}