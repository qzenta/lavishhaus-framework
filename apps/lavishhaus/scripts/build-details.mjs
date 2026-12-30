// Close-up crops of upholstery and finishes, cut from the published web
// masters in public/images/catalog (crop and size only, no retouching).
//
//   node scripts/build-details.mjs
//
// Output: public/images/details/<id>.jpg and lib/detail-manifest.json.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const IN = "public/images/catalog";
const OUT = "public/images/details";
const EDGE = 640;

// box: fractions of the master { left, top, width }; the crop is square.
const DETAILS = {
  "vertical-channels": { from: "suite-grey-lacquer-03", left: 0.375, top: 0.24, width: 0.235 },
  "horizontal-channels": { from: "bed-navy-channel-wall", left: 0.36, top: 0.3, width: 0.27 },
  faceted: { from: "bed-faceted-01", left: 0.36, top: 0.265, width: 0.27 },
  "diamond-panels": { from: "bed-champagne-diamond", left: 0.58, top: 0.315, width: 0.22 },
  chevron: { from: "bed-green-chevron", left: 0.385, top: 0.322, width: 0.185 },
  honeycomb: { from: "bed-honeycomb-timber", left: 0.04, top: 0.245, width: 0.5 },
  "square-panels": { from: "bed-grey-square-panel", left: 0.32, top: 0.35, width: 0.44 },
  "deep-buttoned": { from: "sofa-chesterfield", left: 0.3, top: 0.17, width: 0.2 },
  "button-tufted": { from: "dining-chairs-tufted", left: 0.0, top: 0.24, width: 0.42 },
  "fluted-gloss": { from: "coffee-tables-pebble", left: 0.44, top: 0.42, width: 0.36 },
  "cognac-panels": { from: "bed-cognac-panel", left: 0.3, top: 0.24, width: 0.5 },
};

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const [id, { from, left, top, width }] of Object.entries(DETAILS)) {
  const input = sharp(path.join(IN, `${from}.jpg`));
  const meta = await input.metadata();
  const side = Math.round(width * meta.width);
  const { data, info } = await input
    .extract({ left: Math.round(left * meta.width), top: Math.round(top * meta.height), width: side, height: side })
    .resize(EDGE, EDGE, { withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(OUT, `${id}.jpg`), data);
  const blur = await sharp(data).resize(12, 12).jpeg({ quality: 50 }).toBuffer();
  manifest[id] = {
    src: `/images/details/${id}.jpg`,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
  };
  console.log(id, info.width, `${Math.round(data.length / 1024)}KB`);
}
fs.writeFileSync("lib/detail-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
