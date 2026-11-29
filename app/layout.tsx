import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeaderScrollBehavior from "../components/HeaderScrollBehavior";
import SiteNavigation, { type NavItem } from "../components/SiteNavigation";
import SiteAnalytics from "../components/SiteAnalytics";
import SiteFooter from "../components/SiteFooter";
import "./globals.css";

const navItems: NavItem[] = [
  { label: "Watch the Walks", href: "/search" },
  { label: "Tour Map", href: "/#world-map" },
  { label: "Christmas Markets", href: "/christmas-markets" },
  { label: "Upcoming Trips", href: "/where-next" },
  { label: "Filming Gear", href: "/filming-gear" },
  { label: "Licensing", href: "/licensing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact-us" },
];

export const metadata: Metadata = {
  metadataBase: new URL("https://www.prowalktours.com"),
  title: "Prowalk Tours",
  description: "Prowalk Tours — Your first step before you travel. Explore through my walks. Plan a journey of your own.",
};

function SiteHeader() {
  return (
    <header data-site-header className="sticky top-0 z-50 border-b border-[#dce3da] bg-white transition-transform duration-200 motion-reduce:transition-none max-xl:[html[data-header-hidden]_&]:-translate-y-full xl:-top-24 xl:has(input:focus):top-0">
      <div className="mx-auto grid h-32 max-w-7xl grid-cols-[1fr_auto] grid-rows-[4rem_4rem] items-center px-5 sm:px-8 xl:h-24 xl:grid-cols-[auto_minmax(0,42rem)] xl:grid-rows-1 xl:justify-between xl:gap-16 xl:px-10">
        <Link href="/" className="inline-flex w-fit flex-col items-start gap-1 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347]" aria-label="Prowalk Tours homepage">
          <Image src="/logo/prowalk-logo-horizontal.png" alt="Prowalk Tours" width={220} height={48} className="h-auto w-[160px] min-[360px]:w-[210px] sm:w-[280px] xl:w-[300px]" priority />
          <span className="max-w-40 text-balance font-serif text-sm leading-[1.125rem] italic text-[#496353] min-[360px]:max-w-none sm:leading-5 xl:text-base">Your first step before you travel.</span>
        </Link>
        <form action="/search" method="get" role="search" aria-label="Search walking tours" className="col-span-2 row-start-2 flex h-12 min-w-0 items-center overflow-hidden rounded-lg border border-[#b9cbbb] bg-[#f7faf5] focus-within:border-[#176347] focus-within:ring-2 focus-within:ring-[#176347]/20 xl:col-span-1 xl:col-start-2 xl:row-start-1">
          <label htmlFor="header-search" className="sr-only">Search a city, country, or landmark</label>
          <input id="header-search" type="search" name="q" placeholder="Search places" className="h-full min-w-0 flex-1 bg-transparent px-4 text-base text-[#25382f] outline-none placeholder:text-[#5d7162]" />
          <button type="submit" aria-label="Search" className="inline-flex h-full shrink-0 items-center justify-center gap-2 bg-[#245c49] px-4 text-base font-semibold text-white transition hover:bg-[#193f33] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:px-5">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>
      </div>
      <SiteNavigation items={navItems} />
    </header>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="[--site-header-offset:8rem] xl:[--site-header-offset:4rem] max-xl:[html[data-header-hidden]_&]:[--site-header-offset:0px]">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-4 focus:text-[#09679e]">Skip to content</a>
        <SiteHeader />
        <main id="main-content" className="[&_.sticky.top-16]:top-[var(--site-header-offset)] [&_.sticky[class~='top-[65px]']]:top-[var(--site-header-offset)] max-xl:[&_.sticky]:transition-[top] max-xl:[&_.sticky]:duration-200 motion-reduce:[&_.sticky]:transition-none">{children}</main>
        <SiteFooter />
        <SiteAnalytics />
        <HeaderScrollBehavior />
      </body>
    </html>
  );
}
