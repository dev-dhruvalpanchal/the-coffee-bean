// Downloads openly licensed dish photos for menu items that have no café photo.
// Source: Wikimedia Commons categories via the MediaWiki API (trusted free media library).
// Result: public/images/dish/<item-id>.jpg, src/data/dish-images.json, public/images/dish/credits.json
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "public/images/dish";
const CREDITS_FILE = path.join(OUT_DIR, "credits.json");
const MAP_FILE = "src/data/dish-images.json";
const CACHE_DIR = "scripts/.dish-cache";
const UA = "CoffeeBeanSiteBuilder/1.0 (cafe menu photo lookup; local build)";

const CONCEPT_CATEGORIES = {
  "hot-chocolate": "Hot chocolate",
  milkshake: "Milkshakes",
  smoothie: "Smoothies",
  "iced-tea": "Iced tea",
  matcha: "Matcha",
  espresso: "Espresso",
  "iced-coffee": "Iced coffee",
  "french-press": "French presses",
  chai: "Masala chai",
  "hash-brown": "Hash browns",
  "garlic-bread": "Garlic bread",
  guacamole: "Guacamole",
  hummus: "Hummus",
  nachos: "Nachos",
  oatmeal: "Oatmeal",
  yogurt: "Yogurt",
  "banana-bread": "Banana bread",
  cookies: "Cookies",
  burger: "Hamburgers",
  fries: "French fries",
  quesadilla: "Quesadillas",
  tea: "Tea",
  toast: "Toast",
  sandwich: "Sandwiches",
  kombucha: "Kombucha",
  paneer: "Paneer",
  "chocolate-cake": "Chocolate cakes",
};

// item id -> [concept, keywords to look for in the photo title]
const ITEM_MAP = {
  "protien-series--banana-bulk": ["smoothie", "banana"],
  "protien-series--mango-muscle": ["smoothie", "mango"],
  "protien-series--pb-power": ["milkshake", "peanut"],
  "kombucha--classic-kombucha": ["kombucha", "kombucha"],
  "kombucha--ginger-kombucha": ["kombucha", "ginger"],
  "kombucha--rose-kombucha": ["kombucha", "kombucha"],
  "classics-hot-coffee--bullet-americano": ["espresso", "black"],
  "classics-hot-coffee--citrus-espresso": ["espresso", "espresso"],
  "classics-hot-coffee--cortado": ["espresso", "cortado"],
  "classics-hot-coffee--espresso": ["espresso", "espresso"],
  "classics-hot-coffee--flat-white": ["espresso", "flat white"],
  "classics-hot-coffee--machiato": ["espresso", "macchiato"],
  "iced-black-brews--american-sunrise": ["iced-coffee", "coffee"],
  "iced-black-brews--cig-espresso": ["iced-coffee", "espresso"],
  "iced-black-brews--coconut-cloud-espresso": ["iced-coffee", "coconut"],
  "iced-black-brews--cold-brew": ["iced-coffee", "cold"],
  "iced-black-brews--green-apple-espresso": ["iced-tea", "green"],
  "iced-black-brews--long-black": ["iced-coffee", "black"],
  "iced-black-brews--peach-sparkle-kick": ["iced-tea", "peach"],
  "iced-black-brews--ruby-affair": ["iced-tea", "berry"],
  "artisan-coffee--diet-coke-espresso": ["iced-coffee", "espresso"],
  "artisan-coffee--french-press": ["french-press", "press"],
  "artisan-coffee--pour-over": ["french-press", "coffee"],
  "artisan-coffee--tonic-espresso": ["iced-coffee", "espresso"],
  "frappe--java-chip-frappeccino": ["milkshake", "chocolate"],
  "frappe--marble-frappuccino": ["milkshake", "chocolate"],
  "frappe--oreo-cookie-frappuccino": ["milkshake", "cookie"],
  "frappe--santa-claus": ["milkshake", "strawberry"],
  "tea--hot-honey-lime-tea": ["tea", "lemon"],
  "chai-latte--chai-hazelnut-latte": ["chai", "chai"],
  "chai-latte--chai-latte-premium": ["chai", "chai"],
  "chai-latte--chai-rose-latte": ["chai", "chai"],
  "chai-latte--chai-vanilla-latte": ["chai", "chai"],
  "hot-chocolates--belgium-dark-melody": ["hot-chocolate", "chocolate"],
  "hot-chocolates--belgium-meets-glazed": ["hot-chocolate", "chocolate"],
  "hot-chocolates--cinnamon-twist": ["hot-chocolate", "cinnamon"],
  "hot-chocolates--cranberry-mocha-medley": ["hot-chocolate", "chocolate"],
  "hot-chocolates--dark-meets-glazed": ["hot-chocolate", "chocolate"],
  "hot-chocolates--deep-dark-fantasy": ["hot-chocolate", "chocolate"],
  "hot-chocolates--gingerbread-delight": ["hot-chocolate", "chocolate"],
  "hot-chocolates--xtra-dark-sliky-hot-chocolate": ["hot-chocolate", "chocolate"],
  "thick-shakes--apple-butterscotch": ["milkshake", "butterscotch"],
  "thick-shakes--oreo-dark-chocolate": ["milkshake", "chocolate"],
  "thick-shakes--strawberry-chocolate": ["milkshake", "strawberry"],
  "thick-shakes--vanilla-rose": ["milkshake", "vanilla"],
  "real-fruit-smoothies--avocado-honey-smoothie": ["smoothie", "avocado"],
  "real-fruit-smoothies--blueberry-almond-smoothie": ["smoothie", "blueberry"],
  "real-fruit-smoothies--choco-banana-blast-smoothie": ["smoothie", "chocolate"],
  "real-fruit-smoothies--mango-smoothie": ["smoothie", "mango"],
  "real-fruit-smoothies--strawberry-silk-smoothie": ["smoothie", "strawberry"],
  "iced-tea--blueberry-ice-tea": ["iced-tea", "blueberry"],
  "ceremonial-matcha--hot-matcha": ["matcha", "matcha"],
  "ceremonial-matcha--iced-matcha": ["matcha", "matcha"],
  "ceremonial-matcha--iced-shaken-oat-milk-matcha": ["matcha", "matcha"],
  "tcb-special--chicory-velvet": ["espresso", "latte"],
  "tcb-special--mumbai-meri-jaan": ["iced-coffee", "coffee"],
  "tcb-special--ocean-latte": ["iced-coffee", "blue"],
  "tcb-special--purani-jeans": ["iced-coffee", "coffee"],
  "burgers--korean-delight-cheese-burger": ["burger", "cheese"],
  "burgers--paneer-korean-smash-burger": ["paneer", "paneer"],
  "burgers--veg-cheese-loaded-burger": ["burger", "burger"],
  "fries--large-french-fries": ["fries", "fries"],
  "fries--loaded-hash-browns": ["hash-brown", "hash"],
  "garlic-bread--cheese-stuffed-garlic-bread": ["garlic-bread", "garlic"],
  "garlic-bread--guacamole-with-toast": ["guacamole", "guacamole"],
  "garlic-bread--hummus-with-pita-bread": ["hummus", "hummus"],
  "garlic-bread--quesadilla": ["quesadilla", "quesadilla"],
  "protien-bowls--walnut-cranberry-bowl": ["oatmeal", "walnut"],
  "protien-bowls--yogurt-banana-n-seeds": ["yogurt", "banana"],
  "protien-bowls--yogurt-cranberry-n-seeds": ["yogurt", "berry"],
  "protien-bowls--yogurt-nuts-n-seeds": ["yogurt", "yogurt"],
  "sandwich--jalapeno-mushroom-toast": ["toast", "mushroom"],
  "sandwich--pesto-paneer-toast": ["toast", "paneer"],
  "sandwich--vert": ["sandwich", "sandwich"],
  "nachos--cheesy-loaded-nachos": ["nachos", "cheese"],
  "nachos--spicy-dhamaka-nachos": ["nachos", "nachos"],
  "dessert--almond-n-walnut-chocolate-ooze": ["chocolate-cake", "chocolate"],
  "dessert--chocoholic-cookie": ["cookies", "chocolate"],
  "dessert--chocolate-ooze": ["chocolate-cake", "chocolate"],
  "dessert--walnut-banana-cake": ["banana-bread", "banana"],
  "dessert--walnut-chocolate-ooze": ["chocolate-cake", "chocolate"],
};

const BAD_TITLE =
  /icon|logo|sign|menu|map|diagram|drawing|painting|illustration|chart|poster|screenshot|building|shop|store|packaging|box\b|can\b|bottle|advert|stamp|coin|label|museum|festival|parade|fair\b|portrait|statue|machine|maker|grinder|bean\b|beans\b|plant|tree\b|farm|market|raw\b|uncooked|packet|brand|interior|exterior|caption|artwork|sketch|cartoon|sticker|graffiti|sculpture|wood|wall|signage|banner|price|receipt|gift|t-shirt|cupcake|muffin|ice cream|gelato|sorbet|sundae|parfait|pudding|pie\b|candy|chocolates\b|truffle|praline|fudge|brownie|biscuit|waffle|pancake|scone|doughnut|donut|croissant|pastry|pretzel|popcorn|recipe|logo|port|harbor|harbour|street|road|city|town|village|church|temple/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchConcept(concept) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const cacheFile = path.join(CACHE_DIR, `${concept}.json`);
  if (fs.existsSync(cacheFile)) {
    const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    if (Array.isArray(cached) && cached.length > 0) return cached;
  }
  const category = CONCEPT_CATEGORIES[concept];
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    generator: "categorymembers",
    gcmtitle: `Category:${category}`,
    gcmtype: "file",
    gcmlimit: "100",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "1000",
  });
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, {
        signal: AbortSignal.timeout(30000),
        headers: { "User-Agent": UA, Accept: "application/json" },
      });
      const text = await res.text();
      if (res.status === 429 || /too many requests/i.test(text)) {
        await sleep(45000 + attempt * 15000);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = JSON.parse(text);
      const files = Object.values(data.query?.pages ?? {})
        .map((page) => {
          const info = page.imageinfo?.[0] ?? {};
          const meta = info.extmetadata ?? {};
          return {
            title: page.title,
            url: info.thumburl || info.url,
            width: info.width,
            height: info.height,
            license: meta.LicenseShortName?.value ?? "",
            creator: (meta.Artist?.value ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 80),
            source: info.descriptionurl,
          };
        })
        .filter(
          (f) =>
            f.url &&
            /\.(jpe?g|png)$/i.test(f.title) &&
            f.width >= 700 &&
            f.height >= 500 &&
            !BAD_TITLE.test(f.title)
        );
      fs.writeFileSync(cacheFile, JSON.stringify(files, null, 2));
      console.log(`concept ${concept}: ${files.length} usable files`);
      return files;
    } catch (error) {
      console.warn(`concept ${concept} attempt ${attempt + 1} failed:`, error.message);
      await sleep(15000 * (attempt + 1));
    }
  }
  return [];
}

function scoreFile(file, keyword) {
  const title = file.title.toLowerCase();
  let score = 0;
  if (keyword && title.includes(keyword.toLowerCase())) score += 10;
  const ratio = file.height ? file.width / file.height : 0;
  if (ratio >= 1.1 && ratio <= 1.9) score += 4;
  else if (ratio >= 0.8 && ratio <= 2.1) score += 2;
  if (file.width >= 1200) score += 2;
  if (/cc0|public domain/i.test(file.license)) score += 2;
  if (/restaurant|cafe|café|coffee shop|glass|cup|mug|bowl|plate|served|fresh|homemade/i.test(title)) score += 2;
  if (/scoop|scoops|sugar|powder|dried|jar|tin|can/i.test(title)) score -= 5;
  return score;
}

async function run() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const src = fs.readFileSync("src/data/menu.ts", "utf8");
  const start = src.indexOf("= [");
  const cats = JSON.parse(src.slice(start + 2, src.lastIndexOf("]") + 1));
  const missing = cats.flatMap((c) => c.items).filter((i) => !i.image);
  const credits = fs.existsSync(CREDITS_FILE) ? JSON.parse(fs.readFileSync(CREDITS_FILE, "utf8")) : {};
  const map = fs.existsSync(MAP_FILE) ? JSON.parse(fs.readFileSync(MAP_FILE, "utf8")) : {};
  const queue = missing.filter((item) => !fs.existsSync(path.join(OUT_DIR, `${item.id}.jpg`)));
  console.log(`Missing café photos: ${missing.length}. To download: ${queue.length}`);

  const concepts = [...new Set(queue.map((item) => (ITEM_MAP[item.id] ?? ["espresso"])[0]))];
  const conceptFiles = new Map();
  for (const concept of concepts) {
    conceptFiles.set(concept, await fetchConcept(concept));
    await sleep(6000);
  }

  const used = new Set();
  for (const [index, item] of queue.entries()) {
    const [concept, keyword] = ITEM_MAP[item.id] ?? ["espresso", ""];
    const files = [...(conceptFiles.get(concept) ?? [])].sort(
      (a, b) => scoreFile(b, keyword) - scoreFile(a, keyword)
    );
    const fresh = files.filter((f) => !used.has(f.title));
    const pick = fresh[0] ?? files[0];
    if (!pick) {
      console.warn(`[${index + 1}/${queue.length}] NO FILE:`, item.id, concept);
      continue;
    }
    used.add(pick.title);
    try {
      const res = await fetch(pick.url, {
        signal: AbortSignal.timeout(30000),
        headers: { "User-Agent": UA },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const meta = await sharp(buf).metadata();
      if ((meta.width ?? 0) < 400 || (meta.height ?? 0) < 300) {
        throw new Error(`too small ${meta.width}x${meta.height}`);
      }
      await sharp(buf)
        .rotate()
        .resize(900, 675, { fit: "cover", position: "attention" })
        .jpeg({ quality: 78, mozjpeg: true })
        .toFile(path.join(OUT_DIR, `${item.id}.jpg`));
      map[item.id] = `/images/dish/${item.id}.jpg`;
      credits[item.id] = {
        title: pick.title,
        creator: pick.creator,
        license: pick.license,
        source: pick.source,
        concept,
      };
      console.log(`[${index + 1}/${queue.length}] ok`, item.id, "<-", pick.title.slice(5, 75), `(${pick.license})`);
    } catch (error) {
      console.warn(`[${index + 1}/${queue.length}] failed`, item.id, error.message);
      used.delete(pick.title);
    }
    fs.writeFileSync(MAP_FILE, JSON.stringify(map, null, 2) + "\n");
    fs.writeFileSync(CREDITS_FILE, JSON.stringify(credits, null, 2) + "\n");
    await sleep(500);
  }
  console.log("Done. Images:", Object.keys(map).length);
}

run();
