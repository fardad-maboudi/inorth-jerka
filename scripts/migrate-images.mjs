import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { createClient, DEFAULT_SERVER_URL } from "@joorchin/client-sdk";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!(key in process.env)) process.env[key] = val;
  }
}

loadDotEnv();

const APP_ID = process.env.VITE_APP_ID || "6b14f904f6a9633ff9b67eff";
const SERVER_URL = (
  process.env.VITE_JOORCHIN_SERVER_URL ||
  process.env.JOORCHIN_SERVER_URL ||
  DEFAULT_SERVER_URL
).replace(/\/+$/, "");

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const REQUEST_OTP = args.has("--request-otp");
const USE_APP_STAFF = args.has("--staff");
const SKIP_STUDIO = args.has("--skip-studio");
const SKIP_STATIC = args.has("--skip-static");

const CACHE_PATH = path.resolve(process.cwd(), "scripts/.asset-map.json");
const SRC_DIR = path.resolve(process.cwd(), "src");
const SEED_SCRIPT_PATH = path.resolve(
  process.cwd(),
  "scripts/seed-ecommerce.mjs",
);

const EXTERNAL_IMAGE_REGEX =
  /https:\/\/(?:images\.unsplash\.com|lh3\.googleusercontent\.com)\/[^\s"'`<>)]+/g;

const CONTENT_TYPE_EXT = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

function isAlreadyHosted(url) {
  if (typeof url !== "string" || !url) return true;
  if (url.startsWith("/assets/")) return true;
  if (url.startsWith(`${SERVER_URL}/assets/`)) return true;
  return !/^https?:\/\//i.test(url);
}

function loadCache() {
  if (!fs.existsSync(CACHE_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"));
  } catch {
    return {};
  }
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_PATH, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
}

function walkFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, extensions));
    } else if (extensions.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

async function authenticate(client) {
  const token = process.env.JOORCHIN_TOKEN;
  if (token) {
    client.setToken(token);
    return;
  }

  const phone =
    process.env.JOORCHIN_PHONE || process.env.JOORCHIN_STAFF_PHONE;
  const password =
    process.env.JOORCHIN_PASSWORD || process.env.JOORCHIN_STAFF_PASSWORD;
  const otp = process.env.JOORCHIN_OTP || process.env.JOORCHIN_STAFF_OTP;

  if (REQUEST_OTP) {
    if (!phone) {
      throw new Error(
        "Set JOORCHIN_PHONE (or JOORCHIN_STAFF_PHONE) to request an OTP.",
      );
    }
    if (USE_APP_STAFF) {
      await client.auth.requestStaffOtp(phone);
    } else {
      await client.platform.auth.registerOrLogin(phone, APP_ID);
    }
    console.log(`OTP requested for ${phone}. Re-run with JOORCHIN_OTP=<code>.`);
    process.exit(0);
  }

  if (phone && password) {
    if (USE_APP_STAFF) {
      await client.auth.loginStaffWithPassword(phone, password);
    } else {
      const res = await client.platform.auth.loginWithPassword(phone, password);
      if (!res?.token) {
        throw new Error("Platform login succeeded without returning a token.");
      }
      client.setToken(res.token);
    }
    return;
  }

  if (phone && otp) {
    if (USE_APP_STAFF) {
      await client.auth.loginStaffViaPhoneOtp(phone, otp);
    } else {
      const res = await client.platform.auth.verifyOtp(phone, otp);
      if (!res?.token) {
        throw new Error(
          "Platform OTP verification succeeded without returning a token.",
        );
      }
      client.setToken(res.token);
    }
    return;
  }

  throw new Error(
    [
      "Missing credentials. Provide one of:",
      "  1) JOORCHIN_TOKEN=<jwt>",
      "  2) JOORCHIN_PHONE=09... JOORCHIN_PASSWORD=... (Studio account)",
      "  3) --request-otp with JOORCHIN_PHONE=09..., then JOORCHIN_OTP=...",
      "  (Pass --staff to use app-level staff auth instead of Studio account auth.)",
    ].join("\n"),
  );
}

async function downloadAndUpload(client, url, index, total) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }

  const rawType = (res.headers.get("content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (!rawType.startsWith("image/")) {
    throw new Error(
      `Expected image/* Content-Type but got "${rawType || "unknown"}" for ${url}`,
    );
  }
  const ext = CONTENT_TYPE_EXT[rawType] || "jpg";
  const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 12);
  const filename = `ruma-${hash}.${ext}`;

  const buf = await res.arrayBuffer();
  const head = Buffer.from(buf.slice(0, 32)).toString("utf8").toLowerCase();
  if (head.includes("<!doctype") || head.includes("<html")) {
    throw new Error(`Response body is HTML, not an image, for ${url}`);
  }
  const file = new File([buf], filename, { type: rawType });
  const uploaded = await client.backoffice.media.uploadAsset(file, filename);

  console.log(
    `[${index}/${total}] Uploaded ${filename} (${Math.round(buf.byteLength / 1024)} KB) -> ${uploaded.url}`,
  );
  return uploaded.url;
}

async function main() {
  const client = createClient({
    appId: APP_ID,
    serverUrl: SERVER_URL,
    tokenStorageKey: `joorchin_migrate_token:${APP_ID}`,
  });

  if (!DRY_RUN) {
    await authenticate(client);
  }

  const cache = loadCache();
  const urlSet = new Set();

  // 1. Scan static files
  const staticFiles = SKIP_STATIC
    ? []
    : [
        ...walkFiles(SRC_DIR, new Set([".js", ".jsx", ".ts", ".tsx"])),
        ...(fs.existsSync(SEED_SCRIPT_PATH) ? [SEED_SCRIPT_PATH] : []),
      ];

  const staticMatches = new Map();
  for (const filePath of staticFiles) {
    const content = fs.readFileSync(filePath, "utf8");
    const matches = content.match(EXTERNAL_IMAGE_REGEX);
    if (matches && matches.length > 0) {
      const uniqueInFile = Array.from(new Set(matches));
      staticMatches.set(filePath, uniqueInFile);
      for (const u of uniqueInFile) {
        if (!isAlreadyHosted(u)) urlSet.add(u);
      }
    }
  }

  // 2. Fetch live Studio categories & products (unless --skip-studio or --dry-run without token)
  let categories = [];
  let products = [];
  if (!SKIP_STUDIO) {
    try {
      if (DRY_RUN && !process.env.JOORCHIN_TOKEN) {
        console.log(
          "[dry-run] Skipping live Studio fetch (no JOORCHIN_TOKEN set); scanning static files only.",
        );
      } else {
        if (DRY_RUN) await authenticate(client);
        categories = await client.site
          .plugin("ecommerce")
          .records("category")
          .list({ limit: 100 });
        products = await client.backoffice.ecommerce.listCatalogProducts({
          limit: 200,
        });

        for (const cat of categories) {
          if (cat.image && !isAlreadyHosted(cat.image)) {
            urlSet.add(cat.image);
          }
        }
        for (const prod of products) {
          if (Array.isArray(prod.images)) {
            for (const img of prod.images) {
              if (img && !isAlreadyHosted(img)) urlSet.add(img);
            }
          }
          if (Array.isArray(prod.variants)) {
            for (const variant of prod.variants) {
              if (variant.image && !isAlreadyHosted(variant.image)) {
                urlSet.add(variant.image);
              }
            }
          }
        }
      }
    } catch (err) {
      console.warn("Could not fetch Studio records:", err?.message || err);
    }
  }

  const allUrls = Array.from(urlSet);
  const pendingUrls = allUrls.filter((u) => !cache[u]);

  console.log(`Found ${allUrls.length} unique external image URL(s).`);
  console.log(
    `Cached: ${allUrls.length - pendingUrls.length} | To upload: ${pendingUrls.length}`,
  );
  console.log(
    `Targets: ${staticMatches.size} static file(s), ${categories.length} Studio category(ies), ${products.length} Studio product(s).`,
  );

  if (DRY_RUN) {
    for (const filePath of staticMatches.keys()) {
      console.log(
        `  [static] ${path.relative(process.cwd(), filePath)} (${staticMatches.get(filePath).length} URLs)`,
      );
    }
    console.log("[dry-run] No files or Studio records were modified.");
    return;
  }

  // 3. Download & upload one by one
  let failedCount = 0;
  for (let i = 0; i < pendingUrls.length; i += 1) {
    const url = pendingUrls[i];
    try {
      const hostedUrl = await downloadAndUpload(
        client,
        url,
        i + 1,
        pendingUrls.length,
      );
      cache[url] = hostedUrl;
      saveCache(cache);
    } catch (err) {
      failedCount += 1;
      console.error(
        `[${i + 1}/${pendingUrls.length}] Failed ${url}: ${err?.message || err}`,
      );
    }
  }

  // 4. Update Studio categories
  if (!SKIP_STUDIO && categories.length > 0) {
    const catRecords = client.backoffice.plugin("ecommerce").records("category");
    for (const cat of categories) {
      if (cat.image && cache[cat.image] && cache[cat.image] !== cat.image) {
        const id = cat._id || cat.id;
        await catRecords.update(id, { ...cat, image: cache[cat.image] });
        console.log(`Updated Studio category: ${cat.name || cat.slug}`);
      }
    }
  }

  // 5. Update Studio products
  if (!SKIP_STUDIO && products.length > 0) {
    for (const prod of products) {
      let changed = false;
      const nextImages = Array.isArray(prod.images)
        ? prod.images.map((img) => {
            if (cache[img] && cache[img] !== img) {
              changed = true;
              return cache[img];
            }
            return img;
          })
        : prod.images;

      const nextVariants = Array.isArray(prod.variants)
        ? prod.variants.map((v) => {
            if (v.image && cache[v.image] && cache[v.image] !== v.image) {
              changed = true;
              return { ...v, image: cache[v.image] };
            }
            return v;
          })
        : prod.variants;

      if (changed) {
        await client.backoffice.ecommerce.saveProduct({
          ...prod,
          images: nextImages,
          ...(nextVariants ? { variants: nextVariants } : {}),
        });
        console.log(`Updated Studio product: ${prod.title || prod.slug}`);
      }
    }
  }

  // 6. Update static files
  for (const [filePath, urls] of staticMatches.entries()) {
    let content = fs.readFileSync(filePath, "utf8");
    let fileChanged = false;
    for (const url of urls) {
      if (cache[url] && content.includes(url)) {
        content = content.replaceAll(url, cache[url]);
        fileChanged = true;
      }
    }
    if (fileChanged) {
      fs.writeFileSync(filePath, content, "utf8");
      console.log(
        `Updated static file: ${path.relative(process.cwd(), filePath)}`,
      );
    }
  }

  console.log(
    `Done. Uploaded ${pendingUrls.length - failedCount}/${pendingUrls.length} new image(s). Cache saved at scripts/.asset-map.json.`,
  );
  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Migration failed:", err?.message || err);
  if (err?.data) console.error("Details:", JSON.stringify(err.data));
  process.exit(1);
});
