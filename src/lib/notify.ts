import { brand } from "@/lib/content";
import { formatCadFromCents } from "@/lib/pricing";

type BookingNotice = {
  id: string;
  packageName: string;
  eventDate: string;
  eventType: string;
  venue: string;
  location: string;
  duration: string;
  addOns: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
  estimatedTotalCents: number;
};

export async function notifyBookingEnquiry(
  booking: BookingNotice,
): Promise<{ emailed: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to =
    process.env.BOOKING_NOTIFY_EMAIL?.trim() ||
    process.env.BUSINESS_EMAIL?.trim() ||
    brand.email;

  if (!apiKey) {
    return {
      emailed: false,
      reason:
        "RESEND_API_KEY is not configured. Enquiry was saved to the admin database.",
    };
  }

  const lines = [
    `New MUSE SOCIAL booking enquiry`,
    ``,
    `Reference: ${booking.id}`,
    `Name: ${booking.guestName}`,
    `Email: ${booking.guestEmail}`,
    `Phone: ${booking.guestPhone}`,
    `Package: ${booking.packageName}`,
    `Date: ${booking.eventDate}`,
    `Event type: ${booking.eventType}`,
    `Venue: ${booking.venue}`,
    `Address: ${booking.location}`,
    `Duration: ${booking.duration}`,
    `Add-ons: ${booking.addOns.length ? booking.addOns.join(", ") : "None"}`,
    `Estimate: ${formatCadFromCents(booking.estimatedTotalCents)} CAD before HST`,
    `Notes: ${booking.notes || "—"}`,
    ``,
    `Review in admin: https://muse-social.vercel.app/admin`,
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.BOOKING_FROM_EMAIL?.trim() || "MUSE SOCIAL <onboarding@resend.dev>",
      to: [to],
      subject: `New booking enquiry — ${booking.guestName} · ${booking.eventDate}`,
      text: lines.join("\n"),
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    return {
      emailed: false,
      reason: `Email provider error: ${detail.slice(0, 200)}`,
    };
  }

  return { emailed: true };
}
