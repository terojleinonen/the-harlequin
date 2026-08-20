import { access, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const campaignImages = [
  "public/hero/mercy-harbor-season-one-key-art.png",
  "public/images/locations/saint-judes-hill-campaign-v1.png",
  "public/images/characters/sarah-holt-campaign-v1.png",
  "public/images/characters/ethan-graves-campaign-v1.png",
  "public/images/characters/noah-bishop-campaign-v1.png",
  "public/images/characters/evelyn-bishop-campaign-v1.png",
  "public/images/characters/elias-mercer-campaign-v1.png",
  "public/images/characters/father-michael-kane-campaign-v1.png",
  "public/images/characters/victor-shaw-campaign-v1.png",
  "public/images/characters/grace-whitlock-campaign-v1.png",
  "public/images/characters/ben-torres-campaign-v1.png",
];

const documentImages = [
  "witness-statement-001-v1",
  "town-gazette-1987-10-15-v1",
  "missing-photograph-analysis-v1",
  "property-survey-room-17-v1",
  "maintenance-log-1987-v1",
  "burned-theater-program-v1",
  "fire-department-report-v1",
  "saint-judes-bulletin-v1",
  "witness-statement-004-v1",
  "costume-vault-inventory-v1",
].map((name) => `public/images/documents/${name}.png`);

for (const relativeInput of campaignImages) {
  const input = path.join(root, relativeInput);
  try {
    await access(input);
  } catch {
    continue;
  }
  const output = input.replace(/\.png$/i, ".webp");
  await sharp(input).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 84, effort: 6 }).toFile(output);
  console.log(path.relative(root, output));
}

for (const relativeInput of documentImages) {
  const input = path.join(root, relativeInput);
  try {
    await access(input);
  } catch {
    continue;
  }
  const output = input.replace(/\.png$/i, ".webp");
  await sharp(input).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 90, effort: 6, smartSubsample: true }).toFile(output);
  console.log(path.relative(root, output));
}

const hero = path.join(root, "public/hero/mercy-harbor-season-one-key-art.png");
try {
  await access(hero);
  await sharp(hero)
    .resize(1200, 630, { fit: "cover", position: "center" })
    .modulate({ brightness: 0.78, saturation: 0.88 })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(root, "public/opengraph-image.jpg"));
} catch {
  console.log("Original key art not present; keeping the existing Open Graph derivative.");
}

const mark = await readFile(path.join(root, "public/ui/harlequin-mark.svg"));
const faviconMark = await sharp(mark).resize(48, 48).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: "#030507" } })
  .composite([{ input: mark, left: 26, top: 26 }])
  .png()
  .toFile(path.join(root, "public/apple-icon.png"));

await sharp({ create: { width: 64, height: 64, channels: 4, background: "#030507" } })
  .composite([{ input: faviconMark, left: 8, top: 8 }])
  .png()
  .toFile(path.join(root, "public/favicon.png"));

console.log("Release assets optimized.");
