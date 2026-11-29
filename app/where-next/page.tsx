import Image from "next/image";
import Link from "next/link";
import PageJsonLd from "../../components/PageJsonLd";
import { upcomingTrip } from "../../data/upcoming-trip";
import { pageMetadata } from "../../lib/seo/pageMetadata";
import UpcomingTripForm from "./UpcomingTripForm";

const title = "Where I’m Going Next";
export const metadata = pageMetadata(
  title,
  "See where I’m planning to walk next. Check my trip dates, suggest a local spot, or invite me to film during my visit.",
  "/where-next",
);

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", timeZone: "UTC",
});
const dayFormatter = new Intl.DateTimeFormat("en-US", { day: "numeric", timeZone: "UTC" });

export default function WhereNextPage() {
  return (
    <div className="bg-[#fcfaf7] text-[#25382f]">
      <PageJsonLd title={title} pathname="/where-next" />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-10 pt-10 sm:px-8 sm:pt-14 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12 lg:px-10 lg:pb-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#526b5b]">My next walks · {upcomingTrip.label}</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl">Where I’m<br className="hidden sm:block" /> Going Next</h1>
          <p className="mt-5 text-lg font-semibold text-[#176347]">{upcomingTrip.destinations}</p>
          <p className="mt-4 max-w-xl text-base leading-7 text-[#526359] sm:text-lg sm:leading-8">{upcomingTrip.introduction}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#trip-form" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#245c49] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#193f33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#245c49]">Suggest a spot or invite me</a>
            <a href="#trip-dates" className="inline-flex min-h-12 items-center text-base font-semibold underline decoration-[#b2c4b7] underline-offset-4 hover:decoration-current">See my trip dates</a>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e6e7de] md:aspect-[4/4.3] lg:aspect-square">
            <Image
              src="/images/about/rs4-mini/filming-in-colmar.jpg"
              alt="Holding my camera and gimbal beside the canal in Colmar"
              fill
              priority
              sizes="(min-width: 1280px) 470px, (min-width: 768px) 40vw, 448px"
              className="object-cover object-[center_25%]"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-6 text-[#526359]">Behind the camera on a previous walk in Colmar.</figcaption>
        </figure>
      </section>

      <div className="border-t border-[#dce3da] bg-[#f0f3ed]">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-10 sm:px-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-10 lg:py-14">
          <section id="trip-dates" aria-labelledby="trip-dates-heading" className="scroll-mt-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#526b5b]">My planned stops</p>
            <h2 id="trip-dates-heading" className="mt-3 text-3xl font-semibold tracking-tight">{upcomingTrip.label}</h2>
            <p className="mt-3 max-w-md text-base leading-7 text-[#526359]">These are my planned visits, including travel days. Dates may change as I work out each walk.</p>
            <ol className="mt-6 divide-y divide-[#d4ddd2] border-y border-[#d4ddd2]">
              {upcomingTrip.stops.map((stop) => (
                <li key={stop.city} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{stop.city}</h3>
                    <p className="mt-1 text-sm text-[#526359]">{stop.country}</p>
                  </div>
                  <p className="shrink-0 rounded-full border border-[#d4ddd2] bg-white/70 px-4 py-2 text-base font-semibold tabular-nums">
                    <time dateTime={stop.startDate}>{dateFormatter.format(new Date(stop.startDate))}</time>
                    {stop.startDate !== stop.endDate && <>–<time dateTime={stop.endDate}>{stop.startDate.slice(0, 7) === stop.endDate.slice(0, 7) ? dayFormatter.format(new Date(stop.endDate)) : dateFormatter.format(new Date(stop.endDate))}</time></>}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-l-2 border-[#8fa88e] pl-5">
              <h3 className="text-lg font-semibold">Have a local connection?</h3>
              <p className="mt-2 text-base leading-7 text-[#526359]">If you run a local business, guide walks, or work with a tourism office, tell me what you have in mind. An interesting place, a useful introduction, or access to somewhere I could film is a good starting point.</p>
              <Link href="/press" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-[#176347] underline underline-offset-4">More about working with me</Link>
            </div>
          </section>

          <section id="trip-form" aria-labelledby="trip-form-heading" tabIndex={-1} className="scroll-mt-24 rounded-2xl border border-[#dce3da] bg-white p-5 shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-[#245c49] sm:p-7 lg:p-8">
            <h2 id="trip-form-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Have a spot in mind?</h2>
            <p className="mt-3 text-base leading-7 text-[#526359]">A street, a viewpoint, a local event—or an invitation to film. Send me a note here.</p>
            <UpcomingTripForm tripLabel={upcomingTrip.label} cities={upcomingTrip.stops.map((stop) => stop.city)} />
          </section>
        </div>
      </div>
      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
        <p className="max-w-2xl text-base leading-7 text-[#526359]">I can’t promise to visit every suggestion. If we arrange something together, I’ll confirm the details privately.</p>
        <Link href="/search" className="inline-flex min-h-11 shrink-0 items-center text-base font-semibold text-[#176347] underline underline-offset-4">Explore my walks so far</Link>
      </section>
    </div>
  );
}
