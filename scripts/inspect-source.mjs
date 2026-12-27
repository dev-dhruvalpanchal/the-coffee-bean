import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("Pass the source directory");

function readState(file) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const match = html.match(/JSON\.parse\("([\s\S]*?)"\)\s*;?\s*<\/script>/);
  if (!match) throw new Error(`No preloaded state in ${file}`);
  return JSON.parse(JSON.parse(`"${match[1]}"`));
}

function walk(value, prefix = "", depth = 0, out = []) {
  if (depth > 5 || !value || typeof value !== "object") return out;
  for (const [key, child] of Object.entries(value)) {
    if (["menuList", "menus", "photos", "reviews", "resInfo", "sections", "entities"].includes(key) || Array.isArray(child)) {
      out.push(`${prefix}.${key} ${Array.isArray(child) ? `[${child.length}]` : typeof child}`);
    }
    walk(child, `${prefix}.${key}`, depth + 1, out);
  }
  return out;
}

const order = readState("cb-zomato.html");
const photos = readState("cb-photos.html");
console.log("ORDER TOP", Object.keys(order));
console.log("ORDER PAGES", Object.keys(order.pages || {}));
console.log("CURRENT KEYS", Object.keys(order.pages?.current || {}));
console.log("WALK ORDER\n" + walk(order).slice(0, 100).join("\n"));
console.log("PHOTOS TOP", Object.keys(photos));
console.log("WALK PHOTOS\n" + walk(photos).slice(0, 100).join("\n"));
