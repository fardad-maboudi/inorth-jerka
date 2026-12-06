/**
 * Category image resolution for RUMA storefront.
 * Prioritizes valid server-provided category images (skipping SVG/placeholder seeds)
 * and falls back to curated high-resolution editorial photography matched by
 * category slug, title keywords, or a deterministic editorial pool.
 */

const CATEGORY_EDITORIAL_IMAGES = {
  living:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwgpwWLmbbdxm-pPq-YutLmoKq2zQ4_Xa-ICDZBiQBqR5_xwPHQ5OnxKqgR4TDBE3cQgXb4jHFtcsBZ7-8OZZoGB8rcYU1Coem5H3xb5Io3xhYPif9IA2pBUl-jclwDjo7HJgAhxcC9K9Q3FAxqhJIokIFiInjI-cLlLn7cPAGf9HnljvN50L-LEANfdyxN0NqGuQ_22Q4zCHkcZnZD43mznf0qBwdbC-0IXK3wiG_c0xXAPuk5oJsH9R7',
  lighting:
    'https://lh3.googleusercontent.com/aida/ALJJyrAK-VMUaOl-6WyB9zi7SlhpyJ0gOtT6Bjc8vWvyeRcOs9Y6lqB7lkAadk-JFebSLilIRboZ1W1DSsKP4O-r78bAaqCkEmuL2y05IzIk0EBXphgZB80b9Okibq285f7iXmBSirNBUDF6b5E_-5daubsDB2Dlcih11z0hfVx0cg0ePVrB0cR-EdLzpcde3xRfASnNcxFSOZ8MkNsvX3_wC2-_YIyWU3JQn_u3e3ZPS9AlTvIF_2kHdyEddA',
  textile:
    'https://lh3.googleusercontent.com/aida/ALJJyrAveFSwkwYMJskD3tXUp-a732z2O1cF32midAbd3XzB1ZMiWCqKZfK2dbE5mFP4p-i7VHIv_HAljYXIe8eteb58ACE-ADtpLrqe3TlmA_PMzREvlpFcpkeDfMjCfoAcItfvYvB-NZx8tVylnI0nADj3pVsyNd5Hw4vEICgET0OLiCegxiNAdtcSGU7bc16dwgai7NwHopmE_aQ1GwE7XNk2LLLVc1BLCXPPsQK6pWXGXc54ufVSNuoVzpEF7Qs',
  decor:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZAoJCuGMxVubOalo33-y717NpQsC4-lTKZ9LkbTd31X4J5p-Mk1lJfGE2J3MUKf7ilteDW3qz5uywL4HCtWAzSjLu1j1DO4bodknl1GCDNqYRGKUiczyRoGqUlD4hFTl5KcO0OFzT8QYTv4bUA61iP8euRVYXCvCZ1Y80Zf07aXeIjcEzNuol29A8praSy1bLDA21_fi2vtJkfMveCZ_i6SVmMLuNsk9g2OdHcluelDTi0UNGSaSe7Bc',
  accessories:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYatXYkyOG_lwB_IegEhefd5pKdE2FMb-xayylRkXVnuUk3yktsCdzcVKiCD-vSajQy2Hzi6j84ainCPLkj6GigNzImsmYHK9ar8NrE1qUbYMHLQ9GWAEHr7ZXafX_OnmZronKQzwMytf0-csm6mZq35QsQrfCSVuCuDW6y80iX4PWpVFg5vmIOccsQQq-i8iRUV81H9T-_TTcvHzhUC4pzqKYZk5n0rtBYmHkXealkedTV5fbk4Qlwt8h',
  ceramic:
    'https://lh3.googleusercontent.com/aida/ALJJyrDs8SP9ay1aRQCkkW2l14Abi-RIYQS0ZnNctKl_0dM0taGxefsZsYo2jmVF071xa8jQ_x2qqr3dPM9hL_HnEBGOOtFsX4SGFdjQamBv4M-ZYxiZg7YgFw_CvnbB3-qynnC3_v-8q6bpJ89ySWeqbqDP-LO63cfP8f4pq3opyJeC6RmL9zBlcRXOrMvTDcaj9KFsIKU7qIa8WZ9Fg_0NpZtLLv_NDmCnC5dRf-AFhyz8-IkivmQKYEv1J2CrS6AV',
  candle:
    'https://lh3.googleusercontent.com/aida/ALJJyrBkpTjkjIhbF8oCpJh6IvDNu4h9bANi16yAo7tGbxfqWMiUM9_6dUAXjHPZyG3EqioEWBHP5UcKzviS8MSqD6CK9Nr0RPYw3yHghGmw2pS04gc0cvmbf8UyOelFcM6FdfOyyH1bEzJ4DSI1XFM6V7q9gtbdKMUDrN3V6OiiNu37gLu1pwmHuyO0Cg8jqlL0n5kUgaiJRq06lWu7zkhmI9JEaalwqPScwtGOCwWsEHYHk2AclBkFXZl-JLjB_PLa',
  desk:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFMwY8GrearICKx4v_Z8MUC74R5Hilr-sZj7dRWLHYTLh-C1sOUlqBxHaLBYJD7TmMooW-UukJPGicniWRlg9Y6CXsc3_WgZRSVt2ylnpaRDQPMclWUeuTKJXVvqjQx8QC9iFE_kT24GJmwUyfmU0NSNQmITUP3SabEyvP-ydo1zcbmcj0fi0Awt6GamHv6LU8npDugVct1uy9uhIvNbrjdSO2dewZFV15rGxlywI3rTslQyaNqSEl1Zns',
  scarf:
    'https://lh3.googleusercontent.com/aida/ALJJyrBkNitf4A2Cks0vT5WiTqMP3c-1KIaDY-LkjVhcLFL3w3e-YF4dUrh1bcDXGGjbKPxBRhR39XdxS9sQCgwzKnkSxQDbMluCXsfuJpBJUi6O1kvV4cu65gRAefSKghi15TkXSvsYw-6mz9RmPOOg2wqs_UiUB2VFiruDuPYq6DNfScbTIHpLDdi3klVWZIK3x98tgfZ0tMSbMf9vYBx4rAoEKrEuUe8Nlw0_NNC166hheslev7sMVRorgFc',
  mirror:
    'https://lh3.googleusercontent.com/aida/ALJJyrAnN67AcnXpurXOgh3kFmVbPMopRqrsgYQQrSiliWkGSpAV1XdcoWh9uA-tUlxu2rE5pYZZAPcnNDENx8oeR-IHLjcorKxT7WyfbXjl1McDm_gCo8kVZbZ0JTqlX7kH4nwlRHyzT4Ab8kEPF8CMrPWVuq7xFNE67h7ZHvIxSFXBXCyugQPe8NIIGClGX9ntu-7G4KsEaLJlINMjwMPhFo7oqL7bsr_Q0sk_IyLOoHIOTWLkccPOoYRASFti1OEwzA',
  wallArt:
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80&auto=format&fit=crop',
  leather:
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop',
  wood:
    'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80&auto=format&fit=crop',
  stationery:
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80&auto=format&fit=crop',
  tech:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop',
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
