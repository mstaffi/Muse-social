import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { packages } from "@/lib/content";
import { formatCadFromCents } from "@/lib/pricing";

export function Packages() {
  return (
    <section id="packages" className="section-pad surface-grain">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Our Packages
          </p>
          <h2 className="font-display max-w-2xl text-[clamp(2.1rem,5.5vw,4rem)] leading-[1] text-[var(--pearl)]">
            Choose your spotlight.
          </h2>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            Preliminary CAD launch pricing before HST. Final inclusions and
            availability are confirmed after we review your enquiry.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 90}>
              <article className="metal-edge flex h-full flex-col rounded-[1.5rem] p-7 md:p-8">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-[var(--blush)]">
                  {pkg.eyebrow}
                </p>
                <h3 className="font-display mt-3 text-3xl text-[var(--pearl)] md:text-4xl">
                  {pkg.name}
                </h3>
                <p className="mt-4 font-display text-3xl text-chrome md:text-4xl">
                  {formatCadFromCents(pkg.priceCents)}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                  {pkg.includedHours}-hour experience · before HST
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  {pkg.summary}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[var(--pearl)]">
                  {pkg.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--silver)]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Link
                    href={`/booking?package=${pkg.id}`}
                    className="btn-primary w-full"
                  >
                    Book Now
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
