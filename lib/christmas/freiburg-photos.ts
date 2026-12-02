import type { GuidePhoto } from '../guides/types';

// Sources and export settings: scripts/prepare-freiburg-guide-photos.cjs
export const freiburgStopPhotos: Record<string, GuidePhoto[]> = {
  "turmstrasse": [
    {
      "src": "/freiburg-christmas-guide/turmstrasse-day.webp",
      "alt": "The Christmas market entrance on Turmstraße during my daytime visit",
      "width": 1600,
      "height": 901,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/turmstrasse-evening.webp",
      "alt": "The illuminated Christmas market arch on my evening visit to Turmstraße",
      "width": 1600,
      "height": 901,
      "year": 2025
    }
  ],
  "rathausplatz": [
    {
      "src": "/freiburg-christmas-guide/rathausplatz-lights.webp",
      "alt": "Christmas stalls and purple-lit trees on my evening visit to Rathausplatz",
      "width": 1600,
      "height": 900,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/rathausplatz-stalls.webp",
      "alt": "Wooden market stalls and Christmas lights on my walk through Rathausplatz",
      "width": 1600,
      "height": 900,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/rathausplatz-evening.webp",
      "alt": "The Christmas market stalls around Rathausplatz after dark",
      "width": 1600,
      "height": 900,
      "year": 2025
    }
  ],
  "franziskanerstrasse": [
    {
      "src": "/freiburg-christmas-guide/franziskanerstrasse-arch.webp",
      "alt": "The Christmas market arch and stalls on my walk along Franziskanerstraße",
      "width": 1600,
      "height": 901,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/franziskanerstrasse-stalls.webp",
      "alt": "Christmas stalls along Franziskanerstraße during my daytime visit",
      "width": 1600,
      "height": 901,
      "year": 2025
    }
  ],
  "munsterplatz": [
    {
      "src": "/freiburg-christmas-guide/munsterplatz-produce.webp",
      "alt": "Produce and flower stalls beside the cathedral on my visit to Münsterplatz",
      "width": 1600,
      "height": 901,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/munsterplatz-market.webp",
      "alt": "Market stalls and the red Historic Merchants’ Hall on my walk through Münsterplatz",
      "width": 1600,
      "height": 901,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/cathedral-evening.webp",
      "alt": "The illuminated cathedral on my evening walk around Münsterplatz",
      "width": 1600,
      "height": 901,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/schwabentor.webp",
      "alt": "The Schwabentor on the Old Town part of my Freiburg walk",
      "width": 901,
      "height": 1600,
      "year": 2025
    },
    {
      "src": "/freiburg-christmas-guide/old-town-street.webp",
      "alt": "Hanging stars above an Old Town street on my Freiburg walk",
      "width": 1600,
      "height": 901,
      "year": 2025
    }
  ],
  "colombipark": [
    {
      "src": "/freiburg-christmas-guide/colombipark-photo-spot.webp",
      "alt": "The Christmas ornament photo spot in front of the Colombischlössle during my visit",
      "width": 901,
      "height": 1600,
      "year": 2025
    }
  ]
};

export const freiburgMarketPhotos = [
  { ...freiburgStopPhotos.rathausplatz[0], caption: 'Rathausplatz after dark' },
  { ...freiburgStopPhotos.munsterplatz[0], caption: 'The daytime Münstermarkt' },
  { ...freiburgStopPhotos.franziskanerstrasse[0], caption: 'Franziskanerstraße' },
  { ...freiburgStopPhotos.turmstrasse[1], caption: 'Turmstraße in the evening' },
];
