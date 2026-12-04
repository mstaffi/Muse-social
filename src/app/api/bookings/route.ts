import { addOns, durations, eventTypes, packages } from "@/lib/content";
import { sql } from "@/lib/db";
import { notifyBookingEnquiry } from "@/lib/notify";
import {
  availableAddOnsFor,
  calculateEstimate,
  packageById,
} from "@/lib/pricing";

export const runtime = "nodejs";

const packageIds = new Set(packages.map((p) => p.id));
const durationIds = new Set(durations.map((d) => d.id));
const eventTypeSet = new Set(eventTypes);

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return bad("Invalid JSON body");
  }

  const packageId = String(body.packageId ?? "");
  const eventDate = String(body.eventDate ?? "");
  const eventType = String(body.eventType ?? "");
  const venue = String(body.venue ?? "").trim();
  const location = String(body.location ?? "").trim();
  const duration = String(body.duration ?? "");
  const guestName = String(body.guestName ?? "").trim();
  const guestEmail = String(body.guestEmail ?? "").trim().toLowerCase();
  const guestPhone = String(body.guestPhone ?? "").trim();
  const notes = String(body.notes ?? "").trim().slice(0, 2000);

  if (!packageIds.has(packageId as never)) return bad("Select a valid package");

  const allowedAddOnIds = new Set(
    availableAddOnsFor(packageId as never).map((item) => item.id),
  );
  const selectedAddOns = Array.isArray(body.addOns)
    ? body.addOns.map(String).filter((id) => allowedAddOnIds.has(id as never))
    : [];

  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) return bad("Enter a valid event date");
  if (!eventTypeSet.has(eventType as never)) return bad("Select a valid event type");
  if (venue.length < 2) return bad("Enter a venue");
  if (location.length < 2) return bad("Enter an event address / location");
  if (!durationIds.has(duration as never)) return bad("Select a rental duration");
  if (guestName.length < 2) return bad("Enter your name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail)) return bad("Enter a valid email");
  if (guestPhone.length < 7) return bad("Enter a phone number");

  const blocked = await sql<{ blocked_date: string }>(
    "select blocked_date::text from blocked_dates where blocked_date = $1::date",
    [eventDate],
  );
  if (blocked.length > 0) {
    return bad(
      "That date is currently unavailable. Please choose another date or contact us.",
      409,
    );
  }

  const estimate = calculateEstimate({
    packageId: packageId as never,
    durationId: duration,
    addOnIds: selectedAddOns,
  });
  const pkg = packageById(packageId as never);

  const rows = await sql<{ id: string }>(
    `insert into bookings (
      package_id, event_date, event_type, venue, location, duration,
      add_ons, guest_name, guest_email, guest_phone, notes, status,
      estimated_total_cents, notify_emailed
    ) values (
      $1, $2::date, $3, $4, $5, $6,
      $7::jsonb, $8, $9, $10, $11, 'pending',
      $12, false
    ) returning id`,
    [
      packageId,
      eventDate,
      eventType,
      venue,
      location,
      duration,
      JSON.stringify(selectedAddOns),
      guestName,
      guestEmail,
      guestPhone,
      notes,
      estimate.totalCents,
    ],
  );

  const id = rows[0]?.id || "";
  const notify = await notifyBookingEnquiry({
    id,
    packageName: pkg.name,
    eventDate,
    eventType,
    venue,
    location,
    duration,
    addOns: selectedAddOns.map(
      (addOnId) => addOns.find((item) => item.id === addOnId)?.label || addOnId,
    ),
    guestName,
    guestEmail,
    guestPhone,
    notes,
    estimatedTotalCents: estimate.totalCents,
  });

  if (notify.emailed && id) {
    await sql(`update bookings set notify_emailed = true where id = $1::uuid`, [
      id,
    ]);
  }

  return Response.json({
    id,
    status: "pending",
    estimatedTotalCents: estimate.totalCents,
    emailed: notify.emailed,
    message:
      "Your enquiry has been received. Bookings are not confirmed until we verify availability and send your quote.",
  });
}
