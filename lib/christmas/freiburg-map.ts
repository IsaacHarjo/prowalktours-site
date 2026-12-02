import type { MapCoordinate } from '../guides/map-types';
import type { VisitorMapData, VisitorMapStop } from '../guides/visitor-map-types';
import { freiburgGuide } from './freiburg';
import { freiburgStopPhotos } from './freiburg-photos';
import source from './freiburg-route.json';

// Route and endpoints: Isaac's original My Maps KML, imported 2 December 2026.
// Intermediate photo locations: original JPEG GPS. Kartoffelmarkt: Mapbox
// street geocode (7.850771, 47.996764), marked approximate rather than a stall pin.
const locations: Pick<VisitorMapStop, 'id' | 'coordinates' | 'category' | 'icon' | 'approximateLocation'>[] = [
  { id: 'turmstrasse', coordinates: source.route[0] as MapCoordinate, category: 'market', icon: 'start' },
  { id: 'rathausplatz', coordinates: [7.8491934, 47.9959425], category: 'market', icon: 'market' },
  { id: 'franziskanerstrasse', coordinates: [7.8494533, 47.9964738], category: 'market', icon: 'market' },
  { id: 'kartoffelmarkt', coordinates: [7.850771, 47.996764], category: 'market', icon: 'market', approximateLocation: true },
  { id: 'munsterplatz', coordinates: [7.851969, 47.9958297], category: 'photo', icon: 'landmark' },
  { id: 'colombipark', coordinates: source.route[source.route.length - 1] as MapCoordinate, category: 'market', icon: 'market' },
];

export const freiburgStops: VisitorMapStop[] = freiburgGuide.stops.map((stop, index) => ({
  ...locations[index], name: stop.name, shortName: stop.name, text: stop.text,
  photos: freiburgStopPhotos[locations[index].id] ?? [],
}));

export const freiburgVisitorMap: VisitorMapData = {
  city: 'Freiburg', sourceUrl: freiburgGuide.filmedRouteUrl, importedOn: source.importedOn,
  route: source.route as MapCoordinate[], routeKind: 'filmed', routeLabel: 'My filmed route',
  routeTitle: 'Follow my Freiburg walk', routeDistanceNote: 'Includes detours and return streets',
  stationApproach: [], defaultToItinerary: true, stops: freiburgStops,
  itinerary: {
    title: 'Main stops on my Freiburg walk',
    introduction: 'Follow my filmed route from Turmstraße through the market squares and Old Town, then back through the market streets to Colombipark.',
    steps: freiburgStops.map((stop, index) => ({ stopId: stop.id, title: stop.name, label: index === 0 ? 'Start' : index === freiburgStops.length - 1 ? 'Finish' : 'Along the way', text: stop.text })),
  },
};
