/**
 * Category image resolution for RUMA storefront.
 * Prioritizes valid server-provided category images (skipping SVG/placeholder seeds)
 * and falls back to curated high-resolution editorial photography matched by
 * category slug, title keywords, or a deterministic editorial pool.
 */

const CATEGORY_EDITORIAL_IMAGES = {
  living:
    'https://api.joorchin.ai/assets/227b3b1d-7a78-4f23-94c9-cd8ce5f36d68',
  lighting:
    'https://api.joorchin.ai/assets/eae50475-a70e-479c-9f21-4b87ae3383ca',
  textile:
    'https://api.joorchin.ai/assets/46f917f4-0aa4-42b0-9ec6-761e08b9dfae',
  decor:
    'https://api.joorchin.ai/assets/e4e61cd8-d73c-4c2a-ba54-ed41256509de',
  accessories:
    'https://api.joorchin.ai/assets/ce2a2c3e-58a9-4993-96c1-49a7b24780b3',
  ceramic:
    'https://api.joorchin.ai/assets/d8af8b9e-adce-496d-b77c-71037b905a52',
  candle:
    'https://api.joorchin.ai/assets/9ec8485c-6edb-4cd0-a770-da7ff789812e',
  desk:
    'https://api.joorchin.ai/assets/0e736a01-83ac-435a-8146-9dc2877a36d9',
  scarf:
    'https://api.joorchin.ai/assets/23cb6fa3-4544-4381-9c41-24c378d2e6ba',
  mirror:
    'https://api.joorchin.ai/assets/1c444fab-c415-4fd1-990e-f7a1b8549a03',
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
