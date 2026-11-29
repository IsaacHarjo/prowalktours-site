"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type MobileNavProps = {
  items: { label: string; href: string }[];
  activeHref?: string;
};

export default function MobileNav({ items, activeHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      {/* Hamburger button — visible only on mobile */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        className="absolute right-5 top-2 flex min-h-12 items-center justify-center gap-2 rounded-lg px-2 text-[#344b3d] transition hover:bg-[#edf1ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176347] sm:right-8 xl:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <span className="text-sm font-semibold">Menu</span>
        {open ? (
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M6 18L18 6" />
          </svg>
        ) : (
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Slide-down menu */}
      {open ? (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-32 z-50 max-h-[calc(100dvh-8rem)] overflow-y-auto border-b border-[#dce3da] bg-white shadow-lg xl:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setOpen(false);
              buttonRef.current?.focus();
            }
          }}
        >
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-6 py-4">
            <ul className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={activeHref === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={"block rounded-lg border-l-[3px] px-4 py-3 text-base font-semibold transition hover:bg-[#edf1ed] focus-visible:outline-2 focus-visible:outline-[#176347] " + (activeHref === item.href ? "border-[#176347] bg-[#edf1ed] text-[#176347]" : "border-transparent text-[#344b3d]")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
