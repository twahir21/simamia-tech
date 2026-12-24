import type { Metadata } from "next";
import { Righteous, SN_Pro } from "next/font/google";
import { COMPANY_NAME } from "@/const/company";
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

export const metadata: Metadata = {
  title: COMPANY_NAME,
  description:
    "Tunajenga programu za simu, tovuti na mifumo ya biashara kwa Tanzania. Watengenezaji wa Simamia App na Simamia Chombo.",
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
