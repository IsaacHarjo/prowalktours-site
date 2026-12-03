const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
// Keep one-off QR tools outside the site's production dependencies.
// npm install --prefix tmp/qr-tools --no-save qrcode jsqr
// node scripts/create-oslo-guide-qr.cjs tmp/qr-tools
const qrRequire = createRequire(path.resolve(process.argv[2] || 'tmp/qr-tools', 'package.json'));
const QRCode = qrRequire('qrcode');
const jsQR = qrRequire('jsqr');
const sharp = require('sharp');
const url = 'https://www.prowalktours.com/christmas-markets/oslo';
const folder = 'docs/christmas-markets';
(async () => {
  fs.mkdirSync(folder, { recursive: true });
  const options = { errorCorrectionLevel: 'Q', margin: 4, scale: 48, color: { dark: '#000000ff', light: '#ffffffff' } };
  const png = `${folder}/oslo-guide-qr.png`;
  await QRCode.toFile(png, url, options);
  fs.writeFileSync(`${folder}/oslo-guide-qr.svg`, await QRCode.toString(url, { ...options, type: 'svg' }));
  for (const width of [undefined, 512, 256]) {
    let source = sharp(png);
    if (width) source = source.resize(width, width);
    const { data, info } = await source.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height);
    if (decoded?.data !== url) throw new Error(`QR failed decoding at ${info.width}px`);
    console.log(`Verified ${info.width} × ${info.height} QR: ${decoded.data}`);
  }
})();
