import type { Metadata } from "next";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="section-pad mx-auto max-w-3xl pt-28 md:pt-32">
      <h1 className="font-display text-4xl text-[var(--pearl)] md:text-5xl">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-[var(--muted)]">Placeholder — replace with counsel-approved copy.</p>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
        <p>
          Booking enquiries submitted through this website are requests only and do
          not create a confirmed reservation until MUSE SOCIAL verifies availability
          and issues written confirmation, typically after a deposit is received.
        </p>
        <p>
          Package details, add-ons, travel, and pricing are confirmed in your quote.
          Event logistics may vary by venue requirements and local regulations.
        </p>
        <p>
          Questions:{" "}
          <a className="text-[var(--pearl)] underline" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
        </p>
      </div>
    </div>
  );
}