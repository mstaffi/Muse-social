"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { galleryCategories, galleryItems } from "@/lib/content";

export function Gallery() {
  const [active, setActive] =
    useState<(typeof galleryCategories)[number]>("All");
  const items = useMemo(
    () =>
      active === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active],
  );

  return (
    <section id="gallery" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Gallery
          </p>
          <h2 className="font-display text-[clamp(2.1rem,5.5vw,4rem)] leading-[1] text-[var(--pearl)]">
            Moments in the mirror.
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-[var(--muted)]">
            Images are labelled as supplier demonstrations, sample setups, or
            conceptual imagery. They are not presented as completed MUSE SOCIAL
            client events.
          </p>
        </Reveal>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {galleryCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition ${
                active === category
                  ? "border-[var(--pearl)] bg-[var(--pearl)] text-[var(--midnight)]"
                  : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--silver)] hover:text-[var(--pearl)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((item, i) => (
            <Reveal
              key={`${item.src}-${item.category}`}
              delay={i * 60}
              className="mb-5 break-inside-avoid"
            >
              <figure className="group relative overflow-hidden rounded-[1.35rem]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 to-transparent p-4">
                  <span className="text-xs uppercase tracking-[0.14em] text-[var(--pearl)]">
                    {item.category}
                  </span>
                  <span className="text-[0.65rem] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {item.label}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
