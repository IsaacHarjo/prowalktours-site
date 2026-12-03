const fs = require('node:fs');
const sharp = require('sharp');
const root = 'D:/Prowalk Tours Media Library/Christmas Markets/Norway/Oslo/Originals/2025';
const output = 'public/oslo-christmas-guide';
// Resize/crop only. Keep the originals and their SDR colour treatment unchanged.
const selections = [
  ['Oslo Night 190.jpg', 'hero', 'My evening view of the illuminated carousel and Ferris wheel at Spikersuppa', 'Jul i Vinterland after dark', 1920, 1080],
  ['IMG_2351.JPG', 'hero-mobile', 'My view of the Christmas lights and Ferris wheel at Spikersuppa', 'Evening lights at Spikersuppa', 900, 1200],
  ['20251122_112647.jpg', 'parliament', 'The Norwegian Parliament at the start of my Oslo walk', 'Stortinget', 1200, 800],
  ['20251122_112641.jpg', 'market-day', 'My daytime view toward the Ferris wheel at Spikersuppa', 'Spikersuppa in daylight', 1200, 800],
  ['Oslo Night 140.jpg', 'ice-rink', 'Skaters beneath the lights in my evening view of Spikersuppa', 'The rink at Spikersuppa', 1440, 810],
  ['Oslo Night 210.jpg', 'light-tunnel', 'The illuminated arches along my walk through Jul i Vinterland', 'Walk beneath the lights', 1440, 810],
  ['Oslo Night 70.jpg', 'market-stall', 'A stall filled with food and gifts on my evening market walk', 'Inside the market', 1440, 810],
  ['Oslo Night 20.jpg', 'carousel', 'The illuminated carousel and visitors in my evening walk', 'The carousel after dark', 1440, 810],
  ['IMG_2238.JPG', 'national-theatre', 'My view of the National Theatre beside the market', 'Nationaltheatret', 1000, 1333],
  ['IMG_2246.JPG', 'royal-palace', 'My view across the forecourt toward the Royal Palace', 'The Royal Palace', 1200, 1600],
  ['20251122_115124.jpg', 'harbour', 'Boats beside City Hall on my Oslo waterfront walk', 'The harbour beside City Hall', 1440, 960],
  ['IMG_2273.JPG', 'city-hall', 'My view of Oslo City Hall from the waterfront', 'Oslo City Hall', 1000, 1333],
  ['IMG_2284.JPG', 'karl-johans-gate', 'Christmas decorations above Karl Johans gate on my walk', 'Karl Johans gate', 1000, 1333],
];
(async () => {
  fs.mkdirSync(output, { recursive: true });
  const photos = {};
  for (const [file, id, alt, caption, width, height] of selections) {
    const target = `${output}/${id}.webp`;
    await sharp(`${root}/${file}`).rotate().resize(width, height, { fit: id.startsWith('hero') ? 'cover' : 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(target);
    const info = await sharp(target).metadata();
    photos[id] = { src: `/${target.replace('public/', '')}`, alt, caption, width: info.width, height: info.height };
  }
  fs.writeFileSync('lib/christmas/oslo-photos.json', JSON.stringify(photos, null, 2) + '\n');
  fs.writeFileSync('docs/christmas-markets/oslo-photo-sources.json', JSON.stringify({ sourceDirectory: root, selections: selections.map(([file,id])=>({file,output:`${output}/${id}.webp`})) }, null, 2) + '\n');
  console.log(`Prepared ${selections.length} Oslo images`);
})();
