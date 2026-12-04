import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { occasions } from "@/lib/content";

export function Occasions() {
  return (
    <section id="occasions" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Occasions
          </p>
          <h2 className="font-display max-w-4xl text-[clamp(2rem,5.2vw,3.8rem)] leading-[1] text-[var(--pearl)]">
            MADE FOR MOMENTS WORTH CELEBRATING.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 70}
              className={`group relative overflow-hidden rounded-[1.5rem] ${
                i === 0 ? "sm:col-span-2 lg:col-span-2 lg:min-h-[420px]" : "min-h-[320px]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className="font-display text-3xl text-[var(--pearl)]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}