import fs from 'node:fs/promises';
import sharp from 'sharp';

// Original scene sources stay in assets-raw; optimized derivatives are served locally.
const jobs = [
  { raw: 'home-hero-golden-hour-glass-house.png', name: 'home-hero-golden-hour-glass-house', width: 2400, height: 1500 },
  { raw: 'process-golden-hour-stairs.png', name: 'process-golden-hour-stairs', width: 2400, height: 1600 },
];
await fs.mkdir('public/images', { recursive: true });
const placeholders = {};
for (const job of jobs) {
  const source = `assets-raw/${job.raw}`;
  try { await fs.access(source); } catch { console.log(`Not supplied: ${source}`); continue; }
  for (const [suffix, width, height] of [['2400', job.width, job.height], ['mobile', 1200, 1500], ['tile', 1200, 900]]) {
    const base = sharp(source).resize(width, height, { fit: 'cover', position: suffix === 'mobile' ? 'right' : 'centre' }).modulate({ saturation: .92 });
    for (const format of ['webp', 'avif']) {
      const path = `public/images/${job.name}-${suffix}.${format}`;
      let quality = suffix === 'tile' ? 55 : 58;
      let buffer;
      do { buffer = await base.clone().toFormat(format, { quality, effort: 6 }).toBuffer(); quality -= 8; } while (buffer.length > (suffix === 'tile' ? 120000 : 250000) && quality >= 26);
      await fs.writeFile(path, buffer);
      console.log(`${path}: ${buffer.length} bytes`);
    }
  }
  placeholders[job.name] = `data:image/webp;base64,${(await sharp(source).resize(24).blur(1).webp({ quality: 35 }).toBuffer()).toString('base64')}`;
}
await sharp('assets-raw/home-hero-golden-hour-glass-house.png').extract({ left: 0, top: 300, width: 820, height: 600 }).resize(1100, 800).grayscale().blur(12).webp({ quality: 45 }).toFile('public/images/stone-mist-backdrop.webp');
await fs.writeFile('public/images/placeholders.json', JSON.stringify(placeholders, null, 2));
