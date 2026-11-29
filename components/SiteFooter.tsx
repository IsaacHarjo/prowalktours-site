import Link from "next/link";

const sections = [
  {
    title: "About Prowalk Tours",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact-us" },
    ],
  },
  {
    title: "Work with me",
    links: [
      { label: "License footage", href: "/licensing" },
      { label: "Press & Partnerships", href: "/press" },
    ],
  },
];

const socials = [
  {
    label: "YouTube", href: "https://www.youtube.com/@ProwalkTours", color: "bg-[#c4302b]",
    path: "M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z",
  },
  { label: "Instagram", href: "https://instagram.com/prowalktours", color: "bg-[#a93676]", path: null },
  {
    label: "Facebook", href: "https://facebook.com/prowalktours", color: "bg-[#3564a2]",
    path: "M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6H16.7V4.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4V11H7.3v3H10v8h3.5z",
  },
  {
    label: "TikTok", href: "https://www.tiktok.com/@prowalktours", color: "bg-[#242424]",
    path: "M14 3c.2 1.7 1.2 3.1 2.8 3.9 1 .5 2 .8 3.2.8v3c-1.7 0-3.4-.5-4.8-1.5v5.2c0 3.2-2.5 5.6-5.7 5.6S4 17.6 4 14.4c0-3.1 2.4-5.5 5.4-5.6v3c-1.3.1-2.4 1.2-2.4 2.6 0 1.5 1.2 2.6 2.6 2.6 1.5 0 2.5-1.1 2.5-2.6V3h1.9Z",
  },
  {
    label: "LinkedIn", href: "https://www.linkedin.com/in/isaac-harjo-87374b71/", color: "bg-[#0a66a0]",
    path: "M6.94 8.5a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM5.5 9.75h2.88V19H5.5V9.75Zm4.69 0h2.76v1.26h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.45 1.91 3.45 4.4V19h-2.88v-4.5c0-1.07-.02-2.45-1.49-2.45-1.5 0-1.73 1.17-1.73 2.38V19h-2.87V9.75Z",
  },
  {
    label: "X", href: "https://x.com/ProwalkTours", color: "bg-[#242424]",
    path: "M18.9 3H21l-6.8 7.8L22.2 21h-6.3l-4.9-6.4L5.4 21H3.3l7.2-8.2L2 3h6.4l4.4 5.8L18.9 3Zm-2.2 16h1.7L7.2 4.9H5.4L16.7 19Z",
  },
];

const headingClass = "border-b-[3px] border-[#496353] pb-2 text-sm font-semibold uppercase tracking-[0.08em]";
const linkClass = "inline-flex min-h-9 items-center rounded underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176347]";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#d8e0d7] bg-[#edf1ed] text-[#25382f]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
          {sections.map(section => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className={headingClass}>{section.title}</h2>
              <ul className="mt-2 text-base">
                {section.links.map(link => <li key={link.href}><Link href={link.href} className={linkClass}>{link.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <nav aria-label="Follow Us" className="mt-6">
          <h2 className={headingClass}>Follow Us</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {socials.map(social => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.label} (opens in a new tab)`} title={social.label}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347] ${social.color}`}>
                  {social.path ? (
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={social.path} /></svg>
                  ) : (
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="bg-[#245c49] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 lg:px-10">
          <p>© 2026 Prowalk Tours. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            <Link href="/privacy-policy" className={linkClass}>Privacy Policy</Link>
            <Link href="/terms-of-use" className={linkClass}>Terms of Use</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
