"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { COMPANY_NAME } from "@/const/company";
import { START_PROJECT_HREF, WHATSAPP_HREF } from "@/const/contact";

const NAV_LINKS = [
  { label: "Bidhaa zetu", href: "/#products" },
  { label: "Kazi za wateja", href: "/#clients" },
  { label: "Mwanzilishi", href: "/founder" },
  { label: "Mawasiliano", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !isOpen) return;
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }}
    >
      <div className="flex h-16 items-center justify-between gap-4 px-6 md:px-[8%]">
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-lg leading-none text-navy">{COMPANY_NAME}</span>
        </Link>

        <nav aria-label="Menyu kuu" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 font-medium text-body hover:text-navy">
              {link.label}
            </Link>
          ))}
          <a
            href={START_PROJECT_HREF}
            className="rounded-lg bg-navy px-5 py-2.5 font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Anza mradi
          </a>
        </nav>

        <div className="-mr-3 flex items-center lg:hidden">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tuandikie WhatsApp"
            className="flex h-12 w-12 items-center justify-center text-navy max-[359px]:hidden"
          >
            <FaWhatsapp aria-hidden className="h-6 w-6" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Funga menyu" : "Fungua menyu"}
            className="flex h-12 w-12 items-center justify-center text-navy"
          >
            {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Menyu kuu" className="border-t border-navy/10 bg-white px-6 pb-6 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-navy/10 py-4 text-lg font-medium text-ink"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={START_PROJECT_HREF}
            className="mt-6 block rounded-xl bg-navy py-3.5 text-center font-semibold text-white"
          >
            Anza mradi
          </a>
        </nav>
      )}
    </header>
  );
}
