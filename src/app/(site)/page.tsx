import { BookingCTA } from "@/components/home/BookingCTA";
import { Customization } from "@/components/home/Customization";
import { Experience } from "@/components/home/Experience";
import { FAQ } from "@/components/home/FAQ";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Occasions } from "@/components/home/Occasions";
import { Packages } from "@/components/home/Packages";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Experience />
      <Packages />
      <Occasions />
      <Customization />
      <Gallery />
      <BookingCTA />
      <FAQ />
    </>
  );
}