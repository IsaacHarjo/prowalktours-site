import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeaderScrollBehavior from "../components/HeaderScrollBehavior";
import SiteNavigation, { type NavItem } from "../components/SiteNavigation";
import SiteAnalytics from "../components/SiteAnalytics";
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

const socialLinks = {
  facebook: "https://facebook.com/prowalktours",
  instagram: "https://instagram.com/prowalktours",
  linkedin: "https://www.linkedin.com/in/isaac-harjo-87374b71/",
  x: "https://x.com/ProwalkTours",
  tiktok: "https://www.tiktok.com/@prowalktours",
  youtube: "https://www.youtube.com/@ProwalkTours",
};

const footerSections = {
  explore: [
    { label: "Where I’m Going Next", href: "/where-next" },
    { label: "Christmas Markets", href: "/christmas-markets" },
    { label: "Explore", href: "/search" },
    { label: "Italy", href: "/destinations/italy" },
    { label: "Campania", href: "/search?q=Campania" },
    { label: "Naples", href: "/search?q=Naples" },
  ],
  resources: [
    { label: "About Prowalk Tours", href: "/about" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Filming Gear", href: "/filming-gear" },
    { label: "Press & Partnerships", href: "/press" },
    { label: "Licensing", href: "/licensing" },
    { label: "Featured Walk", href: "/videos/naples-daytime-walk-2023" },
    { label: "YouTube Channel", href: socialLinks.youtube },
    { label: "Travel Videos", href: "/search" },
  ],
  social: [
    { label: "Instagram", href: socialLinks.instagram },
    { label: "YouTube", href: socialLinks.youtube },
    { label: "TikTok", href: socialLinks.tiktok },
    { label: "Facebook", href: socialLinks.facebook },
    { label: "LinkedIn", href: socialLinks.linkedin },
    { label: "X", href: socialLinks.x },
  ],
};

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

function SiteFooter() {
  return (
    <footer className="border-t border-[#d8c7b5] bg-[#f7f1e8] text-[#3d3327]">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="text-2xl font-bold tracking-[0.16em] text-[#3d3327]">
              PROWALK TOURS
            </p>
            <p className="mt-3 max-w-sm text-[15px] font-semibold leading-7 text-[#6e5a45]">
              Your first step before you travel.
            </p>
            <p className="mt-2 max-w-sm text-[15px] leading-7 text-[#6e5a45]">
              Explore through my walks. Plan a journey of your own.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a735a]">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-[15px] leading-7 text-[#5c4c33]">
              {footerSections.explore.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="inline-flex min-h-6 items-center transition hover:text-[#167fd5]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a735a]">
              Resources
            </p>
            <ul className="mt-3 space-y-2 text-[15px] leading-7 text-[#5c4c33]">
              {footerSections.resources.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith("http") ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-6 items-center transition hover:text-[#167fd5]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="inline-flex min-h-6 items-center transition hover:text-[#167fd5]">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a735a]">
              Follow my walks
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 text-base leading-7 text-[#5c4c33]">
              {footerSections.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-[#176347] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176347]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#dccbb7] pt-4 text-sm text-[#7c6b59]">
          <p>© 2026 Prowalk Tours. All rights reserved.</p>
          <nav aria-label="Legal" className="mt-3 flex flex-wrap gap-x-6 gap-y-3"><Link href="/privacy-policy" className="inline-flex min-h-6 items-center underline underline-offset-4">Privacy Policy</Link><Link href="/terms-of-use" className="inline-flex min-h-6 items-center underline underline-offset-4">Terms of Use</Link></nav>
        </div>
      </div>
    </footer>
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
