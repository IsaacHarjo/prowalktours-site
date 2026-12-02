// Curated photos from Isaac's stop folders. Originals are read-only.
// Export without color changes; retain the full composition for enlargement.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = 'D:/Prowalk Tours Media Library/Christmas Markets/Denmark/Copenhagen/Originals/2025';
const output = 'public/copenhagen-christmas-guide/stops';
const selections = [
  ['city-hall', 'Radhuspladsen', [
    ['tree-and-square', '20251130_165435.jpg', 'The illuminated Christmas tree and people in City Hall Square during my visit'],
    ['fountain-and-city-hall', '20251130_165623.jpg', 'The fountain, Christmas tree and City Hall on my evening visit'],
  ]],
  ['nytorv', 'Nytorv & Gammeltorv', [
    ['pottery-stall', 'IMG_2659.JPG', 'Decorated bowls and dishes at a stall during my visit to Nytorv'],
    ['christmas-ornaments', 'IMG_2857.JPG', 'Christmas ornaments hanging at a stall during my Nytorv visit'],
  ]],
  ['return-nytorv', 'Nytorv & Gammeltorv', [
    ['market-christmas-tree', 'IMG_2826.JPG', 'The decorated Christmas tree above the stalls during my Nytorv visit'],
    ['illuminated-bear', '20251128_190822.jpg', 'A bear-shaped light display on my evening visit to Nytorv'],
    ['cheese-stall', 'IMG_2854.JPG', 'Wheels of cheese on display at a market stall during my Nytorv visit'],
  ]],
  ['hojbro-plads', 'Hojbro Plads', [
    ['evening-lights', '20251128_201504.jpg', 'The brightly lit tree and market stalls on my evening visit to Højbro Plads'],
    ['food-stall', '20251128_201307.jpg', 'Food cooking at a market stall during my visit to Højbro Plads'],
  ]],
  ['kongens-nytorv', 'Kongens Nytorv', [
    ['ice-rink', '20251130_155745.jpg', 'People skating at the Kongens Nytorv ice rink during my Copenhagen visit'],
    ['market-stalls', 'IMG_2746.JPG', 'Visitors gathered beside the market stalls during my visit to Kongens Nytorv'],
  ]],
  ['nyhavn', 'Nyhavn Waterfront', [
    ['evening-waterfront', '20251128_204052.jpg', 'Boats and waterfront lights reflected in the canal on my evening visit to Nyhavn'],
    ['christmas-trees', 'IMG_2790.JPG', 'Christmas trees in a wooden cart beside the Nyhavn waterfront during my visit'],
  ]],
  ['nikolaj-plads', 'Nikolaj Plads', [
    ['tower', 'IMG_2722.JPG', 'The brick tower rising above Nikolaj Plads during my walk'],
    ['square', 'IMG_2724.JPG', 'Outdoor tables beside the brick building on my visit to Nikolaj Plads'],
  ]],
  ['pistolstraede', 'Pistolstræde Courtyard', [
    ['half-timbered-buildings', 'IMG_2807.JPG', 'Colourful walls and half-timbered buildings in Pistolstræde on my walk'],
    ['courtyard', 'IMG_2808.JPG', 'A planter and cobbled courtyard in Pistolstræde during my visit'],
  ]],
  ['grabrodretorv', 'Gråbrødretorv Public Square', [
    ['daytime-square', 'IMG_2814.JPG', 'Colourful buildings and a bare tree around Gråbrødretorv during my daytime walk'],
    ['blue-hour-tables', '20251130_163213.jpg', 'Outdoor tables and lights around Gråbrødretorv during my visit at dusk'],
    ['evening-facades', '20251128_210237.jpg', 'Lit windows and colourful façades around Gråbrødretorv on my evening visit'],
  ]],
];
(async () => {
  fs.mkdirSync(output, { recursive: true });
  const groups = {};
  for (const [id, folder, photos] of selections) {
    groups[id] = [];
    for (const [slug, source, alt] of photos) {
      const name = `${id}-${slug}.webp`;
      const result = await sharp(path.join(root, folder, source), { failOn: 'none' }).rotate()
        .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 78 }).toFile(path.join(output, name));
      groups[id].push({ src: `/copenhagen-christmas-guide/stops/${name}`, alt, width: result.width, height: result.height, year: 2025 });
      console.log(`${name}: ${result.width} x ${result.height}, ${Math.round(result.size / 1024)} KB`);
    }
  }
  fs.writeFileSync('lib/christmas/copenhagen-stop-photos.ts',
    "import type { GuidePhoto } from '../guides/types';\n\n// Curated source folders and export settings: scripts/prepare-copenhagen-stop-photos.cjs\nexport const copenhagenStopPhotos: Record<string, GuidePhoto[]> = " + JSON.stringify(groups, null, 2) + ';\n');
})().catch(error => { console.error(error); process.exitCode = 1; });
