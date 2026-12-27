import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const srcDir = path.resolve("public/images/source");
const brandDir = path.resolve("public/images/brand");
fs.mkdirSync(brandDir, { recursive: true });

const gallery2 = path.join(srcDir, "gallery/gallery-2.jpeg");
const meta = await sharp(gallery2).metadata();
if (!meta.width || !meta.height) throw new Error("Could not read gallery-2");
const cropSize = Math.round(meta.width * 0.335);
await sharp(gallery2)
  .extract({
    left: Math.round(meta.width * 0.5 - cropSize / 2),
    top: Math.round(meta.height * 0.565 - cropSize / 2),
    width: cropSize,
    height: cropSize,
  })
  .resize(192, 192, { fit: "cover" })
  .modulate({ saturation: 1.04 })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(brandDir, "logo-badge.jpg"));

async function optimize(input, output, { width, height, quality }) {
  const buffer = await sharp(input)
    .rotate()
    .resize({ width, height, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toBuffer();
  const temp = `${output}.tmp`;
  fs.writeFileSync(temp, buffer);
  fs.renameSync(temp, output);
  console.log(
    `${path.relative("public", output)} ${Math.round(buffer.length / 1024)} KB`
  );
}

await optimize(
  path.join(srcDir, "website-01.jpg"),
  path.join(srcDir, "website-01.jpg"),
  { width: 1800, quality: 82 }
);
await optimize(
  path.join(srcDir, "website-02.jpg"),
  path.join(srcDir, "website-02.jpg"),
  { width: 1800, quality: 82 }
);
await optimize(
  path.join(srcDir, "gallery/gallery-2.jpeg"),
  path.join(srcDir, "gallery/gallery-2.jpeg"),
  { width: 1400, height: 1800, quality: 82 }
);
await optimize(
  path.join(srcDir, "gallery/gallery-4.jpg"),
  path.join(srcDir, "gallery/gallery-4.jpg"),
  { width: 2400, quality: 84 }
);
await optimize(
  path.join(srcDir, "gallery/gallery-1.jpeg"),
  path.join(srcDir, "gallery/gallery-1.jpeg"),
  { width: 720, height: 1280, quality: 84 }
);
const gallery3Png = path.join(srcDir, "gallery/gallery-3.png");
const gallery3Jpg = path.join(srcDir, "gallery/gallery-3.jpg");
if (fs.existsSync(gallery3Png)) {
  await optimize(gallery3Png, gallery3Jpg, {
    width: 1086,
    height: 1448,
    quality: 84,
  });
  fs.unlinkSync(gallery3Png);
} else if (fs.existsSync(gallery3Jpg)) {
  await optimize(gallery3Jpg, gallery3Jpg, {
    width: 1086,
    height: 1448,
    quality: 84,
  });
}

const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#121416" stop-opacity="0.96"/>
      <stop offset="0.6" stop-color="#17191B" stop-opacity="0.8"/>
      <stop offset="1" stop-color="#17191B" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="64" y="62" width="56" height="4" fill="#C66B3D"/>
  <text x="136" y="73" fill="#C66B3D" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" letter-spacing="5">BORIVALI WEST · MUMBAI</text>
  <text x="56" y="278" fill="#F1EDE5" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="130" font-weight="900" letter-spacing="-3">THE COFFEE</text>
  <text x="56" y="414" fill="#F1EDE5" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="130" font-weight="900" letter-spacing="-3">BEAN<tspan fill="#C66B3D">.</tspan></text>
  <rect x="64" y="462" width="560" height="2" fill="#73777A" fill-opacity="0.55"/>
  <text x="64" y="512" fill="#F1EDE5" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="3">ESPRESSO · SLOW BREWS · COMFORT PLATES</text>
  <text x="64" y="555" fill="#F1EDE5" fill-opacity="0.72" font-family="Arial, Helvetica, sans-serif" font-size="19" letter-spacing="2">OPEN DAILY · 11 AM – 12 AM · 5.0 ON GOOGLE</text>
  <rect x="1080" y="50" width="56" height="56" fill="#C66B3D"/>
  <text x="1108" y="90" text-anchor="middle" fill="#202326" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="24" font-weight="900">TCB</text>
</svg>
`);

const og = await sharp(path.join(srcDir, "gallery/gallery-4.jpg"))
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .composite([{ input: overlay }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toBuffer();
fs.writeFileSync(path.resolve("public/og-image.jpg"), og);
console.log(`og-image.jpg ${Math.round(og.length / 1024)} KB`);
