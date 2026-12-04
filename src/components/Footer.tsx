import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[#050505] section-pad !pt-16 !pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="relative mb-5 h-20 w-52">
            <Image
              src="/images/logo-mark.png"
              alt="MUSE SOCIAL"
              fill
              className="object-contain object-left"
              sizes="208px"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            {brand.tagline}
          </p>
          <p className="mt-4 text-sm text-[var(--silver)]">{brand.location}</p>
          <a
            href={`mailto:${brand.email}`}
            className="mt-2 inline-block text-sm text-[var(--pearl)] underline-offset-4 hover:underline"
          >
            {brand.email}
          </a>
          <p className="mt-2 text-sm text-[var(--muted)]">{brand.phone}</p>
        </div>

        <div>
          <p className="mb-4 text-[0.68rem] uppercase tracking-[0.18em] text-[var(--muted)]">
            Explore
          </p>
          <div className="flex flex-col gap-3 text-sm text-[var(--pearl)]">
            <a href="/#packages">Packages</a>
            <a href="/#styling">Styling & keepsakes</a>
            <a href="/#gallery">Gallery</a>
            <a href="/#details">Details</a>
            <a href="/#faq">FAQ</a>
            <Link href="/booking">Book your experience</Link>
          </div>
        </div>

        <div>
          <p className="mb-4 text-[0.68rem] uppercase tracking-[0.18em] text-[var(--muted)]">
            Connect
          </p>
          <div className="flex flex-col gap-3 text-sm text-[var(--pearl)]">
            <a href={brand.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={brand.tiktok} target="_blank" rel="noreferrer">
              TikTok
            </a>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/admin" className="text-[var(--muted)]">
              Admin
            </Link>
          </div>
          <Link href="/booking" className="btn-primary mt-8">
            Book Now
          </Link>
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-7xl text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} MUSE SOCIAL. Toronto, Ontario, Canada.
      </p>
    </footer>
  );
}