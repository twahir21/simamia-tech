import type { Metadata } from "next";
import { Righteous, SN_Pro } from "next/font/google";
import { COMPANY_NAME, SITE_URL } from "@/const/company";
import "./globals.css";

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
});

const snPro = SN_Pro({
  variable: "--font-sn-pro",
  subsets: ["latin"],
});

/** Shared by all pages. Titles, canonical links and previews are set per page. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: COMPANY_NAME,
  applicationName: COMPANY_NAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // No fixed height on <html>: Lenis watches its box to learn that the page grew.
  // With h-full the box never changes and the wheel stops at the old page end.
  return (
    <html
      lang="sw"
      className={`${righteous.variable} ${snPro.variable} antialiased`}
    >
      <body className="min-h-svh flex flex-col font-sans">{children}</body>
    </html>
  );
}
