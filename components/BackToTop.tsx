"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Shows how much of the page has been read, and goes back to the top. Below the
 * lg breakpoint it only shows while scrolling up, so it does not cover the text.
 */
export function BackToTop({ onClick }: { onClick: () => void }) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Written straight to the DOM: a render on every scroll frame is wasteful.
    const large = window.matchMedia("(min-width: 1024px)");
    let lastY = window.scrollY;
    let goingUp = false;
    const update = () => {
      if (!buttonRef.current || !ringRef.current || !percentRef.current) return;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0;
      ringRef.current.style.strokeDashoffset = String(1 - progress);
      percentRef.current.textContent = `${Math.round(progress * 100)}%`;
      // A few pixels of tolerance: a finger at rest is never perfectly still.
      if (Math.abs(window.scrollY - lastY) > 6) {
        goingUp = window.scrollY < lastY;
        lastY = window.scrollY;
      }
      buttonRef.current.dataset.shown = String(
        window.scrollY > window.innerHeight * 0.3 && (large.matches || goingUp),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label="Rudi juu"
      data-shown="false"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-white text-navy shadow-[0_8px_24px_-6px_rgba(6,33,61,0.45)] transition-[opacity,visibility,background-color] duration-300 hover:bg-mist data-[shown=false]:invisible data-[shown=false]:opacity-0 lg:bottom-6 lg:right-6"
    >
      <svg aria-hidden viewBox="0 0 56 56" fill="none" strokeWidth="4" className="absolute inset-0 -rotate-90">
        <circle cx="28" cy="28" r="25" className="stroke-navy/15" />
        <circle ref={ringRef} cx="28" cy="28" r="25" pathLength="1" strokeDasharray="1" strokeDashoffset="1" className="stroke-sky" />
      </svg>
      <ArrowUp aria-hidden className="h-4 w-4" strokeWidth={2.5} />
      <span ref={percentRef} aria-hidden className="text-xs font-semibold leading-none tabular-nums">
        0%
      </span>
    </button>
  );
}
