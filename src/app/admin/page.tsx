import type { Metadata } from "next";
import AdminPanel from "@/components/AdminPanel";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Enquiry inbox | My Dream Guide Immigration",
  description: "Review and manage Germany visa enquiries.",
};

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-wrap portal-main">
        <AdminPanel />
      </main>
    </>
  );
}
