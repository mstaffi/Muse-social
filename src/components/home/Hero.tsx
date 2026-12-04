import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/mirror-redcarpet.jpg"
          alt="Illuminated full-length mirror photo booth at an upscale event"
          fill
          priority
          className="object-cover animate-soft-zoom"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-scrim" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 md:px-8 md:pb-20">
        <div className="max-w-3xl animate-fade-rise">
          <div className="relative mb-8 h-24 w-56 md:h-28 md:w-72">
            <Image
              src="/images/logo.jpg"
              alt="MUSE SOCIAL"
              fill
              priority
              className="object-contain object-left mix-blend-screen"
              sizes="288px"
            />
          </div>
          <h1 className="font-display text-[clamp(2.35rem,7.2vw,5.2rem)] leading-[1.02] tracking-[0.01em] text-[var(--pearl)]">
            <span className="block">YOUR MOMENT.</span>
            <span className="text-chrome whitespace-nowrap">YOUR SPOTLIGHT.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
            Interactive photo booth experiences designed to make every celebration
            unforgettable.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#experience" className="btn-primary">
              Explore Experiences
            </a>
            <Link href="/booking" className="btn-secondary">
              Check Availability
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}