"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function StickyBook() {
  const pathname = usePathname();
  if (pathname?.startsWith("/booking") || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <Link href="/booking" className="btn-primary sticky-book">
      Book Now
    </Link>
  );
}