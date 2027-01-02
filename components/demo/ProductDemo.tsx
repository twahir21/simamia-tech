"use client";

import { useState, type ComponentType } from "react";
import dynamic from "next/dynamic";
import { Check, RotateCcw } from "lucide-react";
import type { Product } from "@/const/products";
import type { DemoProps } from "./kit";

/** Loaded one by one: a visitor downloads only the demo they open. */
const DEMOS: Record<string, ComponentType<DemoProps>> = {
  "simamia-chombo": dynamic(() => import("./Chombo")),
  "simamia-nyumba": dynamic(() => import("./Nyumba")),
  "simamia-skuli": dynamic(() => import("./Skuli")),
  "simamia-vikoba": dynamic(() => import("./Vikoba")),
  "simamia-kazi": dynamic(() => import("./Kazi")),
  "simamia-foleni": dynamic(() => import("./Foleni")),
  "simamia-fundi": dynamic(() => import("./Fundi")),
  "simamia-jengo": dynamic(() => import("./Jengo")),
};

/** Two cells of the page's grid: what to try, and the phone. */
export function ProductDemo({ product, tasks }: { product: Product; tasks: string[] }) {
  const [done, setDone] = useState<number[]>([]);
  /** A new key gives a new phone, with the sample data as it was. */
  const [round, setRound] = useState(0);
  const Demo = DEMOS[product.slug];

  return (
    <>
      <div className="lg:self-start">
        <h2 className="text-xl font-bold lg:text-2xl">Jaribu kwenye simu hii</h2>
        <ol className="mt-3 grid gap-2.5 lg:mt-4 lg:text-lg">
          {tasks.map((task, i) => {
            const ticked = done.includes(i);
            return (
              <li key={task} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className={`mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-white text-sm font-bold ${ticked ? "bg-white text-ink" : ""}`}
                >
                  {ticked ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                </span>
                <span>
                  {task}
                  {ticked && <span className="sr-only"> (umefanya)</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Demo key={round} product={product} onDone={(task) => setDone((d) => (d.includes(task) ? d : [...d, task]))} />
        <div className="mx-auto mt-3 flex max-w-[20.5rem] items-center justify-between gap-4 text-sm">
          <p>Huu ni mfano. Majina na takwimu si za kweli.</p>
          <button
            type="button"
            onClick={() => (setRound(round + 1), setDone([]))}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
            Anza upya
          </button>
        </div>
      </div>
    </>
  );
}
