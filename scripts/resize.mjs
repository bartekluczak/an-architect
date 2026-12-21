import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";

const IN = "src-img";
const OUT = "assets/realizacje";
const WIDTHS = [480, 800, 1200, 1600];

await mkdir(OUT, { recursive: true });

const files = (await readdir(IN)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;
  for (const w of WIDTHS) {
    await sharp(path.join(IN, file))
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  console.log(`✓ ${name}`);
}