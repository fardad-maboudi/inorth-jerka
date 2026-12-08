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
const REQUEST_OTP = args.has("--request-otp");
const FROM_ENTITIES = args.has("--from-entities");
const USE_APP_STAFF = args.has("--staff");

// Categories matching Home ("دسته‌بندی‌های برگزیده") + Layout nav + default plugin categories
const SAMPLE_CATEGORIES = [
  {
    slug: "living",
    name: "خانه و چیدمان",
    order: 0,
    image:
      "https://api.joorchin.ai/assets/227b3b1d-7a78-4f23-94c9-cd8ce5f36d68",
  },
  {
    slug: "accessories",
    name: "اکسسوری و زیورآلات",
    order: 1,
    image:
      "https://api.joorchin.ai/assets/46f917f4-0aa4-42b0-9ec6-761e08b9dfae",
  },
  {
    slug: "leather",
    name: "چرم و دست‌دوز",
    order: 2,
    image:
      "https://api.joorchin.ai/assets/ce2a2c3e-58a9-4993-96c1-49a7b24780b3",
  },
  {
    slug: "scents",
    name: "روایح و عطریات",
    order: 3,
    image:
      "https://api.joorchin.ai/assets/9ec8485c-6edb-4cd0-a770-da7ff789812e",
  },
  {
    slug: "ceramics",
    name: "سفال و سرامیک",
    order: 4,
    image:
      "https://api.joorchin.ai/assets/e4e61cd8-d73c-4c2a-ba54-ed41256509de",
  },
  {
    slug: "lighting",
    name: "نورپردازی",
    order: 5,
    image:
      "https://api.joorchin.ai/assets/eae50475-a70e-479c-9f21-4b87ae3383ca",
  },
  {
    slug: "textiles",
    name: "منسوجات",
    order: 6,
    image:
      "https://api.joorchin.ai/assets/23cb6fa3-4544-4381-9c41-24c378d2e6ba",
  },
  {
    slug: "decor",
    name: "دکور",
    order: 7,
    image:
      "https://api.joorchin.ai/assets/d8af8b9e-adce-496d-b77c-71037b905a52",
  },
  {
    slug: "new",
    name: "تازه‌ها",
    order: 8,
    image:
      "https://api.joorchin.ai/assets/1c444fab-c415-4fd1-990e-f7a1b8549a03",
  },
  {
    slug: "popular",
    name: "پرفروش",
    order: 9,
    image:
      "https://api.joorchin.ai/assets/d6f68f7f-67c4-4b91-a5b4-cb88c4b96421",
  },
  {
    slug: "seasonal",
    name: "فصلی",
    order: 10,
    image:
      "https://api.joorchin.ai/assets/52719670-f8ee-4b63-9440-418a9126afa8",
  },
];

const SAMPLE_PRODUCTS = [
  // living — خانه و چیدمان
  {
    title: "صندلی راحتی بوکله روما",
    slug: "roma-boucle-lounge-chair",
    sku: "RM-LIV-001",
    categorySlug: "living",
    price: 285000000,
    compareAtPrice: 320000000,
    currency: "IRR",
    stock: 6,
    active: true,
    description:
      "صندلی راحتی با روکش پارچه بوکله طبیعی و پایه چوب بلوط، مناسب فضای نشیمن مدرن.",
    images: [
      "https://api.joorchin.ai/assets/667c31cb-fd28-4c93-bebd-bf93de30b840",
      "https://api.joorchin.ai/assets/8979098d-3ad3-42f0-80c3-1ba0352e38b3",
      "https://api.joorchin.ai/assets/2e40a699-cefb-4b59-a99f-80179f3ca513",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-LIV-001-CRM", price: 285000000, stock: 3, attributes: { color: "کرم" } },
      { sku: "RM-LIV-001-GRY", price: 285000000, stock: 2, attributes: { color: "طوسی" } },
      { sku: "RM-LIV-001-OLV", price: 295000000, stock: 1, attributes: { color: "زیتونی" } },
    ],
  },
  {
    title: "میز جلو مبلی سنگ تراورتن",
    slug: "travertine-coffee-table",
    sku: "RM-LIV-002",
    categorySlug: "living",
    price: 540000000,
    compareAtPrice: 590000000,
    currency: "IRR",
    stock: 3,
    active: true,
    description:
      "میز جلو مبلی از سنگ تراورتن طبیعی با لبه‌های تراش‌خورده دست‌ساز.",
    images: [
      "https://api.joorchin.ai/assets/0ff18fba-553d-47ad-9c6d-1da7d735f1b0",
    ],
  },
  {
    title: "میز تحریر چوب گردو آتلیه",
    slug: "atelier-walnut-desk",
    sku: "RM-LIV-003",
    categorySlug: "living",
    price: 470000000,
    currency: "IRR",
    stock: 4,
    active: true,
    description:
      "میز تحریر مینیمال ساخته شده از چوب گردوی طبیعی با پرداخت روغن گیاهی.",
    images: [
      "https://api.joorchin.ai/assets/29f9eced-faef-4db4-9115-5855ffcd47ce",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-LIV-003-M", price: 470000000, stock: 2, attributes: { size: "M" } },
      { sku: "RM-LIV-003-L", price: 520000000, stock: 2, attributes: { size: "L" } },
    ],
  },

  // accessories — اکسسوری و زیورآلات
  {
    title: "گوشواره حلقه‌ای برنج و طلا",
    slug: "atelier-gold-hoop-earrings",
    sku: "RM-ACC-001",
    categorySlug: "accessories",
    price: 68000000,
    compareAtPrice: 78000000,
    currency: "IRR",
    stock: 10,
    active: true,
    description:
      "گوشواره دست‌ساز با آبکاری طلا ۱۸ عیار و فرم مجسمه‌گون کلاسیک.",
    images: [
      "https://api.joorchin.ai/assets/f92be64a-4d37-4c13-9a08-e06a11ee0cae",
    ],
  },
  {
    title: "دستبند زنجیری ظریف روما",
    slug: "roma-chain-bracelet",
    sku: "RM-ACC-002",
    categorySlug: "accessories",
    price: 52000000,
    currency: "IRR",
    stock: 14,
    active: true,
    description:
      "دستبند ظریف روزمره با قفل دست‌ساز و درخشش ملایم مات.",
    images: [
      "https://api.joorchin.ai/assets/b216d077-c3be-47bb-ac4f-d1ea91033e80",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-ACC-002-S", price: 52000000, stock: 5, attributes: { size: "S" } },
      { sku: "RM-ACC-002-M", price: 52000000, stock: 6, attributes: { size: "M" } },
      { sku: "RM-ACC-002-L", price: 54000000, stock: 3, attributes: { size: "L" } },
    ],
  },

  // leather — چرم و دست‌دوز
  {
    title: "کیف دستی چرم طبیعی ناپا",
    slug: "nappa-leather-handbag",
    sku: "RM-LTH-001",
    categorySlug: "leather",
    price: 185000000,
    compareAtPrice: 210000000,
    currency: "IRR",
    stock: 7,
    active: true,
    description:
      "کیف دستی دوخته‌شده از چرم گاوی ناپا با آستر جیر و یراق برنجی.",
    images: [
      "https://api.joorchin.ai/assets/45ac1c57-8fd2-4d38-951e-696e8b16d52d",
    ],
    attributes: { color: "قهوه‌ای" },
    variants: [
      { sku: "RM-LTH-001-BRN", price: 185000000, stock: 3, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-LTH-001-BLK", price: 185000000, stock: 2, attributes: { color: "مشکی" } },
      { sku: "RM-LTH-001-CRM", price: 192000000, stock: 2, attributes: { color: "کرم" } },
    ],
  },
  {
    title: "ست کیف مدارک و جاکارتی چرمی",
    slug: "leather-cardholder-folio-set",
    sku: "RM-LTH-002",
    categorySlug: "leather",
    price: 74000000,
    currency: "IRR",
    stock: 15,
    active: true,
    description:
      "ست هدیه چرم دست‌دوز با دوخت موم‌زده و بسته‌بندی جعبه اختصاصی روما.",
    images: [
      "https://api.joorchin.ai/assets/0e736a01-83ac-435a-8146-9dc2877a36d9",
    ],
    attributes: { color: "قهوه‌ای" },
    variants: [
      { sku: "RM-LTH-002-BRN", price: 74000000, stock: 6, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-LTH-002-BLK", price: 74000000, stock: 5, attributes: { color: "مشکی" } },
      { sku: "RM-LTH-002-OLV", price: 76000000, stock: 4, attributes: { color: "زیتونی" } },
    ],
  },

  // scents — روایح و عطریات
  {
    title: "شمع معطر موم طبیعی وانیل و صندل",
    slug: "sandalwood-vanilla-beeswax-candle",
    sku: "RM-SCN-001",
    categorySlug: "scents",
    price: 36000000,
    currency: "IRR",
    stock: 22,
    active: true,
    description:
      "شمع دست‌ریز از موم زنبور عسل و اسانس چوب صندل و وانیل دودی با ۵۰ ساعت سوخت.",
    images: [
      "https://api.joorchin.ai/assets/2ba36a50-a7bb-436f-b077-907ae58b6711",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-SCN-001-M", price: 36000000, stock: 14, attributes: { size: "M" } },
      { sku: "RM-SCN-001-L", price: 54000000, stock: 8, attributes: { size: "L" } },
    ],
  },
  {
    title: "دیفیوزر چوبی رایحه سدر و عنبر",
    slug: "cedar-amber-reed-diffuser",
    sku: "RM-SCN-002",
    categorySlug: "scents",
    price: 49000000,
    currency: "IRR",
    stock: 16,
    active: true,
    description:
      "خوشبوکننده محیط با بطری شیشه‌ای کهربایی و چوب‌های راتان طبیعی.",
    images: [
      "https://api.joorchin.ai/assets/6594b13a-f9c0-4046-a5f4-7a811daf42f1",
    ],
  },

  // ceramics — سفال و سرامیک
  {
    title: "فنجان سرامیکی دست‌ساز لعاب خاکی",
    slug: "artisan-ceramic-espresso-cup",
    sku: "RM-CER-001",
    categorySlug: "ceramics",
    price: 24000000,
    currency: "IRR",
    stock: 24,
    active: true,
    description:
      "فنجان و نعلبکی سرامیکی پخته‌شده در کوره با لعاب مات خاکی.",
    images: [
      "https://api.joorchin.ai/assets/e88bd69f-a90c-4c8f-982c-c72d69326c64",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-CER-001-CRM", price: 24000000, stock: 10, attributes: { color: "کرم" } },
      { sku: "RM-CER-001-BRN", price: 24000000, stock: 8, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-CER-001-BLK", price: 25000000, stock: 6, attributes: { color: "مشکی" } },
    ],
  },
  {
    title: "ست ظروف سرامیکی استودیویی",
    slug: "studio-ceramic-tableware-set",
    sku: "RM-CER-002",
    categorySlug: "ceramics",
    price: 118000000,
    compareAtPrice: 135000000,
    currency: "IRR",
    stock: 8,
    active: true,
    description:
      "مجموعه ۶ تکه بشقاب و کاسه سرامیکی چرخ‌کاری‌شده با دست.",
    images: [
      "https://api.joorchin.ai/assets/192c0aa7-dfa6-47bc-bb0d-12a1beb54c69",
    ],
  },

  // lighting — نورپردازی
  {
    title: "چراغ رومیزی برنجی آتلیه",
    slug: "atelier-brass-table-lamp",
    sku: "RM-LMP-002",
    categorySlug: "lighting",
    price: 94000000,
    currency: "IRR",
    stock: 12,
    active: true,
    description:
      "چراغ رومیزی دست‌ساز با بدنه برنجی برس‌خورده و نور گرم محیطی.",
    images: [
      "https://api.joorchin.ai/assets/d701043b-0464-42a5-a8f4-f2fa38351afa",
    ],
    attributes: { color: "مسی" },
    variants: [
      { sku: "RM-LMP-002-COP", price: 94000000, stock: 7, attributes: { color: "مسی" } },
      { sku: "RM-LMP-002-BLK", price: 94000000, stock: 5, attributes: { color: "مشکی" } },
    ],
  },
  {
    title: "آباژور ایستاده پارچه‌ای کتان",
    slug: "linen-floor-lamp",
    sku: "RM-LMP-003",
    categorySlug: "lighting",
    price: 165000000,
    currency: "IRR",
    stock: 5,
    active: true,
    description:
      "آباژور ایستاده با شید کتان طبیعی و پایه فلزی مات برای گوشه مطالعه.",
    images: [
      "https://api.joorchin.ai/assets/a76ce9bf-3943-467a-bf7b-27b71dd2b45c",
    ],
  },

  // textiles — منسوجات
  {
    title: "فرش دستبافت پشمی مینیمال",
    slug: "minimal-wool-rug",
    sku: "RM-RUG-003",
    categorySlug: "textiles",
    price: 410000000,
    currency: "IRR",
    stock: 4,
    active: true,
    description:
      "فرش دستبافت پشم طبیعی با بافت نرم و رنگ‌آمیزی گرم و خنثی.",
    images: [
      "https://api.joorchin.ai/assets/c0325b11-8db3-4c4e-b34f-cf2d6c97b6ae",
    ],
    attributes: { size: "L" },
    variants: [
      { sku: "RM-RUG-003-M", price: 320000000, stock: 2, attributes: { size: "M" } },
      { sku: "RM-RUG-003-L", price: 410000000, stock: 2, attributes: { size: "L" } },
    ],
  },
  {
    title: "کوسن کتان ارگانیک بافت‌دار",
    slug: "organic-textured-linen-cushion",
    sku: "RM-TXT-006",
    categorySlug: "textiles",
    price: 29000000,
    currency: "IRR",
    stock: 25,
    active: true,
    description:
      "کوسن کتان ارگانیک شسته‌شده با پرز طبیعی و دوخت ظریف لبه‌ها.",
    images: [
      "https://api.joorchin.ai/assets/8979098d-3ad3-42f0-80c3-1ba0352e38b3",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-TXT-006-CRM", price: 29000000, stock: 10, attributes: { color: "کرم" } },
      { sku: "RM-TXT-006-SFR", price: 29000000, stock: 8, attributes: { color: "خردلی" } },
      { sku: "RM-TXT-006-OLV", price: 29000000, stock: 7, attributes: { color: "زیتونی" } },
    ],
  },
  {
    title: "شال مبل پشم مرینوس با رنگرزی گیاهی",
    slug: "merino-wool-throw-blanket",
    sku: "RM-TXT-007",
    categorySlug: "textiles",
    price: 82000000,
    currency: "IRR",
    stock: 11,
    active: true,
    description:
      "شال مبل گرم و سبک با بافت دست و ریشه‌های تابیده‌شده.",
    images: [
      "https://api.joorchin.ai/assets/08a25504-7969-4a1e-9aae-b9b268f6dfc5",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-TXT-007-CRM", price: 82000000, stock: 5, attributes: { color: "کرم" } },
      { sku: "RM-TXT-007-BRN", price: 82000000, stock: 3, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-TXT-007-GRY", price: 82000000, stock: 3, attributes: { color: "طوسی" } },
    ],
  },

  // decor — دکور
  {
    title: "گلدان سرامیکی مات دست‌ساز",
    slug: "handmade-matte-ceramic-vase",
    sku: "RM-DEC-004",
    categorySlug: "decor",
    price: 48000000,
    currency: "IRR",
    stock: 18,
    active: true,
    description:
      "گلدان سرامیکی لعاب مات با فرم مجسمه‌گون، مناسب کنسول و میز ناهارخوری.",
    images: [
      "https://api.joorchin.ai/assets/e1039ceb-dfde-4e45-9737-fe1d3a2c1267",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-DEC-004-S", price: 38000000, stock: 6, attributes: { size: "S" } },
      { sku: "RM-DEC-004-M", price: 48000000, stock: 8, attributes: { size: "M" } },
      { sku: "RM-DEC-004-L", price: 62000000, stock: 4, attributes: { size: "L" } },
    ],
  },
  {
    title: "سینی پذیرایی سنگ مرمر و برنج",
    slug: "marble-brass-serving-tray",
    sku: "RM-DEC-005",
    categorySlug: "decor",
    price: 76000000,
    currency: "IRR",
    stock: 9,
    active: true,
    description:
      "سینی دکوراتیو سنگ مرمر طبیعی با دسته‌های برنجی توپر.",
    images: [
      "https://api.joorchin.ai/assets/2fa3c442-efa1-4407-96b3-42e419c646ef",
      "https://api.joorchin.ai/assets/b96278c2-d889-4d1e-92d2-0149e0b67c19",
      "https://api.joorchin.ai/assets/3c06f95d-486e-4e9d-b45f-2c69b069a0f1",
    ],
    attributes: { color: "سفید" },
    variants: [
      { sku: "RM-DEC-005-WHT", price: 76000000, stock: 5, attributes: { color: "سفید" } },
      { sku: "RM-DEC-005-BLK", price: 79000000, stock: 4, attributes: { color: "مشکی" } },
    ],
  },

  // Additional items across all categories + new, popular, seasonal
  {
    title: "آینه رومیزی قاب برنجی آتلیه",
    slug: "atelier-brass-table-mirror",
    sku: "RM-LIV-004",
    categorySlug: "living",
    price: 64000000,
    currency: "IRR",
    stock: 10,
    active: true,
    description: "آینه رومیزی دوطرفه با قاب برنجی مات و پایه سنگین، مناسب میز کنسول و آرایش.",
    images: [
      "https://api.joorchin.ai/assets/3c06f95d-486e-4e9d-b45f-2c69b069a0f1",
      "https://api.joorchin.ai/assets/d3562351-8f91-4647-9edd-d20b24d7a4dc",
    ],
    attributes: { color: "مسی" },
    variants: [
      { sku: "RM-LIV-004-COP", price: 64000000, stock: 6, attributes: { color: "مسی" } },
      { sku: "RM-LIV-004-BLK", price: 64000000, stock: 4, attributes: { color: "مشکی" } },
    ],
  },
  {
    title: "انگشتر مینیمال نقره و روکش طلا",
    slug: "minimal-gold-signet-ring",
    sku: "RM-ACC-003",
    categorySlug: "accessories",
    price: 45000000,
    currency: "IRR",
    stock: 15,
    active: true,
    description: "انگشتر سیگنت ظریف با پرداخت آینه‌ای و آبکاری طلای ۱۸ عیار.",
    images: [
      "https://api.joorchin.ai/assets/a92c7565-cabe-4421-9bba-a468e72ed729",
      "https://api.joorchin.ai/assets/f92be64a-4d37-4c13-9a08-e06a11ee0cae",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-ACC-003-S", price: 45000000, stock: 5, attributes: { size: "S" } },
      { sku: "RM-ACC-003-M", price: 45000000, stock: 6, attributes: { size: "M" } },
      { sku: "RM-ACC-003-L", price: 45000000, stock: 4, attributes: { size: "L" } },
    ],
  },
  {
    title: "کیف دوشی چرم دست‌دوز روزمره",
    slug: "everyday-stitched-leather-tote",
    sku: "RM-LTH-003",
    categorySlug: "leather",
    price: 215000000,
    compareAtPrice: 240000000,
    currency: "IRR",
    stock: 6,
    active: true,
    description: "کیف دوشی جادار از چرم گاوی طبیعی با بند پهن و جیب داخلی لپ‌تاپ.",
    images: [
      "https://api.joorchin.ai/assets/79be0ccc-7885-4ad1-98ec-0c0c572f1460",
      "https://api.joorchin.ai/assets/45ac1c57-8fd2-4d38-951e-696e8b16d52d",
    ],
    attributes: { color: "قهوه‌ای" },
    variants: [
      { sku: "RM-LTH-003-BRN", price: 215000000, stock: 4, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-LTH-003-BLK", price: 215000000, stock: 2, attributes: { color: "مشکی" } },
    ],
  },
  {
    title: "اسپری خوشبوکننده پارچه و فضا رایحه انجیر",
    slug: "wild-fig-linen-room-mist",
    sku: "RM-SCN-003",
    categorySlug: "scents",
    price: 32000000,
    currency: "IRR",
    stock: 20,
    active: true,
    description: "اسپری طبیعی با عصاره برگ انجیر و چوب سدر، مناسب ملحفه، پرده و فضای نشیمن.",
    images: [
      "https://api.joorchin.ai/assets/4023f0a6-b9cf-4dca-a162-07648a1a1aae",
      "https://api.joorchin.ai/assets/2ba36a50-a7bb-436f-b077-907ae58b6711",
    ],
  },
  {
    title: "قوری و وارمر سرامیکی چرخ‌کاری‌شده",
    slug: "wheel-thrown-ceramic-teapot",
    sku: "RM-CER-003",
    categorySlug: "ceramics",
    price: 89000000,
    currency: "IRR",
    stock: 9,
    active: true,
    description: "قوری سرامیکی دست‌ساز با دسته بامبو و لعاب مات مقاوم در برابر حرارت.",
    images: [
      "https://api.joorchin.ai/assets/192c0aa7-dfa6-47bc-bb0d-12a1beb54c69",
      "https://api.joorchin.ai/assets/e88bd69f-a90c-4c8f-982c-c72d69326c64",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-CER-003-CRM", price: 89000000, stock: 5, attributes: { color: "کرم" } },
      { sku: "RM-CER-003-BRN", price: 89000000, stock: 4, attributes: { color: "قهوه‌ای" } },
    ],
  },
  {
    title: "دیوارکوب نوری برنجی و شیشه مات",
    slug: "brass-opal-wall-sconce",
    sku: "RM-LMP-004",
    categorySlug: "lighting",
    price: 112000000,
    currency: "IRR",
    stock: 7,
    active: true,
    description: "چراغ دیواری مدرن با حباب شیشه شیری و پایه برنجی برس‌خورده.",
    images: [
      "https://api.joorchin.ai/assets/a76ce9bf-3943-467a-bf7b-27b71dd2b45c",
      "https://api.joorchin.ai/assets/d701043b-0464-42a5-a8f4-f2fa38351afa",
    ],
  },
  {
    title: "رومیزی کتان شسته‌شده فرانسوی",
    slug: "stonewashed-linen-tablecloth",
    sku: "RM-TXT-008",
    categorySlug: "textiles",
    price: 68000000,
    currency: "IRR",
    stock: 14,
    active: true,
    description: "رومیزی تمام کتان ارگانیک با بافت نرم و لبه‌دوزی پهن، مناسب میز ۶ تا ۸ نفره.",
    images: [
      "https://api.joorchin.ai/assets/58fd1d36-ad87-4be1-9467-ea4762c60729",
      "https://api.joorchin.ai/assets/ddf3843d-4d8f-4130-b6f4-8cb4015f6077",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-TXT-008-CRM", price: 68000000, stock: 8, attributes: { color: "کرم" } },
      { sku: "RM-TXT-008-OLV", price: 68000000, stock: 6, attributes: { color: "زیتونی" } },
    ],
  },
  {
    title: "ست زیرلیوانی چوب گردو و برنج",
    slug: "walnut-brass-coaster-set",
    sku: "RM-DEC-006",
    categorySlug: "decor",
    price: 26000000,
    currency: "IRR",
    stock: 22,
    active: true,
    description: "ست ۴ عددی زیرلیوانی از چوب گردوی طبیعی با اینله برنجی و پوشش ضدآب.",
    images: [
      "https://api.joorchin.ai/assets/47ca6a7c-074e-4e1c-8d31-d52d5311785a",
      "https://api.joorchin.ai/assets/2fa3c442-efa1-4407-96b3-42e419c646ef",
    ],
  },

  // new — تازه‌ها
  {
    title: "سبد حصیری دست‌بافت با دسته چرمی",
    slug: "handwoven-wicker-leather-basket",
    sku: "RM-NEW-001",
    categorySlug: "new",
    price: 58000000,
    currency: "IRR",
    stock: 12,
    active: true,
    isNew: true,
    description: "سبد نظم‌دهنده دست‌بافت از الیاف طبیعی راتان با دسته‌های چرم گاوی دوخته‌شده.",
    images: [
      "https://api.joorchin.ai/assets/68e7bef1-ff39-431b-b9f6-3da70d89d3b4",
      "https://api.joorchin.ai/assets/8e44d98c-e8de-4cc9-942e-de41b614e1f1",
    ],
    attributes: { size: "M" },
    variants: [
      { sku: "RM-NEW-001-M", price: 58000000, stock: 7, attributes: { size: "M" } },
      { sku: "RM-NEW-001-L", price: 72000000, stock: 5, attributes: { size: "L" } },
    ],
  },
  {
    title: "ساعت رومیزی مینیمال چوب و برنج",
    slug: "minimal-wood-brass-desk-clock",
    sku: "RM-NEW-002",
    categorySlug: "new",
    price: 79000000,
    currency: "IRR",
    stock: 9,
    active: true,
    isNew: true,
    description: "ساعت رومیزی بی‌صدا با موتور آرام‌گرد و بدنه یکپارچه چوب راش و عقربه‌های برنجی.",
    images: [
      "https://api.joorchin.ai/assets/cd7373e1-66cf-46fb-89d2-e46028a0d377",
      "https://api.joorchin.ai/assets/914a4456-42c2-4440-804d-a663c1b48f69",
    ],
  },

  // popular — پرفروش
  {
    title: "ماگ سرامیکی دست‌ساز لعاب برفکی",
    slug: "speckled-ceramic-atelier-mug",
    sku: "RM-POP-001",
    categorySlug: "popular",
    price: 22000000,
    compareAtPrice: 26000000,
    currency: "IRR",
    stock: 30,
    active: true,
    description: "پرفروش‌ترین ماگ استودیو روما با لعاب کک‌ومکی طبیعی و دسته ارگونومیک.",
    images: [
      "https://api.joorchin.ai/assets/e88bd69f-a90c-4c8f-982c-c72d69326c64",
      "https://api.joorchin.ai/assets/192c0aa7-dfa6-47bc-bb0d-12a1beb54c69",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-POP-001-CRM", price: 22000000, stock: 16, attributes: { color: "کرم" } },
      { sku: "RM-POP-001-BRN", price: 22000000, stock: 14, attributes: { color: "قهوه‌ای" } },
    ],
  },
  {
    title: "دفترچه جلد پارچه‌ای کتان آتلیه",
    slug: "linen-hardcover-atelier-notebook",
    sku: "RM-POP-002",
    categorySlug: "popular",
    price: 19500000,
    currency: "IRR",
    stock: 25,
    active: true,
    description: "دفترچه یادداشت جلد سخت با روکش پارچه کتان و کاغذ کرم ۱۲۰ گرمی بدون اسید.",
    images: [
      "https://api.joorchin.ai/assets/e26c734e-fd69-4981-9d3d-c5c8327a840f",
      "https://images.unsplash.com/photo-1532012164546-f432f2e3777f?w=900&q=80&auto=format&fit=crop",
    ],
    attributes: { color: "کرم" },
    variants: [
      { sku: "RM-POP-002-CRM", price: 19500000, stock: 15, attributes: { color: "کرم" } },
      { sku: "RM-POP-002-OLV", price: 19500000, stock: 10, attributes: { color: "زیتونی" } },
    ],
  },

  // seasonal — فصلی
  {
    title: "شال گردن کشمیر و پشم دست‌بافت",
    slug: "seasonal-cashmere-wool-scarf",
    sku: "RM-SEA-001",
    categorySlug: "seasonal",
    price: 92000000,
    compareAtPrice: 105000000,
    currency: "IRR",
    stock: 11,
    active: true,
    description: "شال گرم فصلی از ترکیب پشم و کشمیر لطیف با رنگ‌بندی خاکی و پاییزی.",
    images: [
      "https://api.joorchin.ai/assets/08a25504-7969-4a1e-9aae-b9b268f6dfc5",
      "https://api.joorchin.ai/assets/2a1ef2fb-e4f4-43f8-9b10-343a0101054f",
    ],
    attributes: { color: "قهوه‌ای" },
    variants: [
      { sku: "RM-SEA-001-BRN", price: 92000000, stock: 6, attributes: { color: "قهوه‌ای" } },
      { sku: "RM-SEA-001-CRM", price: 92000000, stock: 5, attributes: { color: "کرم" } },
    ],
  },
  {
    title: "پک هدیه شمع و عود زمستانی روما",
    slug: "winter-candle-incense-gift-box",
    sku: "RM-SEA-002",
    categorySlug: "seasonal",
    price: 69000000,
    currency: "IRR",
    stock: 14,
    active: true,
    description: "بسته فصلی شامل شمع موم طبیعی دارچین و پرتقال، عود دست‌ساز و جاعودی سرامیکی.",
    images: [
      "https://api.joorchin.ai/assets/2ba36a50-a7bb-436f-b077-907ae58b6711",
      "https://api.joorchin.ai/assets/4023f0a6-b9cf-4dca-a162-07648a1a1aae",
    ],
  },
];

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

async function upsertCategories(client) {
  const existing = await client.site
    .plugin("ecommerce")
    .records("category")
    .list({ limit: 100 });
  const bySlug = new Map(existing.map((c) => [c.slug, c]));
  const catRecords = client.backoffice.plugin("ecommerce").records("category");

  for (const cat of SAMPLE_CATEGORIES) {
    const found = bySlug.get(cat.slug);
    if (found) {
      const id = found._id || found.id;
      const updated = await catRecords.update(id, cat);
      bySlug.set(cat.slug, updated || { ...found, ...cat });
      console.log(`Category updated: ${cat.name} (${cat.slug})`);
    } else {
      const created = await catRecords.create(cat);
      bySlug.set(cat.slug, created);
      console.log(`Category created: ${cat.name} (${cat.slug})`);
    }
  }

  return new Map(
    Array.from(bySlug.entries()).map(([slug, c]) => [slug, c._id || c.id]),
  );
}

async function main() {
  const client = createClient({
    appId: APP_ID,
    serverUrl: SERVER_URL,
    tokenStorageKey: `joorchin_seed_token:${APP_ID}`,
  });

  await authenticate(client);

  const categoryBySlug = FROM_ENTITIES
    ? new Map(
        (
          await client.site
            .plugin("ecommerce")
            .records("category")
            .list({ limit: 100 })
        ).map((c) => [c.slug, c._id || c.id]),
      )
    : await upsertCategories(client);

  const existing = await client.backoffice.ecommerce.listCatalogProducts({
    limit: 200,
  });
  const existingBySlug = new Map(
    existing.map((p) => [p.slug || p.title, p._id || p.id]),
  );

  let sourceProducts = SAMPLE_PRODUCTS;
  if (FROM_ENTITIES) {
    const entityRows = await client.entities.product.list({ limit: 200 });
    console.log(`Found ${entityRows.length} rows in entities/product.`);
    sourceProducts = entityRows.map((row) => ({
      ...row,
      active: row.active ?? true,
      currency: row.currency || "IRR",
      stock: row.stock ?? 10,
    }));
  }

  let savedCount = 0;
  for (const item of sourceProducts) {
    const { categorySlug, ...rest } = item;
    const categoryId =
      rest.categoryId ||
      (categorySlug ? categoryBySlug.get(categorySlug) : undefined);
    const existingId = existingBySlug.get(rest.slug || rest.title);

    const payload = {
      ...(existingId ? { _id: existingId } : {}),
      ...rest,
      ...(categoryId ? { categoryId } : {}),
    };

    const result = await client.backoffice.ecommerce.saveProduct(payload);
    savedCount += 1;
    console.log(
      `${existingId ? "Product updated" : "Product created"}: ${result?.title || rest.title} (${result?._id || result?.id || "ok"})`,
    );
  }

  console.log(
    `Done. Upserted ${savedCount} products into app ${APP_ID} (${SERVER_URL}).`,
  );
}

main().catch((err) => {
  console.error("Seed failed:", err?.message || err);
  if (err?.data) console.error("Details:", JSON.stringify(err.data));
  process.exit(1);
});
