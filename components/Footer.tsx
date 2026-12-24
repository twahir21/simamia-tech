import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { BrandLine, RAIL } from "@/components/BrandLine";
import { buttonGhost, buttonLight } from "@/components/buttons";
import { COMPANY_NAME } from "@/const/company";
import { CONTACT_EMAIL, PHONE_DISPLAY, START_PROJECT_HREF, WHATSAPP_HREF } from "@/const/contact";
import { FOUNDER } from "@/const/founder";
import { PRODUCTS } from "@/const/products";
import { SERVICES, servicePath } from "@/const/services";

/** The arrow from the logo, where the page's line ends. */
function ArrowTip({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 40"
      className={`line-tip pointer-events-none absolute w-12 -translate-x-1/2 -translate-y-1/2 lg:w-20 ${className}`}
    >
      <path d="M34 6 L30 32 L20 20 L8 10 Z" fill="currentColor" />
    </svg>
  );
}

interface Contact {
  title: string;
  text: string;
  email: string;
  emailHref: string;
  /** More buttons, after WhatsApp and email. */
  children?: React.ReactNode;
}

const COMPANY_CONTACT: Contact = {
  title: "Tuambie unataka kujenga nini.",
  text: "Andika kwa WhatsApp au barua pepe. Utazungumza moja kwa moja na mhandisi atakayejenga mfumo wako.",
  email: CONTACT_EMAIL,
  emailHref: START_PROJECT_HREF,
};

export function Footer({ contact = COMPANY_CONTACT }: { contact?: Contact }) {
  return (
    <footer className="on-colour bg-navy text-white">
      <section id="contact" className="relative overflow-hidden">
        <div className="text-[#6cc4f5]">
          <BrandLine
            d="M4 0V68C4 90 18 94 44 91C68 88 77 62 90 26"
            reveal="line-right"
            className="max-lg:hidden"
          />
          <ArrowTip className="left-[90.5%] top-[24%] max-lg:hidden" />
          <BrandLine
            d={`M${RAIL.small} 0V80C${RAIL.small} 98 30 98 50 94S78 92 88 81`}
            reveal="line-end"
            className="lg:hidden"
          />
          <ArrowTip className="left-[89%] top-[80.5%] lg:hidden" />
        </div>

        <div className="relative px-6 pb-56 pt-24 md:px-[8%] lg:pb-52 lg:pt-32">
          <h2 className="max-w-[14ch] font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] text-balance">
            {contact.title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/85">
            {contact.text}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className={buttonLight}>
              <FaWhatsapp aria-hidden className="h-5 w-5" />
              WhatsApp {PHONE_DISPLAY}
            </a>
            <a href={contact.emailHref} className={buttonGhost}>
              <Mail aria-hidden className="h-5 w-5" />
              {contact.email}
            </a>
            {contact.children}
          </div>
        </div>
      </section>

      <div className="bg-navy-deep px-6 py-10 text-white/80 md:px-[8%]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_NAME}, {FOUNDER.location}
          </p>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s)} className="inline-block py-2 hover:text-white hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
            {PRODUCTS.filter((p) => p.href).map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 hover:text-white hover:underline"
                >
                  {p.name}
                </a>
              </li>
            ))}
            <li>
              <Link href="/founder" className="inline-block py-2 hover:text-white hover:underline">
                Mwanzilishi: {FOUNDER.name}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
