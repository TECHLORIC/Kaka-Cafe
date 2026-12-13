import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

sharp.cache(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const assetsDir = path.join(publicDir, 'assets');

const CAMERA_RENAMES = [
  {
    src: 'IMG_8934.JPG',
    dest: 'night-garden-courtyard-seating-yelahanka.webp',
    maxWidth: 1400,
    maxHeight: 1400,
  },
  {
    src: 'IMG_8946.JPG.jpeg',
    dest: 'rajasthani-folk-puppet-decor-kaka-cafe.webp',
    maxWidth: 1400,
    maxHeight: 1400,
  },
  {
    src: 'IMG_7936.PNG',
    dest: 'outdoor-garden-patio-sobha-althea-yelahanka.webp',
    maxWidth: 1400,
    maxHeight: 1400,
  },
  {
    src: 'IMG_9032.JPG',
    dest: 'khamma-ghani-welcome-arch-kaka-cafe.webp',
    maxWidth: 1400,
    maxHeight: 1400,
  },
];

const JPEG_TO_WEBP = [
  { src: 'hawa_mahal_heritage.jpg', dest: 'hawa_mahal_heritage.webp', maxWidth: 1376 },
  { src: 'heritage_fresco.jpg', dest: 'heritage_fresco.webp', maxWidth: 1000 },
  { src: 'dal_pakwaan.jpg', dest: 'dal_pakwaan.webp', maxWidth: 1000 },
  { src: 'gulab_jamun_dessert.jpg', dest: 'gulab_jamun_dessert.webp', maxWidth: 1000 },
  { src: 'ghee_paratha.jpg', dest: 'ghee_paratha.webp', maxWidth: 1000 },
  { src: 'shahi_gurari.jpg', dest: 'shahi_gurari.webp', maxWidth: 1000 },
  { src: 'crispy_starters_chaat.jpg', dest: 'crispy_starters_chaat.webp', maxWidth: 1000 },
  { src: 'kaju_paneer.jpg', dest: 'kaju_paneer.webp', maxWidth: 1000 },
  { src: 'cheese_paratha_melt.jpg', dest: 'cheese_paratha_melt.webp', maxWidth: 1000 },
  { src: 'kesar_kulhad_lassi.jpg', dest: 'kesar_kulhad_lassi.webp', maxWidth: 1000 },
  { src: 'dudh_sev_tamatar.jpg', dest: 'dudh_sev_tamatar.webp', maxWidth: 1000 },
];

const UNREFERENCED_ASSETS = [
  path.join(assetsDir, 'contact_jharokha.png'),
  path.join(assetsDir, 'peacock_arch.jpg'),
  path.join(assetsDir, 'dashboard_theme.avif'),
  path.join(publicDir, 'favicon.svg'),
  path.join(publicDir, 'icons.svg'),
];

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function getDirSize(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      total += getDirSize(full);
    } else {
      total += fs.statSync(full).size;
    }
  }
  return total;
}

async function unlinkWithRetry(filePath, attempts = 8) {
  for (let i = 0; i < attempts; i++) {
    try {
      await fs.promises.unlink(filePath);
      return;
    } catch (err) {
      if ((err.code === 'EBUSY' || err.code === 'EPERM') && i < attempts - 1) {
        await delay(250 * (i + 1));
        continue;
      }
      throw err;
    }
  }
}

async function convertToWebp({ src, dest, maxWidth, maxHeight }) {
  const srcPath = path.join(assetsDir, src);
  const destPath = path.join(assetsDir, dest);

  if (!fs.existsSync(srcPath)) {
    if (fs.existsSync(destPath)) {
      console.log(`Skipped (already converted): ${dest}`);
      return;
    }
    throw new Error(`Missing source image: ${srcPath}`);
  }

  const inputBuffer = await fs.promises.readFile(srcPath);
  const beforeBytes = inputBuffer.length;
  const resizeOptions = {
    width: maxWidth,
    fit: 'inside',
    withoutEnlargement: true,
    ...(maxHeight ? { height: maxHeight } : {}),
  };

  // Call .rotate() before .resize() so EXIF orientation (e.g., IMG_9032.JPG orientation 6) is normalized.
  const outputBuffer = await sharp(inputBuffer)
    .rotate()
    .resize(resizeOptions)
    .webp({ quality: 82 })
    .toBuffer();

  await fs.promises.writeFile(destPath, outputBuffer);
  const meta = await sharp(outputBuffer).metadata();
  await unlinkWithRetry(srcPath);

  console.log(
    `Converted: ${src} (${formatKB(beforeBytes)}) -> ${dest} (${formatKB(outputBuffer.length)}, ${meta.width}x${meta.height})`
  );
}

async function generateOgImage() {
  const srcPath = path.join(assetsDir, 'royal_thali_spread.webp');
  const destPath = path.join(assetsDir, 'og-kaka-cafe-thali.jpg');

  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing OG source image: ${srcPath}`);
  }

  const inputBuffer = await fs.promises.readFile(srcPath);
  const outputBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();

  await fs.promises.writeFile(destPath, outputBuffer);
  const meta = await sharp(outputBuffer).metadata();
  console.log(
    `Generated OG Card: og-kaka-cafe-thali.jpg (${formatKB(outputBuffer.length)}, ${meta.width}x${meta.height})`
  );
}

async function main() {
  const initialTotal = getDirSize(publicDir);
  console.log(`Initial public/ size: ${(initialTotal / (1024 * 1024)).toFixed(2)} MB`);

  for (const item of CAMERA_RENAMES) {
    await convertToWebp(item);
  }

  for (const item of JPEG_TO_WEBP) {
    await convertToWebp(item);
  }

  await generateOgImage();

  for (const filePath of UNREFERENCED_ASSETS) {
    if (fs.existsSync(filePath)) {
      await unlinkWithRetry(filePath);
      console.log(`Deleted unused asset: ${path.relative(publicDir, filePath)}`);
    }
  }

  const finalTotal = getDirSize(publicDir);
  const savingsPct = (((initialTotal - finalTotal) / initialTotal) * 100).toFixed(1);
  console.log(
    `Final public/ size: ${(finalTotal / (1024 * 1024)).toFixed(2)} MB (${savingsPct}% reduction)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
