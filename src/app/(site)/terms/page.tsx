import type { Metadata } from "next";
import { brand, policies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Policies",
};

export default function TermsPage() {
  const blocks = [
    { title: "Rental terms & conditions", items: policies.rentalTerms },
    { title: "Deposit requirements", items: policies.deposit },
    { title: "Cancellation & rescheduling", items: policies.cancellation },
    { title: "Delivery & setup", items: policies.delivery },
    { title: "Service area & travel fees", items: policies.travel },
  ];

  return (
    <div className="section-pad mx-auto max-w-3xl pt-28 md:pt-32">
      <h1 className="font-display text-4xl text-[var(--pearl)] md:text-5xl">
        Terms & Policies
      </h1>
      <p className="mt-4 text-sm text-[var(--muted)]">
        Launch baseline policies for MUSE SOCIAL. Final event terms are confirmed
        in your written quote before any deposit is collected.
      </p>

      <div className="mt-10 space-y-10">
        {blocks.map((block) => (
          <section key={block.title}>
            <h2 className="font-display text-2xl text-[var(--pearl)]">
              {block.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className="font-display text-2xl text-[var(--pearl)]">Contact</h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
            Questions:{" "}
            <a className="text-[var(--pearl)] underline" href={`mailto:${brand.email}`}>
              {brand.email}
            </a>
            <br />
            {brand.location}
            <br />
            {brand.phone}
          </p>
        </section>
      </div>
    </div>
  );
}
