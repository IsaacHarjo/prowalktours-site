import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DestinationPersonalTake from '../../../components/guides/DestinationPersonalTake';
import GuideWalkVideos from '../../../components/guides/GuideWalkVideos';
import GuideNavFade, { crumbClass, navScrollPad } from '../../../components/guides/GuideNavFade';
import GuideSectionHeading from '../../../components/guides/GuideSectionHeading';
import GuidePhotoCarousel from '../../../components/guides/GuidePhotoCarousel';
import GuideDisclosure from '../../../components/guides/GuideDisclosure';
import CheckedNote from '../../../components/guides/CheckedNote';
import { getFreiburgWalks } from '../../../lib/youtube/server';
import { discoveryVideos } from '../../../lib/tours/server';
import { freiburgGuide as guide } from '../../../lib/christmas/freiburg';
import { freiburgMarketPhotos } from '../../../lib/christmas/freiburg-photos';
import { freiburgVisitorMap } from '../../../lib/christmas/freiburg-map';
import { walkingDistanceKm } from '../../../lib/guides/visitor-map-types';
import { stringifyJsonLd } from '../../../lib/seo/jsonLd';
import FreiburgMap from './FreiburgGuideClient';

export const metadata: Metadata = {
  title: guide.title, description: guide.description, alternates: { canonical: guide.url },
  openGraph: { title: guide.title, description: guide.description, url: guide.url, images: [{ url: guide.hero.src, alt: guide.hero.alt, width: 1920, height: 1080 }] },
};
export const revalidate = 900;

const width = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-10';
const section = width + ' scroll-mt-[var(--guide-scroll-offset,5rem)] py-14 sm:py-16';
const body = 'text-base leading-7 text-[#657069]';
const textLink = 'inline-flex min-h-11 items-center text-sm font-semibold text-[#176347] underline underline-offset-4 hover:text-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4';
const primaryLink = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-[#176347] px-5 py-3 text-sm font-semibold text-white hover:bg-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347]';

export default async function FreiburgChristmasPage() {
  const uploads = await getFreiburgWalks(discoveryVideos);
  const distance = walkingDistanceKm(freiburgVisitorMap.route).toFixed(1);
  const structuredData = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', name: guide.title, description: guide.description, url: guide.url,
        dateModified: '2026-12-02', image: guide.hero.src, about: { '@type': 'Place', name: 'Freiburg im Breisgau, Germany' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.prowalktours.com' },
        { '@type': 'ListItem', position: 2, name: 'Christmas Markets', item: 'https://www.prowalktours.com/christmas-markets' },
        { '@type': 'ListItem', position: 3, name: 'Freiburg', item: guide.url },
      ] },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(structuredData) }} />
    <div className="bg-[#fcfaf7] text-[#25382f] [--guide-scroll-offset:10rem]">
      <div className={width + ' pb-2 pt-5'}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#657069]">
          <Link href="/" className={crumbClass}>Home</Link><span aria-hidden="true">/</span>
          <Link href="/christmas-markets" className={crumbClass}>Christmas Markets</Link><span aria-hidden="true">/</span><span aria-current="page">Freiburg</span>
        </nav>
      </div>
      <nav aria-label="In this guide" className="sticky top-[65px] z-40 border-b border-[#dce1d6] bg-[#fcfaf7]/95 shadow-sm backdrop-blur">
        <div className={width + ' ' + navScrollPad + ' flex gap-2 overflow-x-auto overscroll-x-contain py-3 sm:gap-3 lg:grid ' + (uploads.length ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
          {[["my-walk", 'Explore the walk'], ["dates", '2026 dates'], ["getting-there", 'Plan the trip'], ...(uploads.length ? [["watch-walks", 'Watch my walks']] : [])].map(([id, label]) => <a key={id} href={'#' + id} className="flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#25382f] px-4 py-2 text-center text-sm font-semibold leading-6 text-white transition-colors hover:bg-[#176347] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347] lg:min-h-14 lg:px-3 lg:py-3 lg:text-base">{label}</a>)}
        </div>
        <GuideNavFade />
      </nav>
      <header className={width + ' pb-4 pt-5 sm:pb-6'}>
        <div className="relative isolate flex min-h-[460px] items-end overflow-hidden rounded-3xl bg-[#25382f] sm:min-h-[440px] lg:min-h-[520px]">
          <Image src={guide.hero.src} alt={guide.hero.alt} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#091811]/95 via-[#091811]/35 to-[#091811]/5" />
          <div className="relative max-w-3xl px-6 pb-8 pt-28 sm:p-10 lg:p-12">
            <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">Christmas in Freiburg</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">Explore the market squares and Old Town with me, from the daytime Münstermarkt to the Christmas lights after dark.</p>
          </div>
        </div>
      </header>
      <div id="my-visit" className={width + ' scroll-mt-[var(--guide-scroll-offset,5rem)] pb-9 pt-5 sm:pb-12 sm:pt-7'}>
        <DestinationPersonalTake portrait="/images/isaac/portrait-camera.webp" headingId="my-visit-heading" title="Why I enjoyed Christmas in Freiburg" href="#my-walk">
          <p>{guide.personalTake}</p><p>{guide.personalTakeMore}</p>
          <p className="text-sm">Filmed {guide.filmedOn} · {guide.weather}</p>
        </DestinationPersonalTake>
      </div>
      <section className={width + ' pb-10 sm:pb-14'} aria-labelledby="photos-heading">
        <h2 id="photos-heading" className="text-2xl font-semibold">The markets & Old Town at a glance</h2>
        <GuidePhotoCarousel city="Freiburg" title="Photos from my Freiburg visit" photos={freiburgMarketPhotos} />
      </section>
      <section id="my-walk" aria-labelledby="walk-heading" className="scroll-mt-[var(--guide-scroll-offset,5rem)] border-y border-[#e1e3d9] bg-white">
        <div className={width + ' py-14 sm:py-16'}>
          <GuideSectionHeading id="walk-heading" eyebrow="Explore Freiburg on foot" title="Market squares & Old Town stops" icon="walking" />
          <p className={'mt-4 max-w-3xl ' + body}>Here are the main places I explored. My filmed route includes return visits to some streets; use the map to see the path I took and browse my photos at the stops along the way.</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["My filmed route", distance + ' km · includes detours'], ["Start", 'Turmstraße'], ['Finish', 'Colombipark']].map(([label, value]) => <div key={label} className="rounded-xl bg-[#eaf0e8] px-5 py-4"><dt className="text-sm text-[#526258]">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}
          </dl>
          <FreiburgMap />
          <div className="my-5 flex flex-wrap gap-x-6 gap-y-3">
            <a href={guide.filmedRouteUrl} target="_blank" rel="noopener noreferrer" className={primaryLink}>Open my filmed route in Google Maps</a>
            <a href={guide.sources.map} target="_blank" rel="noopener noreferrer" className={textLink}>Official 2026 market map</a>
          </div>
          <GuideDisclosure title="Read the route, stop by stop">
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guide.stops.map((stop, index) => <li key={stop.name}>
                <p className="text-sm font-semibold text-[#842d3f]">{index === 0 ? 'Start' : index === guide.stops.length - 1 ? 'Finish' : 'Stop ' + (index + 1)} · {stop.subtitle}</p>
                <h3 className="mt-2 text-xl font-semibold">{stop.name}</h3><p className={'mt-3 ' + body}>{stop.text}</p>
              </li>)}
            </ol>
          </GuideDisclosure>
          <p className={'mt-5 max-w-3xl ' + body}>For this year’s complete stall locations, toilets and accessible tables, I’ve linked the organizer’s map above. It also marks the extra Christmas stalls on Kaiser-Joseph-Straße that open on Advent Sundays.</p>
        </div>
      </section>
      <section id="dates" aria-labelledby="dates-heading" className={section}>
        <GuideSectionHeading id="dates-heading" eyebrow="Plan for this season" title="2026 market dates & opening hours" icon="planning" />
        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 sm:gap-10">
          <div>
            <p className="text-2xl font-medium leading-9">{guide.season.dates}</p>
            <a href={guide.sources.official} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-3'}>Check the organizer’s latest information</a>
            <CheckedNote on={guide.season.checkedOn} note="Check for changes before visiting." />
          </div>
          <div>
            <dl className="divide-y divide-[#dce1d6] border-y border-[#dce1d6]">{guide.season.hours.map(row => <div key={row.label} className="flex flex-wrap justify-between gap-3 py-4"><dt>{row.label}</dt><dd className="font-semibold">{row.time}</dd></div>)}</dl>
            <p className={'mt-4 ' + body}>{guide.season.exceptions}</p>
          </div>
        </div>
      </section>
      <section id="getting-there" aria-labelledby="planning-heading" className={section + ' border-t border-[#e1e3d9]'}>
        <GuideSectionHeading id="planning-heading" eyebrow="Plan the trip" title="Make time for Freiburg" icon="region" />
        <div className="mt-7 space-y-4">
          {guide.visitDetails.map(detail => <GuideDisclosure key={detail.title} title={detail.title}>
            <div className={'max-w-3xl space-y-3 ' + body}>{detail.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="mt-2 flex flex-wrap gap-x-5">{detail.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={textLink}>{link.label}</a>)}</div>
            <CheckedNote on={guide.season.checkedOn} />
          </GuideDisclosure>)}
        </div>
        <div className="mt-8 max-w-3xl">
          <h3 className="text-xl font-semibold">Getting to Freiburg</h3>
          <p className={'mt-3 ' + body}>Freiburg is on the Frankfurt–Karlsruhe–Basel rail corridor. I’ve linked the rail planner for current connections and the organizer’s arrival guide for parking and Park & Ride information.</p>
          <div className="mt-2 flex flex-wrap gap-x-5"><a href={guide.sources.trains} target="_blank" rel="noopener noreferrer" className={textLink}>Plan a train journey</a><a href={guide.sources.directions} target="_blank" rel="noopener noreferrer" className={textLink}>Arrival & parking information</a></div>
        </div>
      </section>
      {uploads.length > 0 && <div className="border-y border-[#dce1d6]">
        <GuideWalkVideos city="Freiburg" walks={[]} uploads={uploads} introduction="Come along through Freiburg’s market squares and Old Town. Put on your headphones for the sounds of the streets and markets." />
      </div>}
      <section className={section} aria-labelledby="explore-heading">
        <GuideSectionHeading id="explore-heading" eyebrow="Keep exploring with me" title="More from my Christmas market trip" icon="explore" />
        <p className={'mt-4 max-w-3xl ' + body}>I also visited Basel and the Alsace towns on this trip. My other guides can help you plan the next part of your visit.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[["basel", "Basel"], ["colmar", "Colmar"], ["strasbourg", "Strasbourg"]].map(([slug, name]) => <Link key={slug} href={'/christmas-markets/' + slug} className="rounded-2xl border border-[#dce1d6] bg-white p-6 text-xl font-semibold hover:bg-[#edf1e9]">Christmas in {name}</Link>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6"><Link href="/christmas-markets" className={textLink}>More Christmas market guides</Link><Link href="/destinations/germany" className={textLink}>Explore my Germany walks</Link></div>
      </section>
    </div>
  </>;
}
