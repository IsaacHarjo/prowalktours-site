import source from './copenhagen-route.json';
import { copenhagenHero, copenhagenMobileHero, copenhagenMarketPhotos } from './copenhagen-photos';
import { copenhagenStopPhotos } from './copenhagen-stop-photos';
import type { MapCoordinate } from '../guides/map-types';
import type { VisitorMapData, VisitorMapStop } from '../guides/visitor-map-types';

// Editorial guide data, not an export of the master tour Sheet.
// Isaac supplied both maps and video URLs, and chose the day route as his
// suggested walk. The daytime video became public on 5 December 2026.
const eveningUrl = 'https://www.youtube.com/watch?v=DlCKK0Pg5FM';
const tourismUrl = 'https://www.visitcopenhagen.com/copenhagen/this-is-copenhagen/seasons/christmas-markets-in-copenhagen';
export const copenhagenGuide = {
  url: 'https://www.prowalktours.com/christmas-markets/copenhagen',
  title: 'Copenhagen Christmas Markets: My Guide & Walking Route | Prowalk Tours',
  description: 'Explore Copenhagen’s Christmas markets with my daytime and evening walks, suggested walking route, 2026 market dates and practical links for your visit.',
  hero: copenhagenHero,
  mobileHero: copenhagenMobileHero,
  personalTake: 'This was my first visit to Copenhagen, so everything was new and interesting to me. One thing that stood out right away was the prices! I hadn’t expected them to be so high. I also noticed how tall people were. I’m 6′3″, and suddenly I didn’t feel quite so tall anymore.',
  sundayVisit: 'When I went back on Sunday, 30 November 2025, it was much, much quieter. I started walking at 2:28 in the afternoon, hoping to film the daytime walk again, but there weren’t many people out or much going on. The whole market area around Kongens Nytorv was closed when I was there. That was my experience that afternoon; check the current opening hours before planning your own Sunday visit.',
  personalTakeMore: 'I filmed the Christmas markets by day and in the evening. For your own visit, I suggest following my daytime route. I’ve included both films here so you can explore the streets in daylight and see them after dark.',
  daytime: { youtubeId: 'hxNiSmiEgDI', url: 'https://www.youtube.com/watch?v=hxNiSmiEgDI', label: 'My Copenhagen Christmas market daytime walk', thumbnail: { src: 'https://i.ytimg.com/vi/hxNiSmiEgDI/hqdefault.jpg', alt: 'Colourful buildings and boats along Nyhavn on the cover of my Copenhagen daytime walk' } },
  evening: { youtubeId: 'DlCKK0Pg5FM', url: eveningUrl, label: 'My Copenhagen Christmas market evening walk', thumbnail: { src: '/copenhagen-christmas-guide/hero.jpg', alt: 'The cover of my Copenhagen Christmas market evening walk, showing City Hall and its Christmas tree' } },
  dayRouteUrl: source.daySourceUrl,
  eveningRouteUrl: source.eveningSourceUrl,
  checkedOn: '2026-12-01',
  updatedOn: '2026-12-05',
  markets: [
    { name: 'Nytorv & Gammeltorv', dates: '6 November–21 December 2026', admission: 'Free entry', text: 'My route visits these neighbouring squares near the beginning and returns to Nytorv at the end. The current organizer lists a Christmas market here for 2026.', href: 'https://julemarked.dk/en/', linkLabel: 'Market dates & visitor information' },
    { name: 'Højbro Plads', dates: '13 November–20 December 2026', admission: 'Free entry', text: 'There is a new market here in 2026, celebrating traditions from Denmark, Greenland and the Faroe Islands. The market you see in my earlier film may look different.', href: 'https://kbhjulemarked.dk/', linkLabel: 'Højbro Plads market information' },
    { name: 'Kongens Nytorv', dates: '13 November–30 December 2026', admission: 'Check skating prices separately', text: 'The city’s 2026 listing describes Winter Wonderland with an ice rink and market stalls. I’ve linked it for this season’s programme and ticket details.', href: 'https://visitorservice.kk.dk/en/events/copenhagen-winter-wonderland', linkLabel: 'Winter Wonderland at Kongens Nytorv' },
    { name: 'Rådhuspladsen', dates: 'Listed from 11 December 2026', admission: 'Free entry', text: 'My daytime walk starts at City Hall Square. The city lists its Christmas market from 11 December; check the calendar for your visit rather than assuming stalls are open throughout the season.', href: 'https://visitorservice.kk.dk/en/events/christmas-market-at-the-city-hall-square', linkLabel: 'City Hall Square event calendar' },
    { name: 'Christmas in Tivoli', dates: '13 November 2026–3 January 2027', admission: 'Paid admission · separate visit', text: 'Tivoli is an optional addition near City Hall Square, outside the walking route I’ve mapped here. Check the date-specific opening hours and choose an entrance ticket or a ticket with rides to suit your plans.', href: 'https://www.tivoli.dk/en/opening-hours-and-seasons/christmas-in-tivoli', linkLabel: 'Tivoli dates, hours & tickets' },
  ],
  planning: [
    { title: 'Getting to the walk', paragraphs: ['My route starts at Rådhuspladsen and ends at nearby Nytorv. You can also join it at Kongens Nytorv, beside the route to Nyhavn.', 'From the airport, the M2 metro toward Vanløse reaches Kongens Nytorv in about 13 minutes. The metro operator says airport-to-centre journeys need a three-zone ticket, bought before boarding. I’ve linked its current travel information below.'], href: 'https://m.dk/en/travel-with-the-metro/city-express-the-easiest-ways-to-travel/', linkLabel: 'Metro routes & airport tickets' },
    { title: 'Daylight, weather & time for stops', paragraphs: ['December has short days, and Copenhagen can be wet and windy. Allow daylight for the streets and waterfront, then stay for the lights if that suits your day. Layers, a weatherproof outer layer and comfortable shoes will help.', 'The distance on my map follows the full filmed path, including detours and return stretches. Allow extra time for food, browsing and indoor breaks; it is not a timed walking itinerary.'], href: 'https://www.visitcopenhagen.com/copenhagen/this-is-copenhagen/seasons/what-to-expect-in-copenhagen-in-december', linkLabel: 'Copenhagen’s official December guide' },
    { title: 'Gløgg, æbleskiver & warm breaks', paragraphs: ['For a couple of Danish Christmas foods to look out for, Visit Copenhagen highlights gløgg, a warm spiced drink, and æbleskiver, round pancake puffs. I’ve linked the tourism guide for more ideas while you plan your stops.'], href: tourismUrl, linkLabel: 'Official Christmas market guide' },
    { title: 'Christmas Eve & changing market hours', paragraphs: ['Copenhagen’s markets do not all share the same dates. Some finish before Christmas, while Tivoli continues into January. Many venues close early or close entirely on 24 December, and hours can vary on 25–26 December.', 'I’ve kept the dates for each market separate and linked the organizers for daily hours. Check those pages shortly before your visit, especially if you plan to travel over Christmas.'], href: 'https://visitorservice.kk.dk/en/events/christmas-events', linkLabel: 'Official Christmas events calendar' },
  ],
} as const;

// Market pins and evening timestamps are from Isaac's evening placemarks.
// Additional photo stops use original photo GPS, checked against the day line.
// The complete suggested line is the unaltered 210-point day map.
// Stops are ordered by the daytime route; the final Nytorv stop is its endpoint.
function eveningStop(id: string, name: string, placemarkName: string, text: string, category: VisitorMapStop['category'] = 'market'): VisitorMapStop {
  const pin = source.eveningStops.find(stop => stop.name === placemarkName);
  if (!pin) throw new Error(`Missing Copenhagen map placemark: ${placemarkName}`);
  const time = placemarkName.split(' ')[0];
  const seconds = time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
  return { id, name, shortName: name, category, icon: category === 'market' ? 'market' : 'landmark',
    coordinates: pin.coordinates as MapCoordinate, text,
    watch: [{ label: `Evening walk · ${time}`, href: `${eveningUrl}&t=${seconds}s` }],
  };
}

const routeStops: VisitorMapStop[] = [
  { ...eveningStop('city-hall', 'Rådhuspladsen', '1:40:18 Rådhuspladsen', 'Start where my daytime route begins, at City Hall Square. I return to the square near the end of my evening walk, so you can also see it after dark. Check the current market dates below before planning a stall visit.', 'photo'), coordinates: source.dayRoute[0] as MapCoordinate, icon: 'start' },
  eveningStop('nytorv', 'Nytorv & Gammeltorv', '0:52 Nytorv Christmas Market', 'From City Hall Square, follow my route along Frederiksberggade to the two neighbouring squares. My evening map labels stalls here as Nytorv and Hans Christian Andersen markets; the current organizer’s information covers Nytorv and Gammeltorv together.'),
  eveningStop('hojbro-plads', 'Højbro Plads', '21:48 Højbro Plads Christmas Market', 'Continue through the centre to Højbro Plads. You can see the earlier market in my evening walk. For a visit in 2026, use the new organizer’s dates below.'),
  { id: 'nikolaj-plads', name: 'Nikolaj Plads', shortName: 'Nikolaj Plads', category: 'photo', icon: 'camera', coordinates: [12.5810111, 55.6787944], text: 'Between Højbro Plads and Kongens Nytorv, my daytime route passes Nikolaj Plads. My photos show the brick tower and the outdoor tables beside it.' },
  eveningStop('kongens-nytorv', 'Kongens Nytorv', '38:27 Kongens Nytorv Christmas Market', 'My daytime route continues to Kongens Nytorv before heading toward the waterfront. This square also offers a convenient place to join the walk from the metro.'),
  eveningStop('nyhavn', 'Nyhavn waterfront', '53:09 Nyhavn Christmas Market', 'Follow my mapped route along the Nyhavn waterfront and back into the centre. The evening link shows the market I filmed here; I have not confirmed a separate Nyhavn market schedule for 2026.', 'photo'),
  { id: 'pistolstraede', name: 'Pistolstræde Courtyard', shortName: 'Pistolstræde', category: 'photo', icon: 'camera', coordinates: [12.5823556, 55.6808361], text: 'On the return through the centre, my route reaches Pistolstræde. I photographed the cobbled courtyard, colourful walls and half-timbered buildings here.' },
  { id: 'grabrodretorv', name: 'Gråbrødretorv', shortName: 'Gråbrødretorv', category: 'photo', icon: 'camera', coordinates: [12.5757028, 55.6798806], text: 'Before returning to Nytorv, my daytime route passes Gråbrødretorv. My photos show the square in daylight and with its surrounding windows and tables lit up after dark.' },
  { ...eveningStop('return-nytorv', 'Return to Nytorv', '1:31:14 Nytorv Christmas Market', 'After the waterfront, my daytime route loops back through the city centre and finishes at Nytorv. Follow the full map for those return streets, or finish your visit at an earlier stop if that suits you.', 'photo'), coordinates: source.dayRoute[source.dayRoute.length - 1] as MapCoordinate },
];

// Matched to Isaac's published chapter list for hxNiSmiEgDI, checked 5 December
// 2026. The combined Nytorv/Gammeltorv pin covers two chapters; the final Nytorv
// pin uses the return visit, not the first market chapter. No inferred timings.
const daytimeStopChapters: Record<string, { time: string; place?: string }[]> = {
  'city-hall': [{ time: '0:52' }],
  nytorv: [{ time: '7:18', place: 'Nytorv' }, { time: '20:49', place: 'Gammeltorv' }],
  'hojbro-plads': [{ time: '41:06' }],
  'nikolaj-plads': [{ time: '58:04' }],
  'kongens-nytorv': [{ time: '1:05:59' }],
  nyhavn: [{ time: '1:20:17' }],
  pistolstraede: [{ time: '1:59:33' }],
  grabrodretorv: [{ time: '2:21:46' }],
  'return-nytorv': [{ time: '2:28:54' }],
};

export const copenhagenStops: VisitorMapStop[] = routeStops.map(stop => ({
  ...stop,
  watch: [
    ...(daytimeStopChapters[stop.id] ?? []).map(({ time, place }) => ({
      label: `Daytime walk · ${place ? `${place} · ` : ''}${time}`,
      href: `${copenhagenGuide.daytime.url}&t=${time.split(':').reduce((total, part) => total * 60 + Number(part), 0)}s`,
    })),
    ...(stop.watch ?? []),
  ],
}));

const leadingPhotoIndexes: Record<string, number> = { 'city-hall': 4, nytorv: 0, 'hojbro-plads': 1, 'kongens-nytorv': 2, nyhavn: 3 };
function stopPhotos(id: string) {
  const leadingPhoto = copenhagenMarketPhotos[leadingPhotoIndexes[id]];
  return [...(leadingPhoto ? [leadingPhoto] : []), ...(copenhagenStopPhotos[id] ?? [])];
}

export const copenhagenVisitorMap: VisitorMapData = {
  city: 'Copenhagen', sourceUrl: source.daySourceUrl, importedOn: source.importedOn,
  route: source.dayRoute as MapCoordinate[], routeKind: 'suggested',
  routeLabel: 'My suggested daytime route', routeTitle: 'Follow my daytime walk',
  routeDistanceNote: 'Includes detours and return streets', stationApproach: [],
  defaultToItinerary: true, stops: copenhagenStops.map(stop => ({ ...stop, photos: stopPhotos(stop.id) })),
  optionalRoutes: [{ id: 'evening-route', label: 'My evening filming route', coordinates: source.eveningSegments.flat() as MapCoordinate[], segments: source.eveningSegments as MapCoordinate[][] }],
  itinerary: { title: 'Main stops on my suggested walk', introduction: 'Follow my daytime route from City Hall Square to the markets and waterfront, then back to Nytorv. Each stop links to its moment in my daytime walk, with evening links where I filmed the same places after dark.', steps: copenhagenStops.map((stop, index) => ({ stopId: stop.id, title: stop.name, label: index === 0 ? 'Start' : index === copenhagenStops.length - 1 ? 'Finish' : 'Along the way', text: stop.text })) },
};
