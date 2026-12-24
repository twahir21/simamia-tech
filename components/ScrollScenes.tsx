"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll motion for the elements inside it, chosen with data attributes:
 *
 * - data-scene="panel": the panel grows to full size. Inside it, data-lift
 *   elements rise by that percent of their height, and data-slide elements come
 *   in from the right by that percent of their width.
 * - data-scene="rows": the children come in from the left, one after another.
 * - data-scene="cards": the content of each child rises, the right column from
 *   further down than the left.
 *
 * Everything follows the scroll in both directions. Without JavaScript or with
 * reduced motion the page is shown in its final state.
 */
export function ScrollScenes({ children, className }: { children: React.ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const scenes = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-scene="${name}"]`, root);

    const mm = gsap.matchMedia();
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 768px)" }, (context) => {
      if (!context.conditions?.motion) return;
      const wide = context.conditions.wide;

      for (const scene of scenes("panel")) {
        const panel = scene.firstElementChild;
        gsap.from(panel, {
          scale: wide ? 0.86 : 0.94,
          y: wide ? 90 : 40,
          transformOrigin: "50% 0%",
          ease: "power2.out",
          scrollTrigger: { trigger: scene, start: "top bottom", end: "top 25%", scrub: true },
        });
        for (const el of scene.querySelectorAll<HTMLElement>("[data-lift]")) {
          gsap.from(el, {
            yPercent: Number(el.dataset.lift),
            ease: "power2.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 95%", end: "top 30%", scrub: true },
          });
        }
        for (const el of scene.querySelectorAll<HTMLElement>("[data-slide]")) {
          gsap.from(el, {
            xPercent: Number(el.dataset.slide),
            ease: "power2.out",
            scrollTrigger: { trigger: el.parentElement, start: "top 95%", end: "top 35%", scrub: true },
          });
        }
      }

      for (const scene of scenes("rows")) {
        gsap.from(scene.children, {
          x: wide ? -120 : -48,
          opacity: 0,
          stagger: 0.35,
          ease: "power2.out",
          scrollTrigger: { trigger: scene, start: "top 92%", end: "top 45%", scrub: true },
        });
      }

      for (const scene of scenes("cards")) {
        Array.from(scene.children).forEach((card, i) => {
          // The cell does not move, so it is safe as a trigger; its content does.
          gsap.from(card.children, {
            y: !wide ? 24 : i % 2 ? 200 : 90,
            ease: "power1.out",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 35%", scrub: true },
          });
        });
      }
    });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
