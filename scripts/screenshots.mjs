// Converts raw screenshots/photos into web-ready WebP masters.
//
//   screenshots-raw/<name>.png|jpg|jpeg|webp   (gitignored, drop files here)
//     → src/assets/screenshots/<name>.webp     (committed)
//
// Astro's <Image> then makes the responsive sizes at build time.
// Uses sharp, which Astro already installs for its image service (no new dependency).
//
// Run: npm run screenshots

import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const RAW_DIR = 'screenshots-raw';
const OUT_DIR = 'src/assets/screenshots';
const MAX_WIDTH = 2000; // about 2x the widest display size on the page
const QUALITY = 82;
const INPUT_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

// Expected files. `required: false` ones are optional.
const EXPECTED = {
  'a1-scan': { required: true },
  'a2-select': { required: true },
  'b1-preview': { required: true },
  'b2-export': { required: true },
  'player': { required: false },
};

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

// macOS window screenshots include a soft, blurred drop shadow on a transparent
// background. DESIGN.md bans blurred shadows, so crop to the opaque window itself:
// the bounding box of pixels that are (almost) fully opaque.
// Returns null for images without transparency (e.g. photos).
async function windowBounds(input) {
  const { data, info } = await sharp(input).rotate().ensureAlpha().raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * channels + 3] >= 250) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  if (right < 0) return null;
  const crop = { left, top, width: right - left + 1, height: bottom - top + 1 };
  return crop.width === width && crop.height === height ? null : crop;
}

await mkdir(OUT_DIR, { recursive: true });

let files = [];
try {
  files = await readdir(RAW_DIR);
} catch {
  console.error(`No ${RAW_DIR}/ folder. Create it and add the screenshots.`);
  process.exit(1);
}

const found = new Set();
let failed = false;

for (const file of files.sort()) {
  const { name, ext } = parse(file);
  const lowerExt = ext.toLowerCase();
  if (file.startsWith('.') || name.toLowerCase() === 'readme') continue;

  if (!INPUT_EXT.has(lowerExt)) {
    console.warn(`skip  ${file}  (use .png, .jpg or .webp; export HEIC as JPG first)`);
    continue;
  }
  if (!(name in EXPECTED)) {
    console.warn(`skip  ${file}  (unknown name; expected one of: ${Object.keys(EXPECTED).join(', ')})`);
    continue;
  }
  if (found.has(name)) {
    console.warn(`skip  ${file}  (another file named "${name}" was already processed)`);
    continue;
  }

  const input = join(RAW_DIR, file);
  const output = join(OUT_DIR, `${name}.webp`);
  try {
    const crop = await windowBounds(input);
    let pipeline = sharp(input).rotate(); // apply EXIF orientation from phone photos
    if (crop) pipeline = pipeline.extract(crop);
    const info = await pipeline
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 }) // metadata (EXIF, GPS) is dropped by default
      .toFile(output);
    const before = (await stat(input)).size;
    console.log(`ok    ${file} → ${output}  ${info.width}×${info.height}  ${kb(before)} → ${kb(info.size)}`);
    found.add(name);
  } catch (err) {
    console.error(`fail  ${file}: ${err.message}`);
    failed = true;
  }
}

const missing = Object.entries(EXPECTED)
  .filter(([name, { required }]) => required && !found.has(name))
  .map(([name]) => name);
if (missing.length) console.warn(`\nmissing (required): ${missing.join(', ')}`);

process.exit(failed ? 1 : 0);
