import type { Metadata } from "next";
import { AdminPanel } from "@/components/AdminPanel";
import { isDemoAdminAuth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="surface-grain section-pad pt-28 md:pt-32">
      <AdminPanel demoAuth={isDemoAdminAuth()} />
    </div>
  );
}