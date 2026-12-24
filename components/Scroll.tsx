"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackToTop } from "./BackToTop";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Reduced motion: skip Lenis entirely so native scrolling keeps working.
    // (lenis.stop() would block wheel and touch input instead.)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Create Lenis here, not during render: React can discard a render, and an
    // instance that is never destroyed keeps blocking the mouse wheel.
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 4), // quart-out
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll events with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // GSAP Ticker callback
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Arriving with a hash (e.g. /founder -> /#showcase): pin spacers and late
    // fonts shift the page after the browser's own jump, so land on it again.
    let cancelled = false;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        ScrollTrigger.refresh();
        lenis.resize();
        lenis.scrollTo(target, { immediate: true });
      });
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const toTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.6 });
    else window.scrollTo(0, 0);
  };

  return (
    <>
      {children}
      <BackToTop onClick={toTop} />
    </>
  );
}