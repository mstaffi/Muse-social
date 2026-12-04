import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { addOns, stylingFeatures } from "@/lib/content";
import { formatCadFromCents } from "@/lib/pricing";

export function StylingKeepsakes() {
  return (
    <section id="styling" className="section-pad surface-grain">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Event Styling & Keepsakes
          </p>
          <h2 className="font-display max-w-3xl text-[clamp(2.1rem,5.5vw,4rem)] leading-[1] text-[var(--pearl)]">
            More than a mirror.
          </h2>
          <p className="mt-5 max-w-2xl text-[var(--muted)]">
            MUSE SOCIAL designs the moment around the booth — styling, prints, and
            a personalized guestbook guests fill with photos and handwritten notes.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stylingFeatures.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <article className="group overflow-hidden rounded-[1.5rem]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-2xl text-[var(--pearl)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="metal-edge mt-10 rounded-[1.5rem] p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h3 className="font-display text-3xl text-[var(--pearl)]">
                The MUSE guestbook
              </h3>
              <p className="mt-4 text-[var(--muted)]">
                Guests print a photo, write a message, and leave a page you can
                keep forever — advice, favourite memories, or something special
                from the night.
              </p>
              <Link href="/booking" className="btn-primary mt-7">
                Add to your booking
              </Link>
            </div>
            <div>
              <p className="mb-4 text-[0.68rem] uppercase tracking-[0.16em] text-[var(--muted)]">
                Available add-ons
              </p>
              <ul className="space-y-3 text-sm text-[var(--pearl)]">
                {addOns.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-3"
                  >
                    <span>
                      {item.label}
                      <span className="mt-1 block text-xs text-[var(--muted)]">
                        {item.description}
                      </span>
                    </span>
                    <span className="shrink-0 text-[var(--silver)]">
                      {item.priceLabel.startsWith("From")
                        ? item.priceLabel
                        : formatCadFromCents(item.priceCents)}
                    </span>
                  </li>
                ))}
                <li className="flex items-start justify-between gap-4 pt-1">
                  <span>Additional rental hour</span>
                  <span className="text-[var(--silver)]">$125</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-[var(--muted)]">
                Add-on availability depends on the selected package. Some features
                are already included in Signature or Premiere.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
