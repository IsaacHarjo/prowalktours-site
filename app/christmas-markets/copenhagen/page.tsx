import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import DestinationPersonalTake from '../../../components/guides/DestinationPersonalTake';
import GuideNavFade, { crumbClass, navScrollPad } from '../../../components/guides/GuideNavFade';
import GuideSectionHeading from '../../../components/guides/GuideSectionHeading';
import GuidePhotoCarousel from '../../../components/guides/GuidePhotoCarousel';
import GuideDisclosure from '../../../components/guides/GuideDisclosure';
import CheckedNote from '../../../components/guides/CheckedNote';
import { copenhagenGuide as guide, copenhagenStops, copenhagenVisitorMap } from '../../../lib/christmas/copenhagen';
import { copenhagenMarketPhotos } from '../../../lib/christmas/copenhagen-photos';
import { walkingDistanceKm } from '../../../lib/guides/visitor-map-types';
import { stringifyJsonLd } from '../../../lib/seo/jsonLd';
import { CopenhagenMap, CopenhagenEveningVideo } from './CopenhagenGuideClient';

export const metadata: Metadata = {
  title: guide.title, description: guide.description, alternates: { canonical: guide.url },
  openGraph: { title: guide.title, description: guide.description, url: guide.url, images: [{ url: guide.hero.src, alt: guide.hero.alt, width: guide.hero.width, height: guide.hero.height }] },
};

const width = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-10';
const section = width + ' scroll-mt-[var(--guide-scroll-offset,5rem)] py-14 sm:py-16';
const body = 'text-base leading-7 text-[#657069]';
const textLink = 'inline-flex min-h-11 items-center text-sm font-semibold text-[#176347] underline underline-offset-4 hover:text-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4';
const primaryLink = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-[#176347] px-5 py-3 text-sm font-semibold text-white hover:bg-[#25382f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347]';

export default function CopenhagenChristmasPage() {
  const distance = walkingDistanceKm(copenhagenVisitorMap.route).toFixed(1);
  const tivoli = guide.markets[4];
  const holiday = guide.planning[3];
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', name: guide.title, description: guide.description, url: guide.url, dateModified: guide.updatedOn, image: guide.hero.src, about: { '@type': 'Place', name: 'Copenhagen, Denmark' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.prowalktours.com' },
      { '@type': 'ListItem', position: 2, name: 'Christmas Markets', item: 'https://www.prowalktours.com/christmas-markets' },
      { '@type': 'ListItem', position: 3, name: 'Copenhagen', item: guide.url },
    ] },
  ] };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(schema) }} />
    <div className="bg-[#fcfaf7] text-[#25382f] [--guide-scroll-offset:10rem]">
      <div className={width + ' pb-2 pt-5'}>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#657069]">
          <Link href="/" className={crumbClass}>Home</Link><span aria-hidden="true">/</span>
          <Link href="/christmas-markets" className={crumbClass}>Christmas Markets</Link><span aria-hidden="true">/</span><span aria-current="page">Copenhagen</span>
        </nav>
      </div>
      <nav aria-label="In this guide" className="sticky top-[65px] z-40 border-b border-[#dce1d6] bg-[#fcfaf7]/95 shadow-sm backdrop-blur">
        <div className={width + ` ${navScrollPad} flex gap-2 overflow-x-auto overscroll-x-contain py-3 sm:gap-3 lg:grid lg:grid-cols-4`}>
          {[["walking-route", 'Explore the walk'], ["dates", '2026 dates'], ["plan-your-visit", 'Plan the trip'], ["watch-walks", 'Watch my walks']].map(([id, label]) => <a key={id} href={`#${id}`} className="flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#25382f] px-4 py-2 text-center text-sm font-semibold leading-6 text-white transition-colors hover:bg-[#176347] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176347] lg:min-h-14 lg:px-3 lg:py-3 lg:text-base">{label}</a>)}
        </div>
        <GuideNavFade />
      </nav>
      <header className={width + ' pb-4 pt-5 sm:pb-6'}>
        <div className="relative isolate flex min-h-[460px] items-end overflow-hidden rounded-3xl bg-[#25382f] sm:min-h-[440px] lg:min-h-[520px]">
          <picture className="absolute inset-0">
            <source media="(max-width: 639px)" srcSet={guide.mobileHero.src} />
            <Image src={guide.hero.src} alt={guide.hero.alt} width={guide.hero.width} height={guide.hero.height} unoptimized loading="eager" fetchPriority="high" className="h-full w-full object-cover" />
          </picture>
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#091811]/95 via-[#091811]/35 to-[#091811]/5" />
          <div className="relative max-w-3xl px-6 pb-8 pt-28 sm:p-10 lg:p-12">
            <h1 className="font-serif text-5xl leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">Christmas in Copenhagen</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">Follow my daytime route through the market squares and along Nyhavn, then explore the city after dark with my evening walk.</p>
          </div>
        </div>
      </header>

      <div id="my-visit" className={width + ' scroll-mt-[var(--guide-scroll-offset,5rem)] pb-9 pt-5 sm:pb-12 sm:pt-7'}>
        <DestinationPersonalTake portrait="/images/isaac/portrait-camera.webp" headingId="my-visit-heading" title="My first visit to Copenhagen" href="#walking-route">
          <p>{guide.personalTake}</p><p>{guide.personalTakeMore}</p>
        </DestinationPersonalTake>
        <GuideDisclosure title="A quieter Sunday visit" className="mt-6 max-w-4xl"><p className={body}>{guide.sundayVisit}</p></GuideDisclosure>
      </div>

      <section className={width + ' pb-10 sm:pb-14'} aria-labelledby="photos-heading">
        <h2 id="photos-heading" className="text-2xl font-semibold">The markets & waterfront at a glance</h2>
        <GuidePhotoCarousel city="Copenhagen" title="Photos from my Copenhagen visit" photos={copenhagenMarketPhotos} />
      </section>

      <section id="walking-route" aria-labelledby="route-heading" className="scroll-mt-[var(--guide-scroll-offset,5rem)] border-y border-[#e1e3d9] bg-white">
        <div className={width + ' py-14 sm:py-16'}>
          <GuideSectionHeading id="route-heading" eyebrow="Explore Copenhagen on foot" title="Take a walk through Copenhagen’s Christmas markets" icon="walking" />
          <p className={'mt-4 max-w-3xl ' + body}>I’ve used the full route from my daytime film, including its detours and return streets. The stops below highlight the main places along the way. Their video links open the same places in my evening walk.</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            {[["My suggested route", `${distance} km · includes detours`], ["Start", 'Rådhuspladsen'], ['Finish', 'Nytorv']].map(([label, value]) => <div key={label} className="rounded-xl bg-[#eaf0e8] px-5 py-4"><dt className="text-sm text-[#526258]">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}
          </dl>
          <CopenhagenMap />
          <div className="my-5 flex flex-wrap gap-x-6 gap-y-3">
            <a href={guide.dayRouteUrl} target="_blank" rel="noopener noreferrer" className={primaryLink}>Open my daytime route in Google Maps</a>
            <a href={guide.eveningRouteUrl} target="_blank" rel="noopener noreferrer" className={textLink}>Open my evening route</a>
          </div>
          <GuideDisclosure title="Read the route, stop by stop">
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {copenhagenStops.map((stop, index) => <li key={stop.id}>
                <p className="text-sm font-semibold text-[#842d3f]">{index === 0 ? 'Start' : index === copenhagenStops.length - 1 ? 'Finish' : `Stop ${index + 1}`}</p>
                <h3 className="mt-2 text-xl font-semibold">{stop.name}</h3><p className={'mt-3 ' + body}>{stop.text}</p>
                {stop.watch?.map(watch => <a key={watch.href} href={watch.href} target="_blank" rel="noopener noreferrer" className={textLink}>{watch.label}</a>)}
              </li>)}
            </ol>
          </GuideDisclosure>
        </div>
      </section>

      <section id="dates" aria-labelledby="dates-heading" className={section}>
        <GuideSectionHeading id="dates-heading" eyebrow="The season ahead" title="2026 market dates & opening hours" icon="planning" />
        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 sm:gap-10">
          <div>
            <p className="text-2xl font-medium leading-9">Plan each market separately</p>
            <p className={'mt-3 max-w-lg ' + body}>Copenhagen’s markets have different opening dates. My photos and films show my earlier visit, so I’ve linked the current organizers for daily hours and this season’s programme.</p>
            <CheckedNote on={guide.checkedOn} note="Check daily hours and holiday exceptions before visiting." className="mt-3" />
          </div>
          <dl className="divide-y divide-[#dce1d6] border-y border-[#dce1d6]">
            {guide.markets.slice(0, 4).map(market => <div key={market.name} className="py-4">
              <dt className="text-lg font-semibold">{market.name}</dt><dd>
                <p className="mt-1 font-medium">{market.dates}</p><p className="mt-1 text-sm text-[#657069]">{market.admission}</p>
                <a href={market.href} target="_blank" rel="noopener noreferrer" className={textLink}>{market.linkLabel}</a>
              </dd>
            </div>)}
          </dl>
        </div>
        <aside className="mt-8 rounded-xl border border-[#dce1d6] bg-[#f5f6f1] p-5 sm:p-6" aria-labelledby="tivoli-heading">
          <h3 id="tivoli-heading" className="text-lg font-semibold">{tivoli.name}</h3><p className="mt-3 font-semibold">{tivoli.dates}</p><p className="mt-1 text-sm text-[#657069]">{tivoli.admission}</p>
          <p className={'mt-3 max-w-3xl ' + body}>{tivoli.text}</p><a href={tivoli.href} target="_blank" rel="noopener noreferrer" className={textLink}>{tivoli.linkLabel}</a><CheckedNote on={guide.checkedOn} />
        </aside>
        <GuideDisclosure title="Market changes, Nyhavn & holiday hours" className="mt-5">
          <div className={'max-w-3xl space-y-3 ' + body}>
            <p>Højbro Plads has a new market in 2026, and its former organizer now points visitors to Rådhuspladsen and Nytorv/Gammeltorv. The markets may look different from the ones in my film.</p>
            <a href="https://julemarked.nu/" target="_blank" rel="noopener noreferrer" className={textLink}>Read the former Højbro organizer’s update</a>
            <p>Nyhavn is part of my walk, but I haven’t confirmed separate 2026 market dates there. I’ve kept it as a waterfront stop on the map.</p>
            {holiday.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <a href={holiday.href} target="_blank" rel="noopener noreferrer" className={textLink}>{holiday.linkLabel}</a>
          </div>
        </GuideDisclosure>
      </section>

      <section id="plan-your-visit" aria-labelledby="planning-heading" className={section + ' border-t border-[#e1e3d9]'}>
        <GuideSectionHeading id="planning-heading" eyebrow="Plan the trip" title="Getting here & making time for the walk" icon="region" />
        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
          {guide.planning.slice(0, 2).map(item => <div key={item.title}>
            <h3 className="text-xl font-semibold">{item.title}</h3><div className={'mt-3 space-y-3 ' + body}>{item.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            <a href={item.href} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-2'}>{item.linkLabel}</a><CheckedNote on={guide.checkedOn} />
          </div>)}
        </div>
        <GuideDisclosure title={guide.planning[2].title} className="mt-8">
          {guide.planning[2].paragraphs.map(paragraph => <p key={paragraph} className={body}>{paragraph}</p>)}
          <a href={guide.planning[2].href} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-2'}>{guide.planning[2].linkLabel}</a>
        </GuideDisclosure>
      </section>

      <section id="watch-walks" aria-labelledby="walks-heading" className="scroll-mt-[var(--guide-scroll-offset,5rem)] border-y border-[#dce1d6] bg-[#edf1e9]">
        <div className={width + ' py-14 sm:py-16'}>
          <GuideSectionHeading id="walks-heading" eyebrow="Explore through my walks" title="Watch my Copenhagen Christmas walks" icon="prowalk" />
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div><CopenhagenEveningVideo /><a href={guide.evening.url} target="_blank" rel="noopener noreferrer" className={textLink + ' mt-2'}>Watch my evening walk on YouTube</a><p className={body}>Put on your headphones for the sounds of the streets and markets.</p></div>
            <div><h3 className="text-2xl font-semibold">My daytime walk is on the way</h3><p className={'mt-4 ' + body}>I’m still editing the daytime video. You can already follow its full route on the map above, and explore the same places after dark in my published evening walk.</p><a href="#walking-route" className={primaryLink + ' mt-6'}>Explore my suggested daytime route</a></div>
          </div>
        </div>
      </section>
      <section className={section} aria-labelledby="explore-heading">
        <GuideSectionHeading id="explore-heading" eyebrow="Keep exploring with me" title="Plan a journey of your own" icon="explore" />
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <Link href="/destinations/denmark" className="rounded-2xl border border-[#dce1d6] bg-white p-6 text-xl font-semibold hover:bg-[#edf1e9]">Explore my Denmark walks</Link>
          <Link href="/christmas-markets" className="rounded-2xl border border-[#dce1d6] bg-white p-6 text-xl font-semibold hover:bg-[#edf1e9]">More Christmas market guides</Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6"><Link href="/countries" className={textLink}>All destinations</Link><Link href="/licensing" className={textLink}>License footage from my walks</Link></div>
      </section>
    </div>
  </>;
}
