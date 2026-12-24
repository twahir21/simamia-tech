"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LETTERS_GONE, PINNED_SCROLL } from "@/const/layout";

gsap.registerPlugin(ScrollTrigger);

/** How much deeper than "the stroke exactly covers the screen" the zoom goes. */
const INSIDE = 1.4;

/** Scroll length of the pinned section, in screen heights. */
const LENGTH = 2.3;

/** Length of the timeline below. Its last step ends here. */
const TOTAL = 1.72;

/** The code letters from the hero are gone at this point in the timeline. */
const CLEAR = (LETTERS_GONE / LENGTH) * TOTAL;

/** The zoom starts here, after the name has been shown at rest. */
const INTRO = 0.65;

/** Ink size of the letter, in un-scaled px. Righteous draws "I" as one solid bar. */
function measureInk(letter: HTMLElement) {
  const style = getComputedStyle(letter);
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const m = ctx.measureText("I");
  const width = m.actualBoundingBoxRight + m.actualBoundingBoxLeft;
  const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  return width > 0 && height > 0 ? { width, height } : null;
}

/** Large screens only: see PINNED_SCROLL. */
export function ZoomSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLSpanElement>(null);
  const noteRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const word = wordRef.current;
    const letter = letterRef.current;
    if (!section || !word || !letter) return;

    const mm = gsap.matchMedia();
    mm.add(PINNED_SCROLL, () => {
      // offset* values ignore transforms, so they stay right while scrubbing.
      const centre = () => ({
        x: letter.offsetLeft + letter.offsetWidth / 2,
        y: letter.offsetTop + letter.offsetHeight / 2,
      });
      const coverScale = () => {
        const ink = measureInk(letter);
        if (!ink) return 60;
        return Math.max(section.clientWidth / ink.width, section.clientHeight / ink.height) * INSIDE;
      };
      const setOrigin = () => {
        const c = centre();
        gsap.set(word, { transformOrigin: `${c.x}px ${c.y}px` });
      };
      setOrigin();

      // Pull the first product up under the zoom, so its content appears as soon
      // as the letter fills the screen. Opacity only: it must stay focusable.
      const products = section.parentElement?.querySelector<HTMLElement>("#products");
      const firstChapter = products?.querySelector<HTMLElement>("article");
      if (products && firstChapter) {
        gsap.set(products, { marginTop: () => -section.offsetHeight });
        gsap.set(firstChapter, { opacity: 0 });
      }

      ScrollTrigger.addEventListener("refreshInit", setOrigin);

      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${LENGTH * 100}%`,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        })
        // Colour, not opacity: the page's line inside the "I" must stay visible.
        .fromTo(word, { color: "rgba(0, 105, 168, 0)" }, { color: "rgba(0, 105, 168, 1)", duration: 0.16, ease: "none" }, CLEAR + 0.01)
        .fromTo(noteRef.current, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none" }, CLEAR + 0.05)
        .to(noteRef.current, { opacity: 0, duration: 0.2, ease: "none" }, INTRO + 0.05)
        .to(
          word,
          {
            scale: coverScale,
            x: () => section.clientWidth / 2 - word.offsetLeft - centre().x,
            y: () => section.clientHeight / 2 - word.offsetTop - centre().y,
            duration: 0.85,
            ease: "power3.in",
          },
          INTRO
        )
        // Land on the exact colour of the first product chapter.
        .to(section, { backgroundColor: "#0069a8", duration: 0.1, ease: "none" }, INTRO + 0.85);
      if (firstChapter) tl.to(firstChapter, { opacity: 1, duration: 0.12, ease: "none" }, INTRO + 0.95);

      return () => ScrollTrigger.removeEventListener("refreshInit", setOrigin);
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
    <section ref={sectionRef} id="jina" className="relative flex h-svh items-center justify-center overflow-hidden bg-mist max-lg:hidden">
      <div
        ref={wordRef}
        aria-hidden
        className="relative whitespace-nowrap font-display text-[17vw] leading-none text-simamia select-none"
      >
        S
        <span ref={letterRef} className="relative inline-block">
          I
          {/* The page's line, coming down from the hero into the letter. */}
          <span className="absolute bottom-[80%] left-1/2 h-svh w-[5px] -translate-x-1/2 bg-sky" />
        </span>
        MAMIA
      </div>
      <p
        ref={noteRef}
        className="absolute inset-x-6 top-[calc(50%+11vw)] text-center text-2xl text-body"
      >
        Ndilo jina letu, na ndiyo kazi yetu.
      </p>
    </section>
  );
}
