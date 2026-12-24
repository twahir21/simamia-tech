"use client";

import { useEffect, useRef } from "react";

interface Props extends React.ComponentProps<"section"> {
  children: React.ReactNode;
}

/**
 * The story's section. It writes the number of the scene at the middle of the
 * screen to data-active; globals.css does everything else.
 */
export function StoryProgress({ children, ...section }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const scene = (entry.target as HTMLElement).dataset.sceneText;
          if (entry.isIntersecting && scene) root.dataset.active = scene;
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    root.querySelectorAll("[data-scene-text]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} data-active="1" {...section}>
      {children}
    </section>
  );
}
