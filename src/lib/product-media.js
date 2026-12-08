/**
 * Curated editorial product photography catalog for RUMA.
 * Provides high-resolution Unsplash photography with secondary hover images
 * when products lack photography or use interim seed SVGs.
 */

export const PRODUCT_MEDIA_FALLBACKS = {
  'wood-frame': {
    image: 'https://api.joorchin.ai/assets/ce8ad786-a726-4dff-a56b-efef5a989c9b',
    hoverImage: 'https://api.joorchin.ai/assets/5e8ef4bb-890a-4d90-ac06-7dc49e0465bb',
  },
  'wicker-basket': {
    image: 'https://api.joorchin.ai/assets/44172d4e-e187-41b5-acdf-c063246f9b91',
    hoverImage: 'https://api.joorchin.ai/assets/b5bcc277-fce9-49cd-bb2a-62a00091cc57',
  },
  'table-mirror': {
    image: 'https://api.joorchin.ai/assets/1c444fab-c415-4fd1-990e-f7a1b8549a03',
    hoverImage: 'https://api.joorchin.ai/assets/d6f68f7f-67c4-4b91-a5b4-cb88c4b96421',
  },
  'linen-tablecloth': {
    image: 'https://api.joorchin.ai/assets/23cb6fa3-4544-4381-9c41-24c378d2e6ba',
    hoverImage: 'https://api.joorchin.ai/assets/a76ce9bf-3943-467a-bf7b-27b71dd2b45c',
  },
  'wall-print': {
    image: 'https://api.joorchin.ai/assets/aad8b6a6-d090-4fba-9fa8-8af7d92a6939',
    hoverImage: 'https://api.joorchin.ai/assets/51dc9c4f-f894-4713-a3bb-2066606d5ce1',
  },
  'small-vase': {
    image: 'https://api.joorchin.ai/assets/08a25504-7969-4a1e-9aae-b9b268f6dfc5',
    hoverImage: 'https://api.joorchin.ai/assets/d8af8b9e-adce-496d-b77c-71037b905a52',
  },
  'scented-candle': {
    image: 'https://api.joorchin.ai/assets/9ec8485c-6edb-4cd0-a770-da7ff789812e',
    hoverImage: 'https://api.joorchin.ai/assets/d3562351-8f91-4647-9edd-d20b24d7a4dc',
  },
  'fabric-cushion': {
    image: 'https://api.joorchin.ai/assets/a76ce9bf-3943-467a-bf7b-27b71dd2b45c',
    hoverImage: 'https://api.joorchin.ai/assets/227b3b1d-7a78-4f23-94c9-cd8ce5f36d68',
  },
  'wood-coaster': {
    image: 'https://api.joorchin.ai/assets/a8d2976d-9c99-4eb2-85c9-9444ce8e8cc9',
    hoverImage: 'https://api.joorchin.ai/assets/e3c6b88b-8314-4ef1-b56c-0989ca078189',
  },
  'simple-headphone': {
    image: 'https://api.joorchin.ai/assets/57c4c3af-544a-4184-a429-3890ebbfff3d',
    hoverImage: 'https://api.joorchin.ai/assets/9a95c8e2-2a73-499d-9cc2-9e01b4cbeb11',
  },
  'pocket-powerbank': {
    image: 'https://api.joorchin.ai/assets/8f731c88-1181-467d-9d6f-718858c2393e',
    hoverImage: 'https://api.joorchin.ai/assets/585c5f4e-9a3e-46d2-b4a9-810ef7cc1530',
  },
  'desk-lamp': {
    image: 'https://api.joorchin.ai/assets/eae50475-a70e-479c-9f21-4b87ae3383ca',
    hoverImage: 'https://api.joorchin.ai/assets/eae50475-a70e-479c-9f21-4b87ae3383ca',
  },
  'storage-box': {
    image: 'https://api.joorchin.ai/assets/00ebdc36-4fdf-4a69-9e4f-3b70e01595ed',
    hoverImage: 'https://images.unsplash.com/photo-1595079672139-2a71d87e0407?w=800&q=80&auto=format&fit=crop',
  },
  'metal-keychain': {
    image: 'https://api.joorchin.ai/assets/39fb529b-53a3-4705-b5e4-47f49c92bf41',
    hoverImage: 'https://api.joorchin.ai/assets/5f84c8ab-4547-4914-83f9-913be4e63987',
  },
  'desk-clock': {
    image: 'https://api.joorchin.ai/assets/dcda2530-fdb9-4122-8e1c-ddee43c8766b',
    hoverImage: 'https://api.joorchin.ai/assets/d6959dc3-dfb6-4665-9f2a-b74e1ccd4582',
  },
  'ceramic-mug': {
    image: 'https://api.joorchin.ai/assets/e4e61cd8-d73c-4c2a-ba54-ed41256509de',
    hoverImage: 'https://api.joorchin.ai/assets/d8af8b9e-adce-496d-b77c-71037b905a52',
  },
  'mouse-pad': {
    image: 'https://api.joorchin.ai/assets/395fec05-4357-4a80-8844-afad57548d99',
    hoverImage: 'https://api.joorchin.ai/assets/8d6ba2fb-3a83-4982-a537-714c19af088c',
  },
  'double-wall-glass': {
    image: 'https://api.joorchin.ai/assets/d65a8465-ceb5-4ca8-a62c-fe76909ffa3e',
    hoverImage: 'https://api.joorchin.ai/assets/db05b4cf-b2da-4de8-b275-b918880feb1a',
  },
  'cotton-socks': {
    image: 'https://api.joorchin.ai/assets/dbc9ba48-e330-48b7-bbf4-2a19a66aa049',
    hoverImage: 'https://api.joorchin.ai/assets/29ec27ad-e0d4-408f-bf48-c28b56c3aa95',
  },
  'leather-cardholder': {
    image: 'https://api.joorchin.ai/assets/ce2a2c3e-58a9-4993-96c1-49a7b24780b3',
    hoverImage: 'https://api.joorchin.ai/assets/ce2a2c3e-58a9-4993-96c1-49a7b24780b3',
  },
  'hardcover-notebook': {
    image: 'https://api.joorchin.ai/assets/a2d78719-8bca-4408-9044-215b62761ee9',
    hoverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?w=800&q=80&auto=format&fit=crop',
  },
  'steel-bottle': {
    image: 'https://api.joorchin.ai/assets/a2faa02e-54f9-4ad4-8666-e72d94341d55',
    hoverImage: 'https://api.joorchin.ai/assets/e3c6b88b-8314-4ef1-b56c-0989ca078189',
  },
  'cotton-scarf': {
    image: 'https://api.joorchin.ai/assets/b96dd0f7-4218-4749-bc1d-3e471ebc9117',
    hoverImage: 'https://api.joorchin.ai/assets/8f9ca615-b663-4ae9-8f43-ee707d23408f',
  },
  'daily-bag': {
    image: 'https://api.joorchin.ai/assets/5f84c8ab-4547-4914-83f9-913be4e63987',
    hoverImage: 'https://api.joorchin.ai/assets/b6aa378d-22cc-47ea-8ce9-c3698604edd8',
  },
};

/**
 * Resolves the primary matching fallback entry for a product by slug or title keywords.
 */
export function getProductFallbackMedia(product) {
  if (!product) return null;
  const key = product.slug || product.productId || product.id;
  if (key && PRODUCT_MEDIA_FALLBACKS[key]) {
    return PRODUCT_MEDIA_FALLBACKS[key];
  }

  const title = product.title || '';
  if (title.includes('مرمر') || title.includes('سینی')) {
    return {
      image: 'https://api.joorchin.ai/assets/2fa3c442-efa1-4407-96b3-42e419c646ef',
      hoverImage: 'https://api.joorchin.ai/assets/b96278c2-d889-4d1e-92d2-0149e0b67c19',
      extraImages: ['https://api.joorchin.ai/assets/3c06f95d-486e-4e9d-b45f-2c69b069a0f1'],
    };
  }
  if (title.includes('تراورتن') || title.includes('جلو مبلی')) {
    return {
      image: 'https://api.joorchin.ai/assets/0ff18fba-553d-47ad-9c6d-1da7d735f1b0',
      hoverImage: 'https://api.joorchin.ai/assets/8979098d-3ad3-42f0-80c3-1ba0352e38b3',
      extraImages: ['https://api.joorchin.ai/assets/b96278c2-d889-4d1e-92d2-0149e0b67c19'],
    };
  }
  if (title.includes('بوکله') || title.includes('صندلی')) {
    return {
      image: 'https://api.joorchin.ai/assets/667c31cb-fd28-4c93-bebd-bf93de30b840',
      hoverImage: 'https://api.joorchin.ai/assets/8979098d-3ad3-42f0-80c3-1ba0352e38b3',
      extraImages: ['https://api.joorchin.ai/assets/2e40a699-cefb-4b59-a99f-80179f3ca513'],
    };
  }
  if (title.includes('میز تحریر') || title.includes('گردو')) {
    return {
      image: 'https://api.joorchin.ai/assets/29f9eced-faef-4db4-9115-5855ffcd47ce',
      hoverImage: 'https://api.joorchin.ai/assets/350fd1fe-3d0d-45b1-b566-e9c2578e272e',
    };
  }
  if (title.includes('گوشواره') || title.includes('دستبند') || title.includes('انگشتر')) {
    return {
      image: 'https://api.joorchin.ai/assets/f92be64a-4d37-4c13-9a08-e06a11ee0cae',
      hoverImage: 'https://api.joorchin.ai/assets/b216d077-c3be-47bb-ac4f-d1ea91033e80',
      extraImages: ['https://api.joorchin.ai/assets/a92c7565-cabe-4421-9bba-a468e72ed729'],
    };
  }
  if (title.includes('دیفیوزر')) {
    return {
      image: 'https://api.joorchin.ai/assets/6594b13a-f9c0-4046-a5f4-7a811daf42f1',
      hoverImage: 'https://api.joorchin.ai/assets/2ba36a50-a7bb-436f-b077-907ae58b6711',
    };
  }
  if (title.includes('فرش')) {
    return {
      image: 'https://api.joorchin.ai/assets/c0325b11-8db3-4c4e-b34f-cf2d6c97b6ae',
      hoverImage: 'https://api.joorchin.ai/assets/58fd1d36-ad87-4be1-9467-ea4762c60729',
    };
  }
  if (title.includes('ظروف سرامیکی')) {
    return {
      image: 'https://api.joorchin.ai/assets/192c0aa7-dfa6-47bc-bb0d-12a1beb54c69',
      hoverImage: 'https://api.joorchin.ai/assets/e88bd69f-a90c-4c8f-982c-c72d69326c64',
    };
  }
  if (title.includes('قاب')) return PRODUCT_MEDIA_FALLBACKS['wood-frame'];
  if (title.includes('حصیری') || title.includes('سبد')) return PRODUCT_MEDIA_FALLBACKS['wicker-basket'];
  if (title.includes('آینه')) return PRODUCT_MEDIA_FALLBACKS['table-mirror'];
  if (title.includes('رومیزی') || title.includes('کتان')) return PRODUCT_MEDIA_FALLBACKS['linen-tablecloth'];
  if (title.includes('چاپ') || title.includes('تابلو') || title.includes('دیواری')) return PRODUCT_MEDIA_FALLBACKS['wall-print'];
  if (title.includes('گلدان')) return PRODUCT_MEDIA_FALLBACKS['small-vase'];
  if (title.includes('شمع')) return PRODUCT_MEDIA_FALLBACKS['scented-candle'];
  if (title.includes('کوسن') || title.includes('بالش')) return PRODUCT_MEDIA_FALLBACKS['fabric-cushion'];
  if (title.includes('ماگ') || title.includes('فنجان')) return PRODUCT_MEDIA_FALLBACKS['ceramic-mug'];
  if (title.includes('جاکارتی') || title.includes('کیف پول')) return PRODUCT_MEDIA_FALLBACKS['leather-cardholder'];
  if (title.includes('شال') || title.includes('روسری')) return PRODUCT_MEDIA_FALLBACKS['cotton-scarf'];
  if (title.includes('کیف')) return PRODUCT_MEDIA_FALLBACKS['daily-bag'];
  if (title.includes('دفتر') || title.includes('کتاب')) return PRODUCT_MEDIA_FALLBACKS['hardcover-notebook'];
  if (title.includes('ساعت')) return PRODUCT_MEDIA_FALLBACKS['desk-clock'];
  if (title.includes('چراغ') || title.includes('آباژور')) return PRODUCT_MEDIA_FALLBACKS['desk-lamp'];
  if (title.includes('زیرلیوانی')) return PRODUCT_MEDIA_FALLBACKS['wood-coaster'];
  if (title.includes('بطری') || title.includes('قمقمه')) return PRODUCT_MEDIA_FALLBACKS['steel-bottle'];
  if (title.includes('هدفون')) return PRODUCT_MEDIA_FALLBACKS['simple-headphone'];
  if (title.includes('پاوربانک')) return PRODUCT_MEDIA_FALLBACKS['pocket-powerbank'];
  if (title.includes('جعبه')) return PRODUCT_MEDIA_FALLBACKS['storage-box'];
  if (title.includes('جاکلیدی')) return PRODUCT_MEDIA_FALLBACKS['metal-keychain'];
  if (title.includes('پد ماوس')) return PRODUCT_MEDIA_FALLBACKS['mouse-pad'];
  if (title.includes('لیوان')) return PRODUCT_MEDIA_FALLBACKS['double-wall-glass'];
  if (title.includes('جوراب')) return PRODUCT_MEDIA_FALLBACKS['cotton-socks'];

  return null;
}

const DEFAULT_MEDIA_FALLBACK = {
  image: 'https://api.joorchin.ai/assets/5f84c8ab-4547-4914-83f9-913be4e63987',
  hoverImage: 'https://api.joorchin.ai/assets/d65a8465-ceb5-4ca8-a62c-fe76909ffa3e',
};

const isSeedImage = (src, product) =>
  !src ||
  typeof src !== 'string' ||
  src.startsWith('data:image/svg') ||
  src.includes('svg+xml') ||
  src.includes('.svg') ||
  src.includes('placeholder') ||
  product?.mediaProvenance === 'interim_seed';

/**
 * Resolves main and hover images for a product, prioritizing real external image URLs
 * and falling back gracefully to curated high-resolution editorial photography.
 */
export function resolveProductMedia(product) {
  if (!product) return { image: null, hoverImage: null };

  const rawImage = product.images?.[0] || product.image;
  const rawHover = product.images?.[1];

  // If the product already has a real external photograph
  if (rawImage && !isSeedImage(rawImage, product)) {
    return {
      image: rawImage,
      hoverImage: rawHover && !isSeedImage(rawHover, product) ? rawHover : null,
    };
  }

  const fallback = getProductFallbackMedia(product) || DEFAULT_MEDIA_FALLBACK;
  return {
    image: fallback.image,
    hoverImage: fallback.hoverImage || null,
  };
}

/**
 * Resolves all available images for a product gallery (including variant selection),
 * prioritizing real photographs and falling back to curated editorial photography.
 * Guaranteed to return an array of valid image URLs.
 */
export function resolveProductGallery(product, variant = null) {
  if (!product) return [];

  const rawList = [];

  // Variant image takes highest priority if available
  if (variant?.image && typeof variant.image === 'string' && !isSeedImage(variant.image, product)) {
    rawList.push(variant.image);
  }

  // Next, gather all images from product.images array
  if (Array.isArray(product.images)) {
    for (const img of product.images) {
      if (img && typeof img === 'string' && !rawList.includes(img)) {
        rawList.push(img);
      }
    }
  } else if (typeof product.images === 'string' && !rawList.includes(product.images)) {
    rawList.push(product.images);
  }

  // Also include single product.image if present
  if (product.image && typeof product.image === 'string' && !rawList.includes(product.image)) {
    rawList.push(product.image);
  }

  // Filter out any seed or SVG placeholders
  const validRealImages = rawList.filter((src) => !isSeedImage(src, product));
  const fallback = getProductFallbackMedia(product) || DEFAULT_MEDIA_FALLBACK;

  if (validRealImages.length >= 2) {
    return validRealImages;
  }

  if (validRealImages.length === 1) {
    const merged = [...validRealImages];
    const extras = [fallback.hoverImage, fallback.image, ...(fallback.extraImages || [])].filter(Boolean);
    for (const img of extras) {
      if (!merged.includes(img) && merged.length < 3) {
        merged.push(img);
      }
    }
    return merged;
  }

  // If no real external images exist, look up editorial photography fallback
  const editorialList = [];

  if (variant?.image && typeof variant.image === 'string' && !isSeedImage(variant.image, product)) {
    editorialList.push(variant.image);
  }
  if (fallback.image && !editorialList.includes(fallback.image)) {
    editorialList.push(fallback.image);
  }
  if (fallback.hoverImage && !editorialList.includes(fallback.hoverImage)) {
    editorialList.push(fallback.hoverImage);
  }

  return editorialList.length > 0 ? editorialList : [DEFAULT_MEDIA_FALLBACK.image, DEFAULT_MEDIA_FALLBACK.hoverImage];
}
