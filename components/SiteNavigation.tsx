"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNav from "./MobileNav";

export type NavItem = { label: string; href: string };

export default function SiteNavigation({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const activeHref = items.find(({ href }) => !href.includes("#") && (
    pathname === href || pathname.startsWith(`${href}/`) ||
    (href === "/search" && pathname.startsWith("/videos/"))
  ))?.href;

  return <>
    <nav aria-label="Main navigation" className="hidden border-t border-[#e4e9e2] bg-[#f5f7f2] xl:block">
      <ul className="mx-auto flex h-16 max-w-7xl items-stretch justify-between gap-2 px-8 text-base font-semibold text-[#344b3d] lg:px-10">
        {items.map((item) => <li key={item.href} className="flex">
          <Link href={item.href} aria-current={activeHref === item.href ? "page" : undefined}
            className={"inline-flex items-center whitespace-nowrap border-b-[3px] px-3 pt-[3px] transition hover:border-[#8fa88e] hover:bg-[#e9f0e6] hover:text-[#176347] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#176347] " + (activeHref === item.href ? "border-[#176347] text-[#176347]" : "border-transparent")}>
            {item.label}
          </Link>
        </li>)}
      </ul>
    </nav>
    <MobileNav items={items} activeHref={activeHref} />
  </>;
}
