/**
 * Category image resolution for RUMA storefront.
 * Prioritizes valid server-provided category images (skipping SVG/placeholder seeds)
 * and falls back to curated high-resolution editorial photography matched by
 * category slug, title keywords, or a deterministic editorial pool.
 */

const CATEGORY_EDITORIAL_IMAGES = {
  living:
    'https://api.joorchin.ai/assets/b9d243ed-5ccb-42fb-87ab-57bcc1cb8d6e',
  lighting:
    'https://api.joorchin.ai/assets/9cf2fedc-3729-46dc-a231-d5b0ffbc6291',
  textile:
    'https://api.joorchin.ai/assets/56ea8f5b-c20c-40ed-8b90-ada0f43bc0de',
  decor:
    'https://api.joorchin.ai/assets/89fc45d5-4f30-4bb4-bb5c-3eb9a6877e9c',
  accessories:
    'https://api.joorchin.ai/assets/8cab1f29-abfd-472f-83c4-d9970ddeac27',
  ceramic:
    'https://api.joorchin.ai/assets/122599e4-f6b7-4d3a-9e53-cc3cb1b24343',
  candle:
    'https://api.joorchin.ai/assets/c7642ac6-56ba-45a5-a16d-80edf0e55740',
  desk:
    'https://api.joorchin.ai/assets/000dc5f3-63cb-4f7d-b08b-215ad1f9ddcb',
  scarf:
    'https://api.joorchin.ai/assets/e4dcb077-7fbe-4e7b-a64a-272ef4c4288a',
  mirror:
    'https://api.joorchin.ai/assets/9db2beb4-4d12-4aa0-8653-6cdc63bab4bd',
  wallArt:
    'https://api.joorchin.ai/assets/aad8b6a6-d090-4fba-9fa8-8af7d92a6939',
  leather:
    'https://api.joorchin.ai/assets/5f84c8ab-4547-4914-83f9-913be4e63987',
  wood:
    'https://api.joorchin.ai/assets/ce8ad786-a726-4dff-a56b-efef5a989c9b',
  stationery:
    'https://api.joorchin.ai/assets/a2d78719-8bca-4408-9044-215b62761ee9',
  tech:
    'https://api.joorchin.ai/assets/57c4c3af-544a-4184-a429-3890ebbfff3d',
};

const EDITORIAL_POOL = [
  CATEGORY_EDITORIAL_IMAGES.living,
  CATEGORY_EDITORIAL_IMAGES.lighting,
  CATEGORY_EDITORIAL_IMAGES.decor,
  CATEGORY_EDITORIAL_IMAGES.textile,
  CATEGORY_EDITORIAL_IMAGES.accessories,
  CATEGORY_EDITORIAL_IMAGES.ceramic,
  CATEGORY_EDITORIAL_IMAGES.candle,
  CATEGORY_EDITORIAL_IMAGES.desk,
  CATEGORY_EDITORIAL_IMAGES.scarf,
  CATEGORY_EDITORIAL_IMAGES.wallArt,
  CATEGORY_EDITORIAL_IMAGES.leather,
  CATEGORY_EDITORIAL_IMAGES.wood,
];

function isValidImageUrl(src) {
  if (!src || typeof src !== 'string') return false;
  const lower = src.toLowerCase();
  return (
    !lower.startsWith('data:image/svg') &&
    !lower.includes('svg+xml') &&
    !lower.includes('.svg') &&
    !lower.includes('placeholder')
  );
}

/**
 * Resolves a high-resolution editorial image for a store category.
 */
export function resolveCategoryImage(category, index = 0) {
  if (category) {
    const serverSrc =
      category.image || category.thumbnail || category.cover || category.banner;
    if (isValidImageUrl(serverSrc)) {
      return serverSrc;
    }

    const slug = String(category.slug || category.id || '').toLowerCase();
    const title = String(category.title || category.name || category.label || '').toLowerCase();
    const haystack = `${slug} ${title}`;

    if (haystack.includes('living') || haystack.includes('نشیمن') || haystack.includes('خانه') || haystack.includes('چیدمان')) {
      return CATEGORY_EDITORIAL_IMAGES.living;
    }
    if (haystack.includes('light') || haystack.includes('نور') || haystack.includes('چراغ') || haystack.includes('آباژور')) {
      return CATEGORY_EDITORIAL_IMAGES.lighting;
    }
    if (haystack.includes('textile') || haystack.includes('منسوج') || haystack.includes('پارچه') || haystack.includes('کوسن') || haystack.includes('رومیزی')) {
      return CATEGORY_EDITORIAL_IMAGES.textile;
    }
    if (haystack.includes('scarf') || haystack.includes('شال') || haystack.includes('پوشاک')) {
      return CATEGORY_EDITORIAL_IMAGES.scarf;
    }
    if (haystack.includes('ceramic') || haystack.includes('سرامیک') || haystack.includes('سفال') || haystack.includes('ظروف') || haystack.includes('ماگ')) {
      return CATEGORY_EDITORIAL_IMAGES.ceramic;
    }
    if (haystack.includes('candle') || haystack.includes('شمع') || haystack.includes('عطر') || haystack.includes('رایحه')) {
      return CATEGORY_EDITORIAL_IMAGES.candle;
    }
    if (haystack.includes('decor') || haystack.includes('دکور') || haystack.includes('تزئین') || haystack.includes('گلدان')) {
      return CATEGORY_EDITORIAL_IMAGES.decor;
    }
    if (haystack.includes('accessor') || haystack.includes('اکسسوری') || haystack.includes('زیور') || haystack.includes('بست')) {
      return CATEGORY_EDITORIAL_IMAGES.accessories;
    }
    if (haystack.includes('leather') || haystack.includes('چرم') || haystack.includes('کیف')) {
      return CATEGORY_EDITORIAL_IMAGES.leather;
    }
    if (haystack.includes('desk') || haystack.includes('میز') || haystack.includes('کار') || haystack.includes('اداری')) {
      return CATEGORY_EDITORIAL_IMAGES.desk;
    }
    if (haystack.includes('stationery') || haystack.includes('تحریر') || haystack.includes('دفتر') || haystack.includes('کتاب')) {
      return CATEGORY_EDITORIAL_IMAGES.stationery;
    }
    if (haystack.includes('wood') || haystack.includes('چوب') || haystack.includes('قاب')) {
      return CATEGORY_EDITORIAL_IMAGES.wood;
    }
    if (haystack.includes('mirror') || haystack.includes('آینه')) {
      return CATEGORY_EDITORIAL_IMAGES.mirror;
    }
    if (haystack.includes('art') || haystack.includes('تابلو') || haystack.includes('هنر')) {
      return CATEGORY_EDITORIAL_IMAGES.wallArt;
    }
    if (haystack.includes('tech') || haystack.includes('دیجیتال') || haystack.includes('الکترونیک')) {
      return CATEGORY_EDITORIAL_IMAGES.tech;
    }
  }

  return EDITORIAL_POOL[index % EDITORIAL_POOL.length];
}
