import type { Metadata } from "next";
import AccountPanel from "@/components/AccountPanel";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Team access | My Dream Guide Immigration",
  description: "Sign in to manage consultation enquiries.",
};

export default function AccountPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-wrap portal-main account-main">
        <AccountPanel />
      </main>
    </>
  );
}
