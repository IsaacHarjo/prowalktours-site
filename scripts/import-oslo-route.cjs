const fs = require('node:fs');
const path = 'docs/christmas-markets/routes/oslo-day.kml';
const kml = fs.readFileSync(path, 'utf8');
const lines = [...kml.matchAll(/<LineString>[\s\S]*?<coordinates>([\s\S]*?)<\/coordinates>[\s\S]*?<\/LineString>/g)];
if (lines.length !== 1) throw new Error('Expected one Oslo day route; review map layers before import.');
const coordinates = lines[0][1].trim().split(/\s+/).map(s => s.split(',').slice(0,2).map(Number));
if (coordinates.some(([lng,lat]) => !Number.isFinite(lng) || !Number.isFinite(lat) || lng < 10.70 || lng > 10.77 || lat < 59.89 || lat > 59.94)) throw new Error('Invalid Oslo route coordinate');
fs.writeFileSync('lib/christmas/oslo-route.json', JSON.stringify({sourceUrl:'https://www.google.com/maps/d/viewer?mid=1rvYhK1MjaGil7QW_xCBsIcLrWoxax-E', importedOn:'2026-12-03', coordinates}, null, 2) + '\n');
console.log(`Imported all ${coordinates.length} route points without simplifying`);
