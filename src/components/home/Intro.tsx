import { Reveal } from "@/components/Reveal";

const points = [
  "Interactive mirror experiences",
  "Event styling & red carpet setups",
  "Personalized photo guestbooks",
  "Instant prints & digital sharing",
  "Custom templates & branding",
];

export function Intro() {
  return (
    <section id="intro" className="section-pad surface-grain">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            Introduction
          </p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.4rem)] leading-[0.98] text-[var(--pearl)]">
            MORE THAN
            <br />
            JUST A PHOTO.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-base leading-relaxed text-[var(--muted)] md:text-lg">
            MUSE SOCIAL brings interactive mirror photo booth experiences to
            weddings, parties, and special celebrations across Toronto. We design
            moments guests want to step into — luminous, personal, and made to be
            shared.
          </p>
        </Reveal>
      </div>
      <div className="mx-auto mt-14 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {points.map((point, i) => (
          <Reveal key={point} delay={i * 70}>
            <div className="metal-edge rounded-2xl px-5 py-6">
              <p className="text-sm leading-snug text-[var(--pearl)]">{point}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}