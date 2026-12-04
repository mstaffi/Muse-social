import type { Metadata } from "next";
import { BookingWizard } from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Book Your Experience",
  description:
    "Request availability for a MUSE SOCIAL interactive mirror photo booth experience in Toronto.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="surface-grain section-pad pt-28 md:pt-32">
      <BookingWizard initialPackage={params.package} />
    </div>
  );
}