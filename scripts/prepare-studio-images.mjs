import sharp from 'sharp';
import fs from 'node:fs/promises';
const names = ['buildvo-software-workspace', 'buildvo-product-design', 'buildvo-connected-tools'];
await fs.mkdir('public/images', { recursive: true });
for (const name of names) {
  for (const width of [720, 1536]) {
    const file = `public/images/${name}-${width}.webp`;
    await sharp(`assets-raw/${name}.png`).resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(file);
    console.log(`${file}: ${(await fs.stat(file)).size} bytes`);
  }
}
