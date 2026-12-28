import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mydreamguideimmigration.com"),
  title: "My Dream Guide Immigration | Germany Visa Guidance",
  description:
    "Practical preparation guidance for Germany student, language, Opportunity Card, family and Ausbildung visa routes.",
  icons: {
    icon: "/images/my-dream-guide-icon.png",
    apple: "/images/my-dream-guide-icon.png",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
