import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { experienceImages } from "@/lib/content";

export function Experience() {
  const [hero, ...rest] = experienceImages;

  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            The Experience
          </p>
          <h2 className="font-display max-w-3xl text-[clamp(2.1rem,5.5vw,4rem)] leading-[1] text-[var(--pearl)]">
            An interactive mirror made for the night.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] lg:col-span-7 lg:min-h-[560px]">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--pearl)]">
                {hero.caption}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.slice(0, 2).map((item, i) => (
              <Reveal
                key={item.src}
                delay={100 + i * 80}
                className="relative min-h-[240px] overflow-hidden rounded-[1.5rem]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--pearl)]">
                    {item.caption}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.slice(2).map((item, i) => (
            <Reveal
              key={item.src}
              delay={i * 90}
              className="relative min-h-[280px] overflow-hidden rounded-[1.5rem] md:min-h-[340px]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--pearl)]">
                  {item.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}