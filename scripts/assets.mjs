import sharp from "sharp";
import { readdir } from "node:fs/promises";
const folder = "public/illustrations/";
await sharp("public/nova6-logo.png")
  .resize(320)
  .webp({ quality: 90 })
  .toFile("public/illustrations/logo.webp");
for (const f of await readdir(folder)) {
  if (!/^article\d+\.svg$/.test(f)) continue;
  const base = sharp(folder + f, { density: 180 }).resize(800, 380);
  await Promise.all(
    ["webp", "avif"].map((type) =>
      base
        .clone()
        .toFormat(type)
        .toFile(folder + f.replace(/svg$/, type)),
    ),
  );
}
const art =
  Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#081b33"/>
<path d="M0 590L220 510 380 540 630 410 740 455 904 270 978 320 1200 92" stroke="#4ce4bd" stroke-width="14" fill="none"/>
<g fill="white" font-family="sans-serif"><text x="78" y="160" font-size="86" font-weight="bold">Nova 6</text>
<text x="78" y="278" font-size="52">Invest with clarity.</text>
<text x="78" y="350" font-size="52">Trade with confidence.</text></g></svg>`);
await sharp(art).png().toFile("public/social.png");
