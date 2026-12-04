"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  durations,
  eventTypes,
  packages,
  type PackageId,
} from "@/lib/content";
import {
  availableAddOnsFor,
  calculateEstimate,
  formatCadFromCents,
  packageById,
} from "@/lib/pricing";

function scrollBookingTop() {
  if (typeof window === "undefined") return;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

type Step = 1 | 2 | 3 | 4 | 5;

const steps: { id: Step; label: string }[] = [
  { id: 1, label: "Package" },
  { id: 2, label: "Event" },
  { id: 3, label: "Add-ons" },
  { id: 4, label: "Contact" },
  { id: 5, label: "Review" },
];

export function BookingWizard({ initialPackage }: { initialPackage?: string }) {
  const starting =
    packages.find((p) => p.id === initialPackage)?.id ?? packages[0].id;

  const [step, setStep] = useState<Step>(1);
  const [packageId, setPackageId] = useState<PackageId>(starting);
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] =
    useState<(typeof eventTypes)[number]>("Wedding");
  const [venue, setVenue] = useState("");
  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState(
    `${packageById(starting).includedHours}h`,
  );
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ id: string; message: string } | null>(
    null,
  );

  const selectedPackage = useMemo(() => packageById(packageId), [packageId]);
  const visibleAddOns = useMemo(
    () => availableAddOnsFor(packageId),
    [packageId],
  );
  const estimate = useMemo(
    () =>
      calculateEstimate({
        packageId,
        durationId: duration,
        addOnIds: selectedAddOns,
      }),
    [packageId, duration, selectedAddOns],
  );

  useEffect(() => {
    scrollBookingTop();
  }, [step, done]);

  useEffect(() => {
    const pkg = packageById(packageId);
    setDuration(`${pkg.includedHours}h`);
    setSelectedAddOns((prev) =>
      prev.filter((id) =>
        availableAddOnsFor(packageId).some((item) => item.id === id),
      ),
    );
  }, [packageId]);

  function selectPackage(id: PackageId) {
    setPackageId(id);
  }

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  function validateStep(current: Step): string | null {
    if (current === 1 && !packageId) return "Select a package";
    if (current === 2) {
      if (!eventDate) return "Select an event date";
      if (!venue.trim()) return "Enter the venue";
      if (!location.trim()) return "Enter the event address / location";
      if (!duration) return "Select a rental duration";
    }
    if (current === 4) {
      if (guestName.trim().length < 2) return "Enter your name";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail))
        return "Enter a valid email";
      if (guestPhone.trim().length < 7) return "Enter a phone number";
    }
    return null;
  }

  function next() {
    const issue = validateStep(step);
    if (issue) {
      setError(issue);
      return;
    }
    setError("");
    setStep((s) => Math.min(5, s + 1) as Step);
  }

  function back() {
    setError("");
    setStep((s) => Math.max(1, s - 1) as Step);
  }

  async function submit() {
    const issue = validateStep(4);
    if (issue) {
      setError(issue);
      setStep(4);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          packageId,
          eventDate,
          eventType,
          venue,
          location,
          duration,
          addOns: selectedAddOns,
          guestName,
          guestEmail,
          guestPhone,
          notes,
          estimatedTotalCents: estimate.totalCents,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        id?: string;
        message?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry");
        return;
      }
      setDone({
        id: data.id || "",
        message:
          data.message ||
          "Your enquiry was received. We will confirm availability shortly.",
      });
    } catch {
      setError("Network error — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="metal-edge mx-auto max-w-2xl rounded-[1.5rem] p-8 text-center md:p-12">
        <p className="text-[0.7rem] uppercase tracking-[0.18em] text-[var(--blush)]">
          Enquiry received
        </p>
        <h1 className="font-display mt-4 text-4xl text-[var(--pearl)] md:text-5xl">
          We’ll be in touch.
        </h1>
        <p className="mt-5 text-[var(--muted)]">{done.message}</p>
        {done.id ? (
          <p className="mt-4 text-xs text-[var(--silver)]">
            Reference: {done.id}
          </p>
        ) : null}
        <p className="mt-6 text-sm text-[var(--muted)]">
          No booking is confirmed until availability is verified and a deposit is
          arranged after approval.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-10">
        <p className="text-[0.7rem] uppercase tracking-[0.18em] text-[var(--blush)]">
          Booking enquiry
        </p>
        <h1 className="font-display mt-3 text-[clamp(2.2rem,6vw,4rem)] text-[var(--pearl)]">
          Reserve your spotlight
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          Choose a package, customize add-ons, and submit an enquiry. We verify
          availability before confirming and before any deposit.
        </p>
      </div>

      <ol className="mb-8 flex gap-2 overflow-x-auto pb-1">
        {steps.map((item) => (
          <li
            key={item.id}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.14em] ${
              step === item.id
                ? "border-[var(--pearl)] text-[var(--pearl)]"
                : step > item.id
                  ? "border-[var(--silver)] text-[var(--silver)]"
                  : "border-[var(--line)] text-[var(--muted)]"
            }`}
          >
            {item.id}. {item.label}
          </li>
        ))}
      </ol>

      <div className="metal-edge rounded-[1.5rem] p-6 md:p-8">
        {step === 1 ? (
          <div className="grid gap-4">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => selectPackage(pkg.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  packageId === pkg.id
                    ? "border-[var(--pearl)] bg-[rgba(245,243,242,0.06)]"
                    : "border-[var(--line)] hover:border-[var(--silver)]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.16em] text-[var(--blush)]">
                      {pkg.eyebrow}
                    </p>
                    <p className="font-display mt-2 text-2xl text-[var(--pearl)]">
                      {pkg.name}
                    </p>
                  </div>
                  <p className="font-display text-xl text-chrome">
                    {formatCadFromCents(pkg.priceCents)}
                  </p>
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">{pkg.summary}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.12em] text-[var(--silver)]">
                  {pkg.includedHours} hours included · before HST
                </p>
              </button>
            ))}
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="label-quiet" htmlFor="eventDate">
                Event date
              </label>
              <input
                id="eventDate"
                type="date"
                className="input-field"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </div>
            <div>
              <label className="label-quiet" htmlFor="eventType">
                Event type
              </label>
              <select
                id="eventType"
                className="input-field"
                value={eventType}
                onChange={(e) =>
                  setEventType(e.target.value as (typeof eventTypes)[number])
                }
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-quiet" htmlFor="venue">
                Venue
              </label>
              <input
                id="venue"
                className="input-field"
                placeholder="Venue name"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
              />
            </div>
            <div>
              <label className="label-quiet" htmlFor="location">
                Event address / location
              </label>
              <input
                id="location"
                className="input-field"
                placeholder="Full address or city + venue area"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="label-quiet" htmlFor="duration">
                Rental duration
              </label>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {durations.map((item) => {
                  const extra = Math.max(
                    0,
                    item.hours - selectedPackage.includedHours,
                  );
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDuration(item.id)}
                      className={`rounded-xl border px-3 py-3 text-left text-sm ${
                        duration === item.id
                          ? "border-[var(--pearl)] text-[var(--pearl)]"
                          : "border-[var(--line)] text-[var(--muted)]"
                      }`}
                    >
                      <span className="block">{item.label}</span>
                      <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.12em]">
                        {extra > 0
                          ? `+${formatCadFromCents(extra * 12500)}`
                          : "Included base"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-[var(--muted)]">
                Extra hours beyond your package are $125/hour (preliminary).
              </p>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {visibleAddOns.map((item) => {
                const active = selectedAddOns.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleAddOn(item.id)}
                    className={`rounded-2xl border px-4 py-4 text-left ${
                      active
                        ? "border-[var(--pearl)] text-[var(--pearl)]"
                        : "border-[var(--line)] text-[var(--muted)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm font-medium text-[var(--pearl)]">
                        {item.label}
                      </span>
                      <span className="text-sm text-[var(--silver)]">
                        {item.priceLabel}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
            {visibleAddOns.length === 0 ? (
              <p className="text-sm text-[var(--muted)]">
                Your selected package already includes the core styling and
                keepsake upgrades. You can still extend hours on the previous
                step.
              </p>
            ) : null}
            <EstimateCard estimate={estimate} packageName={selectedPackage.name} />
          </div>
        ) : null}

        {step === 4 ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="label-quiet" htmlFor="guestName">
                Full name
              </label>
              <input
                id="guestName"
                className="input-field"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>
            <div>
              <label className="label-quiet" htmlFor="guestEmail">
                Email
              </label>
              <input
                id="guestEmail"
                type="email"
                className="input-field"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="label-quiet" htmlFor="guestPhone">
                Phone
              </label>
              <input
                id="guestPhone"
                type="tel"
                className="input-field"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="label-quiet" htmlFor="notes">
                Notes
              </label>
              <textarea
                id="notes"
                className="input-field min-h-28"
                placeholder="Guest count, vibe, branding needs…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="space-y-4 text-sm text-[var(--pearl)]">
            <Row label="Package" value={selectedPackage.name} />
            <Row label="Date" value={eventDate || "—"} />
            <Row label="Event" value={eventType} />
            <Row label="Venue" value={venue || "—"} />
            <Row label="Address" value={location || "—"} />
            <Row
              label="Duration"
              value={durations.find((d) => d.id === duration)?.label || duration}
            />
            <Row
              label="Add-ons"
              value={
                estimate.selectedAddOns.length
                  ? estimate.selectedAddOns
                      .map((item) => `${item.label} (${item.priceLabel})`)
                      .join(", ")
                  : "None selected"
              }
            />
            <Row
              label="Estimate"
              value={`${formatCadFromCents(estimate.totalCents)} CAD before HST`}
            />
            <Row
              label="Contact"
              value={`${guestName} · ${guestEmail} · ${guestPhone}`}
            />
            {notes ? <Row label="Notes" value={notes} /> : null}
            <p className="rounded-xl border border-[var(--line)] bg-[rgba(233,216,218,0.06)] px-4 py-3 text-[var(--muted)]">
              {estimate.note} Submitting creates an enquiry only — not a confirmed
              reservation.
            </p>
          </div>
        ) : null}

        {step !== 3 && step !== 5 ? (
          <div className="mt-6">
            <EstimateCard estimate={estimate} packageName={selectedPackage.name} />
          </div>
        ) : null}

        {error ? (
          <p className="mt-5 text-sm text-[#f0b7b7]" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            className="btn-secondary"
            onClick={back}
            disabled={step === 1 || submitting}
          >
            Back
          </button>
          {step < 5 ? (
            <button type="button" className="btn-primary" onClick={next}>
              Continue
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary"
              onClick={submit}
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit enquiry"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function EstimateCard({
  estimate,
  packageName,
}: {
  estimate: ReturnType<typeof calculateEstimate>;
  packageName: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[rgba(34,34,38,0.45)] p-4 text-sm">
      <p className="text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted)]">
        Estimated total
      </p>
      <p className="font-display mt-2 text-2xl text-chrome">
        {formatCadFromCents(estimate.totalCents)}
      </p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        {packageName}
        {estimate.extraHours
          ? ` · +${estimate.extraHours} extra hour${estimate.extraHours > 1 ? "s" : ""}`
          : ""}
        {estimate.selectedAddOns.length
          ? ` · ${estimate.selectedAddOns.length} add-on${estimate.selectedAddOns.length > 1 ? "s" : ""}`
          : ""}
        {" · before HST"}
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 border-b border-[var(--line)] pb-3 md:grid-cols-[140px_1fr]">
      <span className="text-[0.68rem] uppercase tracking-[0.14em] text-[var(--muted)]">
        {label}
      </span>
      <span>{value}</span>
    </div>
  );
}
