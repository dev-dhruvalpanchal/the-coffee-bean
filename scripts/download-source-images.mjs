import fs from "node:fs";
import path from "node:path";

const sourceDir = process.argv[2];
if (!sourceDir) throw new Error("Pass the extracted source directory");
const data = JSON.parse(fs.readFileSync(path.join(sourceDir, "source.json"), "utf8"));
const publicDir = path.resolve("public/images/source");

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function download(url, target) {
  if (fs.existsSync(target)) return;
  const response = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, buffer);
  console.log(`${path.relative(publicDir, target)} ${Math.round(buffer.length / 1024)} KB`);
}

for (const section of data.menu) {
  for (const item of section.items) {
    if (!item.image) continue;
    const ext = path.extname(new URL(item.image).pathname) || ".jpg";
    await download(item.image, path.join(publicDir, "dish", `${slug(item.name)}${ext}`));
  }
}

for (const [index, image] of data.galleryImages.entries()) {
  const ext = path.extname(new URL(image.url).pathname) || ".jpg";
  await download(image.url, path.join(publicDir, "gallery", `gallery-${index + 1}${ext}`));
}
