import type { Metadata } from "next";
import { Righteous } from "next/font/google";
import localFont from "next/font/local";
import { COMPANY_NAME, SITE_URL } from "@/const/company";
import "./globals.css";

const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
});

// From a file, not next/font/google: Next has no size data for SN Pro there and
// warns on every render. For a file it measures the font itself.
const snPro = localFont({
  src: "./fonts/sn-pro-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-sn-pro",
});

/** Shared by all pages. Titles, canonical links and previews are set per page. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: COMPANY_NAME,
  applicationName: COMPANY_NAME,
  // Lets Google show full snippets and large image previews.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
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
