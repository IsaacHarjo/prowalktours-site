import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DestinationPersonalTake from '../../../components/guides/DestinationPersonalTake';
import GuideNavFade, { crumbClass, navScrollPad } from '../../../components/guides/GuideNavFade';
import GuideSectionHeading from '../../../components/guides/GuideSectionHeading';
import GuidePhotoCarousel from '../../../components/guides/GuidePhotoCarousel';
import GuideDisclosure from '../../../components/guides/GuideDisclosure';
import CheckedNote from '../../../components/guides/CheckedNote';
import { osloGuide as guide, osloStops, osloVisitorMap, osloMarketPhotos } from '../../../lib/christmas/oslo';
import { walkingDistanceKm } from '../../../lib/guides/visitor-map-types';
import { stringifyJsonLd } from '../../../lib/seo/jsonLd';
import { OsloMap, OsloEveningVideo } from './OsloGuideClient';

export const metadata: Metadata = {
  title: guide.title, description: guide.description, alternates: { canonical: guide.url },
  openGraph: { title: guide.title, description: guide.description, url: guide.url, images: [{ url: guide.hero.src, alt: guide.hero.alt, width: guide.hero.width, height: guide.hero.height }] },
};
const width = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-10';
const section = width + ' scroll-mt-[var(--guide-scroll-offset,5rem)] py-14 sm:py-16';
const body = 'text-base leading-7 text-[#657069]';
const textLink = 'inline-flex min-h-11 items-center text-sm font-semibold text-[#176347] underline underline-offset-4 hover:text-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4';
const primaryLink = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-[#176347] px-5 py-3 text-sm font-semibold text-white hover:bg-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347]';

export default function OsloChristmasPage() {
  const distance = walkingDistanceKm(osloVisitorMap.route).toFixed(1);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: guide.title, description: guide.description, url: guide.url, dateModified: guide.checkedOn, image: `https://www.prowalktours.com${guide.hero.src}`, about: { '@type': 'Place', name: 'Oslo, Norway' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.prowalktours.com' },
      { '@type': 'ListItem', position: 2, name: 'Christmas Markets', item: 'https://www.prowalktours.com/christmas-markets' },
      { '@type': 'ListItem', position: 3, name: 'Oslo', item: guide.url },
    ] },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }} />
    <div className="bg-[#fcfaf7] text-[#25382f] [--guide-scroll-offset:10rem]">
      <div className={width + ' pb-2 pt-5'}><nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#657069]">
        <Link href="/" className={crumbClass}>Home</Link><span aria-hidden="true">/</span><Link href="/christmas-markets" className={crumbClass}>Christmas Markets</Link><span aria-hidden="true">/</span><span aria-current="page">Oslo</span>
      </nav></div>
      <nav aria-label="In this guide" className="sticky top-[65px] z-40 border-b border-[#dce1d6] bg-[#fcfaf7]/95 shadow-sm backdrop-blur">
        <div className={width + ` ${navScrollPad} flex gap-2 overflow-x-auto overscroll-x-contain py-3 sm:gap-3 lg:grid lg:grid-cols-4`}>
          {[["walking-route", 'Explore the walk'], ['dates', '2026 dates'], ['plan-your-visit', 'Plan the trip'], ['watch-walks', 'Watch my walks']].map(([id, label]) => <a key={id} href={`#${id}`} className="flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#25382f] px-4 py-2 text-center text-sm font-semibold leading-6 text-white transition-colors hover:bg-[#176347] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347] lg:min-h-14 lg:px-3 lg:py-3 lg:text-base">{label}</a>)}
        </div><GuideNavFade />
      </nav>
      <header className={width + ' pb-4 pt-5 sm:pb-6'}>
        <div className="relative isolate flex min-h-[460px] items-end overflow-hidden rounded-3xl bg-[#25382f] sm:min-h-[440px] lg:min-h-[520px]">
          <picture className="absolute inset-0"><source media="(max-width: 639px)" srcSet={guide.mobileHero.src} /><Image src={guide.hero.src} alt={guide.hero.alt} width={guide.hero.width} height={guide.hero.height} unoptimized loading="eager" fetchPriority="high" className="h-full w-full object-cover" /></picture>
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#091811]/95 via-[#091811]/35 to-[#091811]/5" />
          <div className="relative max-w-3xl px-6 pb-8 pt-28 sm:p-10 lg:p-12"><h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">Christmas in Oslo</h1><p className="mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">Explore Jul i Vinterland at Spikersuppa with my market photos, daytime route and evening walk.</p></div>
        </div>
      </header>
      <div className={width + ' pb-9 pt-5 sm:pb-12 sm:pt-7'}><DestinationPersonalTake portrait="/images/isaac/portrait-camera.webp" headingId="my-visit-heading" title="My Oslo Christmas walks" href="#walking-route"><p>{guide.personalTake}</p><p>{guide.personalTakeMore}</p></DestinationPersonalTake></div>
      <section className={width + ' pb-10 sm:pb-14'} aria-labelledby="photos-heading"><h2 id="photos-heading" className="text-2xl font-semibold">Spikersuppa at a glance</h2><GuidePhotoCarousel city="Oslo" title="Photos from my Oslo visit" photos={osloMarketPhotos} /></section>

      <section id="walking-route" aria-labelledby="route-heading" className="scroll-mt-[var(--guide-scroll-offset,5rem)] border-y border-[#e1e3d9] bg-white">
        <div className={width + ' py-14 sm:py-16'}>
          <GuideSectionHeading id="route-heading" eyebrow="Explore Oslo on foot" title="From the Christmas market to the palace & harbour" icon="walking" />
          <p className={'mt-4 max-w-3xl ' + body}>I’ve used the full route from my daytime map, including the loops through Spikersuppa and turns along the waterfront. Follow it as a city walk, or stay around the market for a shorter visit.</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">{[['My suggested route', `${distance} km · includes detours`], ['Start', 'Stortinget · Parliament'], ['Finish', 'Karl Johans gate']].map(([label, value]) => <div key={label} className="rounded-xl bg-[#eaf0e8] px-5 py-4"><dt className="text-sm text-[#526258]">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}</dl>
          <OsloMap />
          <a href={guide.dayRouteUrl} target="_blank" rel="noopener noreferrer" className={primaryLink + ' my-5'}>Open my daytime route in Google Maps</a>
          <GuideDisclosure title="Read the route, stop by stop"><ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{osloStops.map((stop, index) => <li key={stop.id}><p className="text-sm font-semibold text-[#842d3f]">{index === 0 ? 'Start' : index === osloStops.length - 1 ? 'Finish' : `Stop ${index + 1}`}</p><h3 className="mt-2 text-xl font-semibold">{stop.name}</h3><p className={'mt-3 ' + body}>{stop.text}</p></li>)}</ol></GuideDisclosure>
        </div>
      </section>

      <section id="dates" aria-labelledby="dates-heading" className={section}>
        <GuideSectionHeading id="dates-heading" eyebrow="Plan your market visit" title="2026 dates & opening hours" icon="planning" />
        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 sm:gap-10"><div><h3 className="text-xl font-semibold">{guide.market.name}</h3><p className="mt-3 text-2xl font-medium leading-9">{guide.market.dates}</p><p className={'mt-3 ' + body}>The market is free to enter. I’ve listed the organizer’s current schedule here; my photos show my earlier visit.</p><a href={guide.market.hoursUrl} target="_blank" rel="noopener noreferrer" className={textLink}>Official dates & opening hours</a><CheckedNote on={guide.checkedOn} note="All times are local to Oslo. Check holiday exceptions below." /></div>
          <dl className="divide-y divide-[#dce1d6] border-y border-[#dce1d6]">{guide.market.hours.map(item => <div key={item.label} className="flex flex-wrap justify-between gap-3 py-4"><dt className="text-[#657069]">{item.label}</dt><dd className="font-semibold tabular-nums">{item.value}</dd></div>)}</dl>
        </div>
        <GuideDisclosure title="Christmas & New Year hours · closed 24 December" className="mt-7"><dl className="grid gap-x-10 sm:grid-cols-2">{guide.market.holidays.map(item => <div key={item.label} className="flex flex-wrap justify-between gap-3 border-b border-[#dce1d6] py-3"><dt>{item.label}</dt><dd className="font-semibold">{item.value}</dd></div>)}</dl></GuideDisclosure>
        <aside className="mt-7 rounded-xl border border-[#dce1d6] bg-[#f5f6f1] p-5 sm:p-6"><h3 className="text-lg font-semibold">The rink has its own opening date</h3><p className={'mt-3 max-w-3xl ' + body}>For 2026, the organizer lists the rink opening on 28 November at 17:00. Skating is free with your own skates; rentals are available separately. The rink may close because of weather or ice conditions.</p><a href="https://www.julivinterland.no/opplevelser/skoytebanen" target="_blank" rel="noopener noreferrer" className={textLink}>Skating information & rentals</a><CheckedNote on={guide.checkedOn} /></aside>
      </section>

      <section id="plan-your-visit" aria-labelledby="planning-heading" className={section + ' border-t border-[#e1e3d9]'}>
        <GuideSectionHeading id="planning-heading" eyebrow="Plan the trip" title="Getting here & making time for the walk" icon="region" />
        <div className="mt-6 rounded-xl border border-[#dce1d6] bg-[#f5f6f1] p-5 sm:p-6"><h3 className="text-xl font-semibold">What I paid for parking</h3><p className={'mt-3 max-w-3xl ' + body}>{guide.visitNotes.parking}</p></div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">{guide.planning.map(item => <article key={item.title}><h3 className="text-xl font-semibold">{item.title}</h3><p className={'mt-3 ' + body}>{item.text}</p><a href={item.href} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-2'}>{item.linkLabel}</a><CheckedNote on={guide.checkedOn} /></article>)}</div>
        <GuideDisclosure title="How long I spent here" className="mt-8"><p className={body}>{guide.visitNotes.timing}</p></GuideDisclosure>
      </section>

      <section id="watch-walks" aria-labelledby="walks-heading" className="scroll-mt-[var(--guide-scroll-offset,5rem)] border-y border-[#dce1d6] bg-[#edf1e9]"><div className={width + ' py-14 sm:py-16'}>
        <GuideSectionHeading id="walks-heading" eyebrow="Explore through my walks" title="Watch my Oslo Christmas walks" icon="prowalk" />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12"><div><OsloEveningVideo /><a href={guide.evening.url} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-2'}>Watch my evening walk on YouTube</a><p className={body}>Put on your headphones for the sounds of the market.</p></div><div><h3 className="text-2xl font-semibold">My daytime walk is on the way</h3><p className={'mt-4 ' + body}>I’m still editing the daytime video. You can already follow its full route on the map above, and explore Spikersuppa after dark in my published evening walk.</p><a href="#walking-route" className={primaryLink + ' mt-6'}>Explore my suggested daytime route</a></div></div>
      </div></section>
      <section className={section} aria-labelledby="explore-heading"><GuideSectionHeading id="explore-heading" eyebrow="Keep exploring with me" title="Plan a journey of your own" icon="explore" /><div className="mt-7 grid gap-4 sm:grid-cols-2"><Link href="/christmas-markets/copenhagen" className="rounded-2xl border border-[#dce1d6] bg-white p-6 text-xl font-semibold hover:bg-[#edf1e9]">My Copenhagen Christmas guide</Link><Link href="/christmas-markets" className="rounded-2xl border border-[#dce1d6] bg-white p-6 text-xl font-semibold hover:bg-[#edf1e9]">More Christmas market guides</Link></div><div className="mt-6 flex flex-wrap gap-x-6"><Link href="/countries" className={textLink}>All destinations</Link><Link href="/licensing" className={textLink}>License footage from my walks</Link></div></section>
    </div>
  </>;
}
