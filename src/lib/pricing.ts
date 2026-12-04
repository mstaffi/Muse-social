import { addOns, packages, type PackageId } from "@/lib/content";

export function formatCadFromCents(cents: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function packageById(id: PackageId) {
  return packages.find((pkg) => pkg.id === id)!;
}

export function availableAddOnsFor(packageId: PackageId) {
  return addOns.filter((item) => {
    const available = item.availableFor as readonly PackageId[];
    const included = item.includedIn as readonly PackageId[];
    return available.includes(packageId) && !included.includes(packageId);
  });
}

export function hoursFromDurationId(durationId: string): number {
  if (durationId === "2h") return 2;
  if (durationId === "3h") return 3;
  if (durationId === "4h") return 4;
  if (durationId === "5h") return 5;
  return 0;
}

export function calculateEstimate(options: {
  packageId: PackageId;
  durationId: string;
  addOnIds: string[];
}) {
  const pkg = packageById(options.packageId);
  const selected = availableAddOnsFor(options.packageId).filter((item) =>
    options.addOnIds.includes(item.id),
  );
  const hours = hoursFromDurationId(options.durationId);
  const extraHours = Math.max(0, hours - pkg.includedHours);
  const extraHourRate = 12500;
  const addOnTotal = selected.reduce((sum, item) => sum + item.priceCents, 0);
  const extraHoursTotal = extraHours * extraHourRate;
  const totalCents = pkg.priceCents + addOnTotal + extraHoursTotal;

  return {
    packageCents: pkg.priceCents,
    addOnTotalCents: addOnTotal,
    extraHours,
    extraHoursTotalCents: extraHoursTotal,
    totalCents,
    selectedAddOns: selected,
    note: "Preliminary CAD estimate before HST. Final inclusions, travel, and pricing are confirmed after availability review.",
  };
}
