// Web-size copies of Isaac's originals. Preserve composition; no color grading.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const library = 'D:/Prowalk Tours Media Library/Christmas Markets/Germany/Freiburg/Originals/2025';
const output = 'public/freiburg-christmas-guide';
const selections = [
  ['turmstrasse', '20251216_154138.jpg', 'turmstrasse-day', 'The Christmas market entrance on Turmstraße during my daytime visit'],
  ['turmstrasse', '20251216_191049.jpg', 'turmstrasse-evening', 'The illuminated Christmas market arch on my evening visit to Turmstraße'],
  ['rathausplatz', 'IKE02143.JPG', 'rathausplatz-lights', 'Christmas stalls and purple-lit trees on my evening visit to Rathausplatz'],
  ['rathausplatz', 'IKE02136.JPG', 'rathausplatz-stalls', 'Wooden market stalls and Christmas lights on my walk through Rathausplatz'],
  ['rathausplatz', 'IKE02140.JPG', 'rathausplatz-evening', 'The Christmas market stalls around Rathausplatz after dark'],
  ['franziskanerstrasse', '20251216_135621.jpg', 'franziskanerstrasse-arch', 'The Christmas market arch and stalls on my walk along Franziskanerstraße'],
  ['franziskanerstrasse', '20251216_114601.jpg', 'franziskanerstrasse-stalls', 'Christmas stalls along Franziskanerstraße during my daytime visit'],
  ['munsterplatz', '20251216_124646.jpg', 'munsterplatz-produce', 'Produce and flower stalls beside the cathedral on my visit to Münsterplatz'],
  ['munsterplatz', '20251216_115259.jpg', 'munsterplatz-market', 'Market stalls and the red Historic Merchants’ Hall on my walk through Münsterplatz'],
  ['munsterplatz', '20251216_173249.jpg', 'cathedral-evening', 'The illuminated cathedral on my evening walk around Münsterplatz'],
  ['munsterplatz', '20251216_134308.jpg', 'schwabentor', 'The Schwabentor on the Old Town part of my Freiburg walk'],
  ['munsterplatz', '20251216_134614.jpg', 'old-town-street', 'Hanging stars above an Old Town street on my Freiburg walk'],
  ['colombipark', '20251216_113327.jpg', 'colombipark-photo-spot', 'The Christmas ornament photo spot in front of the Colombischlössle during my visit'],
];
(async () => {
  fs.mkdirSync(output, { recursive: true });
  const galleries = {};
  for (const [stop, source, name, alt] of selections) {
    const result = await sharp(path.join(library, source)).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${output}/${name}.webp`);
    (galleries[stop] ??= []).push({ src: `/freiburg-christmas-guide/${name}.webp`, alt, width: result.width, height: result.height, year: 2025 });
  }
  await sharp(path.join(library, 'IKE02143.JPG')).rotate().resize(1920, 1080, { fit: 'cover' }).webp({ quality: 82 }).toFile(`${output}/hero.webp`);
  fs.writeFileSync('lib/christmas/freiburg-photos.ts', `import type { GuidePhoto } from '../guides/types';\n\n// Sources and export settings: scripts/prepare-freiburg-guide-photos.cjs\nexport const freiburgStopPhotos: Record<string, GuidePhoto[]> = ${JSON.stringify(galleries, null, 2)};\n\nexport const freiburgMarketPhotos = [\n  { ...freiburgStopPhotos.rathausplatz[0], caption: 'Rathausplatz after dark' },\n  { ...freiburgStopPhotos.munsterplatz[0], caption: 'The daytime Münstermarkt' },\n  { ...freiburgStopPhotos.franziskanerstrasse[0], caption: 'Franziskanerstraße' },\n  { ...freiburgStopPhotos.turmstrasse[1], caption: 'Turmstraße in the evening' },\n];\n`);
  console.log(`Exported ${selections.length} gallery photos and hero.`);
})();
