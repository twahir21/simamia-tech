"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TOKEN_CLASS, tokenize, type TokenKind } from "@/components/CodePanel";
import { LETTERS_GONE } from "@/const/layout";
import { SAVE_BUTTON, SAVE_LOCALLY } from "@/const/story";

gsap.registerPlugin(ScrollTrigger);

/** The panel colours are too pale for the light section the letters fall into. */
const ON_LIGHT: Record<TokenKind, string> = {
  plain: "#014888",
  string: "#087d6d",
  keyword: "#0084d1",
  number: "#8e1b54",
};

/** Position inside `ancestor`. Ignores transforms, so it is right mid-animation. */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let node: HTMLElement | null = el; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

function CodeLine({ line }: { line: string }) {
  return (
    <span className="block">
      {tokenize(line).map(({ text, kind }, t) => (
        <span key={t} className={TOKEN_CLASS[kind]}>
          {[...text].map((char, c) =>
            char === " " ? (
              " "
            ) : (
              <span key={c} data-char={kind} className="inline-block">
                {char}
              </span>
            ),
          )}
        </span>
      ))}
      {"\n"}
    </span>
  );
}

/**
 * The hero screenshots. On scroll they turn into the code behind them, and its
 * letters fall into the next section (`#jina`), which fades them out before it
 * shows the name. With reduced motion only the screenshots are shown.
 */
export function HeroVisual({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const images = imagesRef.current;
    const panel = panelRef.current;
    const hero = root?.closest("section");
    const landing = document.getElementById("jina");
    if (!root || !images || !panel || !hero || !landing) return;

    const mm = gsap.matchMedia();
    // The second query re-runs the setup when the shorter mobile excerpt swaps in.
    mm.add({ motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 640px)" }, (context) => {
      if (!context.conditions?.motion) return;

      gsap.set(panel, { visibility: "visible" });

      // One edge moves down: screenshot below it, code above it.
      const pin = gsap
        .timeline({
          scrollTrigger: {
            // The end of the hero, so that on phones the screenshots are in view.
            start: () => Math.max(0, hero.offsetHeight - window.innerHeight),
            end: () => `+=${window.innerHeight * 0.9}`,
            trigger: hero,
            pin: true,
            // No extra delay: Lenis already smooths, and the steps must not overlap.
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          images,
          { clipPath: "inset(-15% -15% -15% -15%)" },
          { clipPath: "inset(115% -15% -15% -15%)", duration: 0.55, ease: "none" },
          0,
        )
        .fromTo(
          panel,
          { clipPath: "inset(-15% -15% 115% -15%)" },
          { clipPath: "inset(-15% -15% -15% -15%)", duration: 0.55, ease: "none" },
          0,
        )
        .to({}, { duration: 0.45 }).scrollTrigger!;

      // The falling letters are drawn on one canvas above both sections. As
      // separate elements, hundreds of them would repaint on every frame.
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "pointer-events-none fixed left-0 top-0 z-30";
      canvas.style.visibility = "hidden";
      document.body.append(canvas);

      const letters = Array.from(panel.querySelectorAll<HTMLElement>("[data-char]"))
        .filter((el) => el.offsetParent)
        .map((el) => ({
          el,
          text: el.textContent ?? "",
          kind: el.dataset.char as TokenKind,
          x: 0,
          y: 0,
          toX: gsap.utils.random(0.03, 0.97),
          toY: gsap.utils.random(0.14, 0.94),
          size: gsap.utils.random(1.2, 2.6),
          turn: gsap.utils.random(-1, 1),
          delay: gsap.utils.random(0.04, 0.4),
        }));
      if (!letters.length) return () => canvas.remove();

      const first = letters[0].el;
      const { fontSize, fontFamily } = getComputedStyle(first);
      const colours = {} as Record<TokenKind, (progress: number) => string>;
      for (const { el, kind } of letters) {
        colours[kind] ??= gsap.utils.interpolate(getComputedStyle(el).color, ON_LIGHT[kind]);
      }

      let width = 0;
      let height = 0;
      const measure = () => {
        const density = Math.min(window.devicePixelRatio, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * density;
        canvas.height = height * density;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.scale(density, density);
        ctx.font = `${fontSize} ${fontFamily}`;
        ctx.textAlign = "center";
        const heroTop = -pin.start;
        for (const letter of letters) {
          const at = offsetWithin(letter.el, hero);
          letter.x = at.x + letter.el.offsetWidth / 2;
          letter.y = at.y + heroTop + letter.el.offsetHeight / 2;
        }
      };

      const fall = gsap.parseEase("power2.in");
      const hit = gsap.parseEase("power3.out");
      const clamp = gsap.utils.clamp(0, 1);
      const state = { fall: 0, fade: 0 };

      const draw = () => {
        const visible = state.fall > 0 && state.fade < 1;
        canvas.style.visibility = visible ? "visible" : "hidden";
        if (!visible) return;
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = 1 - state.fade;
        const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ctx.measureText("x");
        const baseline = (up - down) / 2;
        const tint = clamp(state.fall / 0.16);
        const colour = {} as Record<TokenKind, string>;
        for (const kind of Object.keys(colours) as TokenKind[]) colour[kind] = colours[kind](tint);

        for (const l of letters) {
          const p = fall(clamp((state.fall - l.delay) / 0.52));
          // The hit: the letter is pressed flat against the screen.
          const pressed = hit(clamp((state.fall - l.delay - 0.52) / 0.08));
          const scale = 1 + (l.size * 1.5 - 1) * p - l.size * 0.5 * pressed;
          ctx.save();
          ctx.translate(l.x + (l.toX * width - l.x) * p, l.y + (l.toY * height - l.y) * p);
          ctx.rotate(l.turn * p);
          ctx.scale(scale, scale);
          ctx.fillStyle = colour[l.kind];
          ctx.fillText(l.text, 0, baseline);
          ctx.restore();
        }
      };

      const drop = gsap
        .timeline({
          onUpdate: draw,
          scrollTrigger: {
            trigger: landing,
            // Starts just before the hero lets go, so the letters visibly leave the panel.
            start: () => pin.end - window.innerHeight * 0.3,
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .to(panel, { opacity: 0, duration: 0.16, ease: "none" }, 0)
        .to(state, { fall: 1, duration: 1, ease: "none" }, 0).scrollTrigger!;

      // Ends before the name appears. See INTRO in Zoom.
      gsap.to(state, {
        fade: 1,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          start: () => drop.end + window.innerHeight * 0.05,
          end: () => drop.end + window.innerHeight * LETTERS_GONE,
          scrub: true,
        },
      });

      const refresh = () => {
        measure();
        draw();
      };
      refresh();
      ScrollTrigger.addEventListener("refresh", refresh);

      return () => {
        ScrollTrigger.removeEventListener("refresh", refresh);
        canvas.remove();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[30rem]">
      <div ref={imagesRef} className="flex items-start justify-center">
        {children}
      </div>
      <div ref={panelRef} aria-hidden className="invisible absolute inset-0 flex items-center">
        <div className="w-full overflow-hidden rounded-xl bg-code text-white shadow-[0_24px_48px_-16px_rgba(2,16,32,0.55)]">
          <p className="border-b border-white/15 px-4 py-2.5 font-mono text-xs text-white/80">{SAVE_BUTTON.file}</p>
          <pre className="px-4 py-4 font-mono text-[0.6875rem] leading-[1.7] sm:text-[0.8125rem]">
            <code>
              {SAVE_BUTTON.lines.map((line, i) => (
                <CodeLine key={i} line={line} />
              ))}
              <span className="max-sm:hidden">
                {"\n"}
                {SAVE_LOCALLY.lines.map((line, i) => (
                  <CodeLine key={i} line={line} />
                ))}
              </span>
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
