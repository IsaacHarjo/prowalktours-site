import route from './oslo-route.json';
import photos from './oslo-photos.json';
import type { MapCoordinate } from '../guides/map-types';
import type { VisitorMapData, VisitorMapStop } from '../guides/visitor-map-types';

// Editorial guide records, independent of the master tour Sheet.
// Personal copy is limited to the owner's supplied filming notes and titles.
export const osloGuide = {
  url: 'https://www.prowalktours.com/christmas-markets/oslo',
  title: 'Oslo Christmas Markets: My Guide & Walking Route | Prowalk Tours',
  description: 'Explore Oslo’s Jul i Vinterland at Spikersuppa with my daytime route, evening walking video, market photos and practical information for your visit.',
  checkedOn: '2026-12-03',
  hero: photos.hero,
  mobileHero: photos['hero-mobile'],
  personalTake: 'My sister and I walked around Oslo for a while, stopped for a coffee, then started filming at the market around 1 pm. Jul i Vinterland at Spikersuppa is a pretty small market, and it’s the only Oslo Christmas market I filmed.',
  personalTakeMore: 'I filmed for about 90 minutes, then we went for another coffee and waited a bit before starting the evening walk. That walk took about 55 minutes. You can watch it below while I finish editing the daytime video.',
  visitNotes: {
    timing: 'My daytime filming took about 90 minutes and my evening walk about 55 minutes, with time for coffee and a wait between the two. The market itself is small; my suggested daytime route also takes in the palace and harbour. Leave room for your own browsing, food and breaks.',
    parking: 'Parking cost me $65 on this visit! That was my parking bill, so check the price for your own stay before leaving the car. I’ve linked the nearby Nationaltheatret station below if you’re planning to arrive by train or metro.',
  },
  dayRouteUrl: route.sourceUrl,
  evening: { youtubeId: 'HHhvnmA-KXY', url: 'https://www.youtube.com/watch?v=HHhvnmA-KXY', label: 'My Oslo Christmas market evening walk', thumbnail: photos.hero },
  market: {
    name: 'Jul i Vinterland · Spikersuppa',
    dates: '7 November 2026–3 January 2027',
    hoursUrl: 'https://www.julivinterland.no/info/hva-er-apningstidene-pa-jul-i-vinterland',
    hours: [
      { label: 'Monday–Thursday', value: '12:00–20:00' },
      { label: 'Friday', value: '12:00–21:00' },
      { label: 'Saturday', value: '10:00–21:00' },
      { label: 'Sunday', value: '10:00–20:00' },
    ],
    holidays: [
      { label: '21–22 December', value: '11:00–21:00' },
      { label: '23 December', value: '11:00–18:00' },
      { label: '24 December', value: 'Closed' },
      { label: '25–30 December', value: '11:00–20:00' },
      { label: '31 December', value: '11:00–18:00' },
      { label: '1–2 January 2027', value: '12:00–20:00' },
      { label: '3 January 2027', value: '12:00–18:00' },
    ],
  },
  planning: [
    { title: 'Getting to the walk', text: 'My route starts beside Stortinget, the Norwegian Parliament. Nationaltheatret station is another useful place to join the walk, near the theatre and the western end of the market. The station serves trains and all Oslo metro lines.', href: 'https://www.visitoslo.com/misc/nationaltheatret-train-station', linkLabel: 'Nationaltheatret station information' },
    { title: 'Arriving from Oslo Airport', text: 'Oslo Airport has both regular trains and the Flytoget Airport Express. Check the destination and ticket conditions for your chosen service; Nationaltheatret and Oslo Central Station are useful arrival points for this walk.', href: 'https://www.avinor.no/en/airport/oslo/info/public-transportation/', linkLabel: 'Airport transport options' },
    { title: 'Food, gifts & a warm drink', text: 'My photos show food stalls, gifts and the market’s illuminated carousel. For this season’s selection, I’ve linked the organizer’s stall directory, including Julenissens Gløgghus and its gløgg and hot chocolate.', href: 'https://www.julivinterland.no/utstillere', linkLabel: 'Browse this season’s stalls' },
    { title: 'More Oslo Christmas markets', text: 'I only filmed the market at Spikersuppa. If you want to add other markets to your trip, Visit Norway lists options around Oslo, including the Christmas fair at Norsk Folkemuseum. These are separate visits with their own dates.', href: 'https://www.visitnorway.com/typically-norwegian/christmas/some-of-norways-best-christmas-markets/', linkLabel: 'Visit Norway’s Christmas market guide' },
  ],
};

export const osloMarketPhotos = [photos['market-day'], photos['ice-rink'], photos.carousel, photos['light-tunnel'], photos['market-stall']];

// Viewing positions selected on the user's unaltered route, not building entrances.
// The source map has only Start/End pins; intermediate positions are approximate.
const stop = (id: string, name: string, index: number, text: string, photo: keyof typeof photos, market = false): VisitorMapStop => ({
  id, name, shortName: name, coordinates: route.coordinates[index] as MapCoordinate,
  category: market ? 'market' : 'photo', icon: market ? 'market' : 'landmark',
  approximateLocation: true, text, photos: [photos[photo]],
});
export const osloStops: VisitorMapStop[] = [
  { ...stop('parliament', 'Stortinget · Norwegian Parliament', 0, 'I start beside the Norwegian Parliament, then head west into Jul i Vinterland at Spikersuppa.', 'parliament'), icon: 'start', approximateLocation: false },
  { ...stop('spikersuppa', 'Jul i Vinterland · Spikersuppa', 18, 'This is the Christmas market I filmed in Oslo. My route explores the stalls and the area around the rink before continuing toward the National Theatre.', 'market-day', true), photos: osloMarketPhotos },
  stop('theatre', 'Nationaltheatret · National Theatre', 37, 'My walk passes the National Theatre on the way out of the market, then follows the route toward Palace Park.', 'national-theatre'),
  stop('palace', 'Slottsparken & the Royal Palace', 50, 'I continue through Palace Park to the Royal Palace, then turn back toward the National Theatre and the waterfront. This is an outdoor stop on my route.', 'royal-palace'),
  stop('waterfront', 'Rådhusplassen · City Hall waterfront', 75, 'After passing Olav Vs plass and the Nobel Peace Center, my route reaches the harbour beside City Hall. The mapped walk includes the short turns along the waterfront.', 'harbour'),
  stop('city-hall', 'Fridtjof Nansens plass · City Hall', 115, 'I return around City Hall toward Fridtjof Nansens plass, then make my way back to the market area.', 'city-hall'),
  { ...stop('karl-johan', 'Karl Johans gate', 140, 'My route returns through Spikersuppa and finishes farther east on Karl Johans gate, Oslo’s main street.', 'karl-johans-gate'), approximateLocation: false },
];

export const osloVisitorMap: VisitorMapData = {
  city: 'Oslo', sourceUrl: route.sourceUrl, importedOn: route.importedOn,
  route: route.coordinates as MapCoordinate[], stationApproach: [],
  routeKind: 'suggested', routeLabel: 'My suggested daytime route', routeTitle: 'Follow my daytime walk',
  routeDistanceNote: 'Includes market loops and waterfront detours',
  defaultToItinerary: true, descriptionBeforeMedia: true, stops: osloStops,
  itinerary: {
    title: 'From Spikersuppa to the palace & harbour',
    introduction: 'Follow the full route from my daytime map. The stops highlight places along the way; intermediate pins mark approximate viewing positions.',
    steps: osloStops.map((s, i) => ({ stopId: s.id, title: s.name, label: i === 0 ? 'Start' : i === osloStops.length - 1 ? 'Finish' : 'Along the way', text: s.text })),
  },
};
