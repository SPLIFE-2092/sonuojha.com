import sharp from 'sharp';
import path from 'node:path';

const SRC = 'C:/Users/sonuo/.gemini/antigravity/brain/b7e81dcc-42eb-40e2-b48c-92c909febae1/.user_uploaded/media_1797967539881_928e16db.png';
const OUT_DIR = path.resolve('public');

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

// Crop top 74% to isolate the "Sonu Ojha" script without the bottom tagline
const cropH = Math.floor(info.height * 0.74);

function makeTinted(rT, gT, bT) {
  const out = Buffer.alloc(info.width * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      // White background -> transparent; darker maroon strokes -> opaque
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const alpha = lum > 0.92 ? 0 : Math.min(255, Math.round((1 - lum) * 320));
      out[idx] = rT;
      out[idx + 1] = gT;
      out[idx + 2] = bT;
      out[idx + 3] = alpha;
    }
  }
  return out;
}

// Maroon #7B2D26 = (123, 45, 38)
await sharp(makeTinted(123, 45, 38), { raw: { width: info.width, height: cropH, channels: 4 } })
  .trim()
  .png()
  .toFile(path.join(OUT_DIR, 'logo-signature-maroon.png'));

// Cream #FAF7F2 = (250, 247, 242)
await sharp(makeTinted(250, 247, 242), { raw: { width: info.width, height: cropH, channels: 4 } })
  .trim()
  .png()
  .toFile(path.join(OUT_DIR, 'logo-signature-cream.png'));

console.log('OK generated logo-signature-maroon.png & logo-signature-cream.png');
