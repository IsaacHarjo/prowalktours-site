// Web-size exports from Isaac's photo library. Originals stay unchanged.
// Only orientation, resize/crop and WebP compression; no grading or tone mapping.
const sharp = require('sharp');
const path = require('node:path');
const fs = require('node:fs');
const library = 'D:/Prowalk Tours Media Library/Christmas Markets/Denmark/Copenhagen/Originals/2025';
const output = 'public/copenhagen-christmas-guide';
const photos = [
  { source: '20251201_170243.jpg', name: 'city-hall-hero', width: 1920, height: 1080 },
  { source: '20251201_170243.jpg', name: 'city-hall-hero-mobile', width: 900, height: 1200 },
  { source: 'IMG_2819.JPG', name: 'nytorv-market', width: 1600, height: 900 },
  { source: '20251130_153907.jpg', name: 'hojbro-plads-market', width: 1600, height: 900 },
  { source: '20251128_202916.jpg', name: 'kongens-nytorv-lights', width: 1600, height: 900 },
  { source: '20251130_160153.jpg', name: 'nyhavn-waterfront', width: 1600, height: 900 },
  { source: '20251130_165707.jpg', name: 'city-hall-christmas-tree', width: 1600, height: 900 },
];
(async () => {
  fs.mkdirSync(output, { recursive: true });
  for (const photo of photos) {
    const file = path.join(output, `${photo.name}.webp`);
    // Some phone JPEGs contain non-standard SOS markers but decode correctly.
    const result = await sharp(path.join(library, photo.source), { failOn: 'none' }).rotate()
      .resize(photo.width, photo.height, { fit: 'cover', position: photo.position ?? 'centre' })
      .webp({ quality: 78 }).toFile(file);
    console.log(`${file}: ${result.width}×${result.height}, ${Math.round(result.size/1024)} KB`);
  }
})();
