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
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "accessories",
    name: "اکسسوری و زیورآلات",
    order: 1,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "leather",
    name: "چرم و دست‌دوز",
    order: 2,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "scents",
    name: "روایح و عطریات",
    order: 3,
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "ceramics",
    name: "سفال و سرامیک",
    order: 4,
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "lighting",
    name: "نورپردازی",
    order: 5,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "textiles",
    name: "منسوجات",
    order: 6,
    image:
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "decor",
    name: "دکور",
    order: 7,
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "new",
    name: "تازه‌ها",
    order: 8,
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "popular",
    name: "پرفروش",
    order: 9,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80&auto=format&fit=crop",
  },
  {
    slug: "seasonal",
    name: "فصلی",
    order: 10,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1600166898405-da9535204843?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80&auto=format&fit=crop",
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
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?w=900&q=80&auto=format&fit=crop",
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
