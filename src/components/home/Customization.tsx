import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const customs = [
  "Personalized welcome screens",
  "Custom photo templates",
  "Event names & monograms",
  "Digital signatures & stickers",
  "Branded photo keepsakes",
];

export function Customization() {
  return (
    <section id="customize" className="section-pad surface-grain">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Customization
          </p>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[0.98] text-[var(--pearl)]">
            MAKE IT YOURS.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--muted)]">
            From the first welcome screen to the final keepsake, every detail can
            reflect your celebration — names, colors, brand marks, and digital
            flourishes guests will remember.
          </p>
          <ul className="mt-8 space-y-4">
            {customs.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[var(--pearl)]">
                <span className="h-px w-8 bg-[var(--silver)]" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:aspect-[5/6]">
            <Image
              src="/images/mirror-couple.jpg"
              alt="Customized mirror photo template with digital signatures"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-2 right-8 overflow-hidden rounded-[1.25rem] border border-[var(--line)] shadow-2xl md:left-8">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/mirror-props.jpg"
                alt="Digital props and interactive customization tools"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}