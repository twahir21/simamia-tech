"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import type { Product } from "@/const/products";

/*
 * Parts shared by the demo phones. The colour is --product, set by the page
 * (see `tint` in const/productPages.ts).
 */

export interface DemoProps {
  product: Product;
  /** Ticks a line in the list beside the phone. The number is its place in `tasks`. */
  onDone: (task: number) => void;
}

export const money = (n: number) => n.toLocaleString("en-US");

interface PhoneProps {
  product: Product;
  /** Changes with every screen, so that a new one starts at the top. */
  screen: string;
  /** Title of a page opened from another one. */
  title?: string;
  onBack?: () => void;
  /** What just happened. Read aloud by screen readers. */
  note?: string;
  nav?: React.ReactNode;
  children: React.ReactNode;
}

export function DemoPhone({ product, screen, title, onBack, note = "", nav, children }: PhoneProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef(screen);

  useEffect(() => {
    if (shownRef.current === screen) return;
    shownRef.current = screen;
    const content = contentRef.current;
    if (!content) return;
    content.scrollTop = 0;
    // The pressed button may be gone. Without this, keyboard users start again at the top of the page.
    if (!document.activeElement || document.activeElement === document.body) content.focus({ preventScroll: true });
  }, [screen]);

  return (
    <div
      role="group"
      aria-label={`${product.name}: simu ya mfano`}
      className="demo-phone mx-auto flex h-[38rem] w-full max-w-[20.5rem] flex-col overflow-hidden rounded-[2rem] border-[6px] border-navy-deep bg-white text-sm leading-snug text-ink shadow-[0_24px_48px_-16px_rgba(6,33,61,0.6)]"
    >
      <div className="flex h-13 shrink-0 items-center gap-2 border-b border-ink/10 px-3">
        {onBack ? (
          <button type="button" onClick={onBack} aria-label="Rudi" className="-ml-2 grid h-11 w-11 place-items-center">
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
        ) : (
          <Image src={product.logo} alt="" width={28} height={28} className="h-7 w-7 rounded-md" />
        )}
        <p className="text-[0.9375rem] font-bold">{title ?? product.name}</p>
      </div>
      <p role="status" className={note ? "shrink-0 bg-ink px-4 py-2.5 font-semibold text-white" : "sr-only"}>
        {note}
      </p>
      <div
        ref={contentRef}
        tabIndex={-1}
        data-lenis-prevent
        className="grid min-h-0 flex-1 content-start gap-3 overflow-y-auto bg-mist p-3.5 outline-none"
      >
        {children}
      </div>
      {nav}
    </div>
  );
}

interface NavProps<T extends string> {
  tabs: { id: T; label: string; icon: LucideIcon }[];
  /** Undefined while a page is open on top of the tabs. */
  current?: T;
  onChange: (tab: T) => void;
}

export function BottomNav<T extends string>({ tabs, current, onChange }: NavProps<T>) {
  return (
    <div className="flex shrink-0 border-t border-ink/10 bg-white pb-1">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => onChange(id)}
          className={`flex min-h-13 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${current === id ? "text-(--product)" : "text-body"}`}
        >
          <Icon aria-hidden className="h-5 w-5" />
          {label}
        </button>
      ))}
    </div>
  );
}

interface RolesProps<T extends string> {
  roles: { id: T; label: string }[];
  current: T;
  onChange: (role: T) => void;
  /** The person who has something to do now. */
  waiting?: T;
}

/** Above the phone, because no app has it: whose phone is on the screen. */
export function Roles<T extends string>({ roles, current, onChange, waiting }: RolesProps<T>) {
  return (
    <div role="group" aria-label="Unaona simu ya nani" className="mx-auto mb-4 flex w-full max-w-[20.5rem] rounded-xl bg-black/25 p-1">
      {roles.map(({ id, label }) => {
        const calls = waiting === id && current !== id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={current === id}
            onClick={() => onChange(id)}
            className={`relative min-h-11 flex-1 rounded-lg px-1.5 text-sm font-semibold ${current === id ? "bg-white text-ink" : "text-white"}`}
          >
            {label}
            {calls && (
              <>
                <span aria-hidden className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#ffd21f]" />
                <span className="sr-only"> (kuna jambo jipya)</span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

const TONES = {
  main: "bg-(--product) text-white",
  soft: "border border-(--product) bg-white text-(--product)",
  danger: "border border-[#b3192e] bg-white text-[#b3192e]",
};

type BtnProps = React.ComponentProps<"button"> & { tone?: keyof typeof TONES };

export function Btn({ tone = "main", className = "", ...props }: BtnProps) {
  return (
    <button
      type="button"
      className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 font-semibold disabled:opacity-45 ${TONES[tone]} ${className}`}
      {...props}
    />
  );
}

/** One of several choices. */
export function Choice({ on, className = "", ...props }: React.ComponentProps<"button"> & { on: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      className={`min-h-11 rounded-lg border px-2.5 font-semibold ${on ? "border-(--product) bg-(--product) text-white" : "border-ink/25 bg-white"} ${className}`}
      {...props}
    />
  );
}

export function Card({ className = "", ...props }: React.ComponentProps<"div">) {
  return <div className={`grid gap-2 rounded-xl border border-ink/10 bg-white p-3.5 ${className}`} {...props} />;
}

export const Heading = ({ children }: { children: React.ReactNode }) => <p className="text-lg font-bold">{children}</p>;

export const Small = ({ children }: { children: React.ReactNode }) => <p className="text-[0.8125rem] text-body">{children}</p>;

/** The most important number of a screen. */
export function Total({ label, value, about }: { label: string; value: string; about?: string }) {
  return (
    <div className="rounded-xl bg-(--product) p-4 text-white">
      <p className="text-[0.8125rem]">{label}</p>
      <p className="mt-0.5 text-2xl font-bold tabular-nums">{value}</p>
      {about && <p className="mt-0.5 text-[0.8125rem]">{about}</p>}
    </div>
  );
}

export function Line({ label, value, strong }: { label: string; value: React.ReactNode; strong?: boolean }) {
  return (
    <p className={`flex items-baseline justify-between gap-3 ${strong ? "text-base font-bold" : ""}`}>
      <span className={strong ? "" : "text-body"}>{label}</span>
      <span className="text-right font-semibold tabular-nums">{value}</span>
    </p>
  );
}

const BADGES = {
  good: "bg-[#dff3e6] text-[#125c33]",
  warn: "bg-[#fdeecb] text-[#744600]",
  bad: "bg-[#fbe1e4] text-[#a01529]",
  plain: "bg-ink/8 text-ink",
};
export type BadgeTone = keyof typeof BADGES;

export function Badge({ tone = "plain", children }: { tone?: BadgeTone; children: React.ReactNode }) {
  return (
    <span className={`inline-block w-fit shrink-0 rounded-md px-2 py-0.5 text-xs font-bold ${BADGES[tone]}`}>{children}</span>
  );
}

interface RowProps {
  title: string;
  about: string;
  side?: React.ReactNode;
  onClick: () => void;
}

/** A line in a list that opens a page. */
export function Row({ title, about, side, onClick }: RowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-14 w-full items-center gap-2 rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-left"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        <span className="block text-[0.8125rem] tabular-nums text-body">{about}</span>
      </span>
      {side}
      <ChevronRight aria-hidden className="h-4 w-4 shrink-0 text-body" />
    </button>
  );
}

/** A message as it would appear in the visitor's own SMS app. */
export const Message = ({ children }: { children: React.ReactNode }) => (
  <p className="rounded-2xl rounded-br-sm bg-white p-3.5 leading-relaxed ring-1 ring-ink/10">{children}</p>
);
