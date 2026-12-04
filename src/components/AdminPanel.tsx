"use client";

import { useCallback, useEffect, useState } from "react";
import { addOns, durations, packages } from "@/lib/content";
import { formatCadFromCents } from "@/lib/pricing";

function labelAddOns(value: string[] | string): string {
  const ids = Array.isArray(value)
    ? value
    : String(value || "")
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);
  if (!ids.length) return "None";
  return ids
    .map((id) => addOns.find((item) => item.id === id)?.label || id)
    .join(", ");
}

function labelDuration(value: string): string {
  return durations.find((item) => item.id === value)?.label || value;
}

type Booking = {
  id: string;
  created_at: string;
  status: string;
  package_id: string;
  event_date: string;
  event_type: string;
  venue: string;
  location: string;
  duration: string;
  add_ons: string[] | string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  notes: string;
  quote_amount_cents: number | null;
  quote_notes: string;
  deposit_amount_cents: number | null;
  deposit_status: string;
  admin_notes: string;
  estimated_total_cents: number | null;
  notify_emailed?: boolean;
};

type Blocked = { id: string; blocked_date: string; reason: string };

const statuses = [
  "pending",
  "quoted",
  "approved",
  "deposit_requested",
  "deposit_received",
  "declined",
  "cancelled",
] as const;

export function AdminPanel({ demoAuth }: { demoAuth: boolean }) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [blocked, setBlocked] = useState<Blocked[]>([]);
  const [sampleData, setSampleData] = useState(false);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [message, setMessage] = useState("");
  const [blockDate, setBlockDate] = useState("");
  const [blockReason, setBlockReason] = useState("");
  const [payments, setPayments] = useState<{ stripeConfigured: boolean } | null>(
    null,
  );

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/bookings", { cache: "no-store" });
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    const data = (await res.json()) as {
      bookings: Booking[];
      blocked: Blocked[];
      sampleData?: boolean;
      payments?: { stripeConfigured: boolean };
    };
    setAuthed(true);
    setBookings(data.bookings || []);
    setBlocked(data.blocked || []);
    setSampleData(Boolean(data.sampleData));
    setPayments(data.payments ?? null);
    if (selected) {
      setSelected(data.bookings.find((b) => b.id === selected.id) || null);
    }
  }, [selected]);

  useEffect(() => {
    void load();
  }, [load]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setLoginError("Invalid password");
      return;
    }
    setPassword("");
    await load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
    setBookings([]);
    setSelected(null);
  }

  async function saveBooking(patch: Partial<Booking> & { id: string }) {
    setMessage("");
    const res = await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: patch.id,
        status: patch.status,
        quoteAmountCents: patch.quote_amount_cents,
        quoteNotes: patch.quote_notes,
        depositAmountCents: patch.deposit_amount_cents,
        depositStatus: patch.deposit_status,
        adminNotes: patch.admin_notes,
      }),
    });
    const data = (await res.json()) as {
      error?: string;
      deposit?: { mode: string; message: string };
    };
    if (!res.ok) {
      setMessage(data.error || "Update failed");
      return;
    }
    setMessage(data.deposit?.message || "Booking updated");
    await load();
  }

  async function addBlock() {
    if (!blockDate) return;
    await fetch("/api/admin/bookings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: "block_date",
        blockedDate: blockDate,
        reason: blockReason,
      }),
    });
    setBlockDate("");
    setBlockReason("");
    await load();
  }

  async function removeBlock(id: string) {
    await fetch("/api/admin/bookings", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "unblock_date", id }),
    });
    await load();
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md metal-edge rounded-[1.5rem] p-8">
        <h1 className="font-display text-3xl text-[var(--pearl)]">Admin</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Manage booking enquiries, quotes, deposits, and blocked dates.
        </p>
        {demoAuth ? (
          <p className="mt-4 rounded-xl border border-[var(--line)] px-3 py-2 text-xs text-[var(--blush)]">
            Sample admin password for this preview: <code>muse-admin-demo</code>
          </p>
        ) : null}
        <form onSubmit={login} className="mt-6 space-y-4">
          <div>
            <label className="label-quiet" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {loginError ? (
            <p className="text-sm text-[#f0b7b7]">{loginError}</p>
          ) : null}
          <button type="submit" className="btn-primary w-full">
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-[var(--pearl)]">Bookings</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Approve requests, send quotes, collect deposits, and manage availability.
          </p>
          {sampleData ? (
            <p className="mt-2 text-xs text-[var(--blush)]">
              Running on sample local database data until the published Postgres is
              attached.
            </p>
          ) : null}
          {payments && !payments.stripeConfigured ? (
            <p className="mt-2 text-xs text-[var(--muted)]">
              Stripe deposit checkout is ready to connect when STRIPE_SECRET_KEY is
              bound.
            </p>
          ) : null}
        </div>
        <button type="button" className="btn-secondary" onClick={logout}>
          Sign out
        </button>
      </div>

      {message ? (
        <p className="mb-4 rounded-xl border border-[var(--line)] px-4 py-3 text-sm text-[var(--pearl)]">
          {message}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3">
          {bookings.length === 0 ? (
            <div className="metal-edge rounded-2xl p-6 text-sm text-[var(--muted)]">
              No booking enquiries yet.
            </div>
          ) : (
            bookings.map((booking) => (
              <button
                key={booking.id}
                type="button"
                onClick={() => setSelected(booking)}
                className={`metal-edge w-full rounded-2xl p-5 text-left transition ${
                  selected?.id === booking.id ? "border-[var(--pearl)]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[var(--pearl)]">
                      {booking.guest_name}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {booking.event_date} · {booking.event_type} ·{" "}
                      {packages.find((p) => p.id === booking.package_id)?.name ||
                        booking.package_id}
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--line)] px-2 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-[var(--silver)]">
                    {booking.status}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="space-y-6">
          {selected ? (
            <div className="metal-edge rounded-2xl p-6">
              <h2 className="font-display text-2xl text-[var(--pearl)]">
                {selected.guest_name}
              </h2>
              <div className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                <p>
                  {selected.guest_email} · {selected.guest_phone}
                </p>
                <p>
                  {selected.venue}, {selected.location}
                </p>
                <p>Duration: {labelDuration(selected.duration)}</p>
                <p>Add-ons: {labelAddOns(selected.add_ons)}</p>
                <p>
                  Customer estimate:{" "}
                  {selected.estimated_total_cents != null
                    ? `${formatCadFromCents(selected.estimated_total_cents)} before HST`
                    : " - "}
                </p>
                <p>
                  Email notify:{" "}
                  {selected.notify_emailed ? "Sent" : "Saved in admin only"}
                </p>
                {selected.notes ? <p>Notes: {selected.notes}</p> : null}
              </div>

              <div className="mt-6 grid gap-4">
                <div>
                  <label className="label-quiet">Status</label>
                  <select
                    className="input-field"
                    value={selected.status}
                    onChange={(e) =>
                      setSelected({ ...selected, status: e.target.value })
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label-quiet">Quote amount (CAD cents)</label>
                  <input
                    className="input-field"
                    type="number"
                    value={selected.quote_amount_cents ?? ""}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        quote_amount_cents: e.target.value
                          ? Number(e.target.value)
                          : null,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="label-quiet">Quote notes</label>
                  <textarea
                    className="input-field min-h-24"
                    value={selected.quote_notes || ""}
                    onChange={(e) =>
                      setSelected({ ...selected, quote_notes: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-quiet">Deposit amount (CAD cents)</label>
                  <input
                    className="input-field"
                    type="number"
                    value={selected.deposit_amount_cents ?? ""}
                    onChange={(e) =>
                      setSelected({
                        ...selected,
                        deposit_amount_cents: e.target.value
                          ? Number(e.target.value)
                          : null,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="label-quiet">Deposit status</label>
                  <select
                    className="input-field"
                    value={selected.deposit_status || "none"}
                    onChange={(e) =>
                      setSelected({ ...selected, deposit_status: e.target.value })
                    }
                  >
                    <option value="none">none</option>
                    <option value="requested">requested</option>
                    <option value="received">received</option>
                    <option value="waived">waived</option>
                  </select>
                </div>
                <div>
                  <label className="label-quiet">Admin notes</label>
                  <textarea
                    className="input-field min-h-24"
                    value={selected.admin_notes || ""}
                    onChange={(e) =>
                      setSelected({ ...selected, admin_notes: e.target.value })
                    }
                  />
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() =>
                    saveBooking({
                      id: selected.id,
                      status: selected.status,
                      quote_amount_cents: selected.quote_amount_cents,
                      quote_notes: selected.quote_notes,
                      deposit_amount_cents: selected.deposit_amount_cents,
                      deposit_status: selected.deposit_status,
                      admin_notes: selected.admin_notes,
                    })
                  }
                >
                  Save changes
                </button>
              </div>
            </div>
          ) : (
            <div className="metal-edge rounded-2xl p-6 text-sm text-[var(--muted)]">
              Select a booking to manage quotes and deposits.
            </div>
          )}

          <div className="metal-edge rounded-2xl p-6">
            <h2 className="font-display text-2xl text-[var(--pearl)]">
              Availability
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Block dates that should reject new enquiries.
            </p>
            <div className="mt-4 grid gap-3">
              <input
                type="date"
                className="input-field"
                value={blockDate}
                onChange={(e) => setBlockDate(e.target.value)}
              />
              <input
                className="input-field"
                placeholder="Reason (optional)"
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
              />
              <button type="button" className="btn-secondary" onClick={addBlock}>
                Block date
              </button>
            </div>
            <ul className="mt-5 space-y-2">
              {blocked.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 text-sm text-[var(--pearl)]"
                >
                  <span>
                    {item.blocked_date}
                    {item.reason ? `. ${item.reason}` : ""}
                  </span>
                  <button
                    type="button"
                    className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]"
                    onClick={() => removeBlock(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}