import type { Metadata } from "next";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="section-pad mx-auto max-w-3xl pt-28 md:pt-32">
      <h1 className="font-display text-4xl text-[var(--pearl)] md:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-[var(--muted)]">Placeholder — replace with counsel-approved copy.</p>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
        <p>
          MUSE SOCIAL (“we”, “us”) collects information you submit through booking
          enquiries and contact forms, including your name, email, phone number, event
          details, and message content, so we can respond to requests and manage
          bookings.
        </p>
        <p>
          We do not sell personal information. Data is stored securely and used only
          for event coordination, customer communication, and service improvement.
        </p>
        <p>
          Contact:{" "}
          <a className="text-[var(--pearl)] underline" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
        </p>
      </div>
    </div>
  );
}