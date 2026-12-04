import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function BookingCTA() {
  return (
    <section id="book" className="relative overflow-hidden section-pad">
      <div className="absolute inset-0">
        <Image
          src="/images/sequin-friends.jpg"
          alt=""
          fill
          className="object-cover opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.82),rgba(8,8,8,0.92))]" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.4rem)] leading-[1] text-[var(--pearl)]">
            LET’S MAKE YOUR EVENT UNFORGETTABLE.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-[var(--muted)] md:text-lg">
            Tell us a little about your celebration and let’s create an experience
            your guests will love.
          </p>
          <Link href="/booking" className="btn-primary mt-10">
            Book Your Experience
          </Link>
        </Reveal>
      </div>
    </section>
  );
}