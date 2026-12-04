import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { brand, policies } from "@/lib/content";

export function TrustInfo() {
  const sections = [
    { title: "Rental terms", items: policies.rentalTerms },
    { title: "Deposits", items: policies.deposit },
    { title: "Cancellation & rescheduling", items: policies.cancellation },
    { title: "Delivery & setup", items: policies.delivery },
    { title: "Service area & travel", items: policies.travel },
  ];

  return (
    <section id="details" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Details
          </p>
          <h2 className="font-display max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)] leading-[1] text-[var(--pearl)]">
            Clear terms. Clear next steps.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 50}>
              <article className="metal-edge h-full rounded-[1.35rem] p-6">
                <h3 className="font-display text-2xl text-[var(--pearl)]">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--muted)]">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          <Reveal delay={280}>
            <article className="metal-edge h-full rounded-[1.35rem] p-6">
              <h3 className="font-display text-2xl text-[var(--pearl)]">
                Contact
              </h3>
              <div className="mt-4 space-y-3 text-sm text-[var(--muted)]">
                <p>{brand.location}</p>
                <p>
                  <a
                    className="text-[var(--pearl)] underline-offset-4 hover:underline"
                    href={`mailto:${brand.email}`}
                  >
                    {brand.email}
                  </a>
                </p>
                <p>
                  {brand.phone}
                  <span className="mt-1 block text-xs">{brand.phoneNote}</span>
                </p>
                <p>
                  <a
                    className="text-[var(--pearl)] underline-offset-4 hover:underline"
                    href={brand.tiktok}
                    target="_blank"
                    rel="noreferrer"
                  >
                    TikTok @muse.social
                  </a>
                </p>
                <p>
                  <a
                    className="text-[var(--pearl)] underline-offset-4 hover:underline"
                    href={brand.instagram}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                  <span className="mt-1 block text-xs">
                    Placeholder handle — update when ready.
                  </span>
                </p>
                <Link href="/terms" className="inline-block text-[var(--pearl)]">
                  Full terms & policies →
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
