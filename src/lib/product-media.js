/**
 * Curated editorial product photography catalog for RUMA.
 * Provides high-resolution Unsplash photography with secondary hover images
 * when products lack photography or use interim seed SVGs.
 */

export const PRODUCT_MEDIA_FALLBACKS = {
  'wood-frame': {
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80&auto=format&fit=crop',
  },
  'wicker-basket': {
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&q=80&auto=format&fit=crop',
  },
  'table-mirror': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAnN67AcnXpurXOgh3kFmVbPMopRqrsgYQQrSiliWkGSpAV1XdcoWh9uA-tUlxu2rE5pYZZAPcnNDENx8oeR-IHLjcorKxT7WyfbXjl1McDm_gCo8kVZbZ0JTqlX7kH4nwlRHyzT4Ab8kEPF8CMrPWVuq7xFNE67h7ZHvIxSFXBXCyugQPe8NIIGClGX9ntu-7G4KsEaLJlINMjwMPhFo7oqL7bsr_Q0sk_IyLOoHIOTWLkccPOoYRASFti1OEwzA',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrDxRymGPDhTOXy3gOQ0HXdpdRtl55eKhPzDoW6zIml3SaFPZqojnsZxwsJXZWv1xiqYUqDyHFpAe2hHD_KlBXmE1PjsOet_3BtbKgvLrEDAkvTu_7lUF3I7DTUKkU7N9YLJAIcgi2Wdho15VwOGCPr0Il4vr2dy8fvc9xSpRGls3eFUPtipQudf7F1dN5_XcqeLxLKi545K-GQCcbDK6WcHXzaDy7lodaH8mk8Eqsol2ugX0VrOfDbtWgkh',
  },
  'linen-tablecloth': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBkNitf4A2Cks0vT5WiTqMP3c-1KIaDY-LkjVhcLFL3w3e-YF4dUrh1bcDXGGjbKPxBRhR39XdxS9sQCgwzKnkSxQDbMluCXsfuJpBJUi6O1kvV4cu65gRAefSKghi15TkXSvsYw-6mz9RmPOOg2wqs_UiUB2VFiruDuPYq6DNfScbTIHpLDdi3klVWZIK3x98tgfZ0tMSbMf9vYBx4rAoEKrEuUe8Nlw0_NNC166hheslev7sMVRorgFc',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrDivdyzQ824UfZWEQs1LejpMoLg55atzOQWhACYXkvoLSmgwowEJO9zBtN-O5FPSyh42LD2dI1K4S81uQRXsDUBg74U9meOs6X4k5Gbr29P0whnMuUfm9UHUYcpaGLOQgpjNMVldm8ghs5WwZjOCmK4rmktr1Fj1DxQSDN1McVXFqakq9wSZ1znuCoqd_kiCXMjFhbESpNw049f3GWUVVDkhaqf7WenxTKcIXqbE1odsVs9fhLrqBnb1GR3YrI',
  },
  'wall-print': {
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80&auto=format&fit=crop',
  },
  'small-vase': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAKGwKCTaLkvZQhs1N7NypZfVTENY87011qlLskvrvELyesTV4QBpb_BIIQDSAr5DJRol4QNTEV98DE-9P6JOpOjAo1TjfSH7qN79JqiY3a16B5yakBwJzX_syKuuZ0AzBtZbOp4kee5zDYHJ21LXHKJ6tEzJ3HqQw257r5oHrWn9-5Seh0c-c3LyMa2W3IGP_X55m2MSRdA3Crv6PadyUSo6NKdqJ_nfV7H8R_JPOzH8glQibPNO0nC3JuiA',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrDs8SP9ay1aRQCkkW2l14Abi-RIYQS0ZnNctKl_0dM0taGxefsZsYo2jmVF071xa8jQ_x2qqr3dPM9hL_HnEBGOOtFsX4SGFdjQamBv4M-ZYxiZg7YgFw_CvnbB3-qynnC3_v-8q6bpJ89ySWeqbqDP-LO63cfP8f4pq3opyJeC6RmL9zBlcRXOrMvTDcaj9KFsIKU7qIa8WZ9Fg_0NpZtLLv_NDmCnC5dRf-AFhyz8-IkivmQKYEv1J2CrS6AV',
  },
  'scented-candle': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBkpTjkjIhbF8oCpJh6IvDNu4h9bANi16yAo7tGbxfqWMiUM9_6dUAXjHPZyG3EqioEWBHP5UcKzviS8MSqD6CK9Nr0RPYw3yHghGmw2pS04gc0cvmbf8UyOelFcM6FdfOyyH1bEzJ4DSI1XFM6V7q9gtbdKMUDrN3V6OiiNu37gLu1pwmHuyO0Cg8jqlL0n5kUgaiJRq06lWu7zkhmI9JEaalwqPScwtGOCwWsEHYHk2AclBkFXZl-JLjB_PLa',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrCr5v_8xQQyDZDNtneWEqYregdQ2QWTBRJlxiELzatIHT_4BmicX7jvarRREdQF_tftWSaNpFLYhw8aZO4mbKRhRartrVD-dY2pRpbwTq2qZyz5Oqkdz16ud-E7qrRJLuFc4OOaLQXh3OZg1TrrG0bpXt46K3rfnGutC44BWlECHj6dZOwi7sXUlQlqgnwkjcT9r6uq9jbQ8FvgZ0UA52GFnKBC0mr3o4Icg3CtAJKEQ2cdfCVkTAu6LYPZvGdQ',
  },
  'fabric-cushion': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDivdyzQ824UfZWEQs1LejpMoLg55atzOQWhACYXkvoLSmgwowEJO9zBtN-O5FPSyh42LD2dI1K4S81uQRXsDUBg74U9meOs6X4k5Gbr29P0whnMuUfm9UHUYcpaGLOQgpjNMVldm8ghs5WwZjOCmK4rmktr1Fj1DxQSDN1McVXFqakq9wSZ1znuCoqd_kiCXMjFhbESpNw049f3GWUVVDkhaqf7WenxTKcIXqbE1odsVs9fhLrqBnb1GR3YrI',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrBwgpwWLmbbdxm-pPq-YutLmoKq2zQ4_Xa-ICDZBiQBqR5_xwPHQ5OnxKqgR4TDBE3cQgXb4jHFtcsBZ7-8OZZoGB8rcYU1Coem5H3xb5Io3xhYPif9IA2pBUl-jclwDjo7HJgAhxcC9K9Q3FAxqhJIokIFiInjI-cLlLn7cPAGf9HnljvN50L-LEANfdyxN0NqGuQ_22Q4zCHkcZnZD43mznf0qBwdbC-0IXK3wiG_c0xXAPuk5oJsH9R7',
  },
  'wood-coaster': {
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80&auto=format&fit=crop',
  },
  'simple-headphone': {
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80&auto=format&fit=crop',
  },
  'pocket-powerbank': {
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=80&auto=format&fit=crop',
  },
  'desk-lamp': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAK-VMUaOl-6WyB9zi7SlhpyJ0gOtT6Bjc8vWvyeRcOs9Y6lqB7lkAadk-JFebSLilIRboZ1W1DSsKP4O-r78bAaqCkEmuL2y05IzIk0EBXphgZB80b9Okibq285f7iXmBSirNBUDF6b5E_-5daubsDB2Dlcih11z0hfVx0cg0ePVrB0cR-EdLzpcde3xRfASnNcxFSOZ8MkNsvX3_wC2-_YIyWU3JQn_u3e3ZPS9AlTvIF_2kHdyEddA',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrAK-VMUaOl-6WyB9zi7SlhpyJ0gOtT6Bjc8vWvyeRcOs9Y6lqB7lkAadk-JFebSLilIRboZ1W1DSsKP4O-r78bAaqCkEmuL2y05IzIk0EBXphgZB80b9Okibq285f7iXmBSirNBUDF6b5E_-5daubsDB2Dlcih11z0hfVx0cg0ePVrB0cR-EdLzpcde3xRfASnNcxFSOZ8MkNsvX3_wC2-_YIyWU3JQn_u3e3ZPS9AlTvIF_2kHdyEddA',
  },
  'storage-box': {
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1595079672139-2a71d87e0407?w=800&q=80&auto=format&fit=crop',
  },
  'metal-keychain': {
    image: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop',
  },
  'desk-clock': {
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=80&auto=format&fit=crop',
  },
  'ceramic-mug': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrDZAoJCuGMxVubOalo33-y717NpQsC4-lTKZ9LkbTd31X4J5p-Mk1lJfGE2J3MUKf7ilteDW3qz5uywL4HCtWAzSjLu1j1DO4bodknl1GCDNqYRGKUiczyRoGqUlD4hFTl5KcO0OFzT8QYTv4bUA61iP8euRVYXCvCZ1Y80Zf07aXeIjcEzNuol29A8praSy1bLDA21_fi2vtJkfMveCZ_i6SVmMLuNsk9g2OdHcluelDTi0UNGSaSe7Bc',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrDs8SP9ay1aRQCkkW2l14Abi-RIYQS0ZnNctKl_0dM0taGxefsZsYo2jmVF071xa8jQ_x2qqr3dPM9hL_HnEBGOOtFsX4SGFdjQamBv4M-ZYxiZg7YgFw_CvnbB3-qynnC3_v-8q6bpJ89ySWeqbqDP-LO63cfP8f4pq3opyJeC6RmL9zBlcRXOrMvTDcaj9KFsIKU7qIa8WZ9Fg_0NpZtLLv_NDmCnC5dRf-AFhyz8-IkivmQKYEv1J2CrS6AV',
  },
  'mouse-pad': {
    image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80&auto=format&fit=crop',
  },
  'double-wall-glass': {
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80&auto=format&fit=crop',
  },
  'cotton-socks': {
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=800&q=80&auto=format&fit=crop',
  },
  'leather-cardholder': {
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrAYatXYkyOG_lwB_IegEhefd5pKdE2FMb-xayylRkXVnuUk3yktsCdzcVKiCD-vSajQy2Hzi6j84ainCPLkj6GigNzImsmYHK9ar8NrE1qUbYMHLQ9GWAEHr7ZXafX_OnmZronKQzwMytf0-csm6mZq35QsQrfCSVuCuDW6y80iX4PWpVFg5vmIOccsQQq-i8iRUV81H9T-_TTcvHzhUC4pzqKYZk5n0rtBYmHkXealkedTV5fbk4Qlwt8h',
    hoverImage: 'https://lh3.googleusercontent.com/aida/ALJJyrAYatXYkyOG_lwB_IegEhefd5pKdE2FMb-xayylRkXVnuUk3yktsCdzcVKiCD-vSajQy2Hzi6j84ainCPLkj6GigNzImsmYHK9ar8NrE1qUbYMHLQ9GWAEHr7ZXafX_OnmZronKQzwMytf0-csm6mZq35QsQrfCSVuCuDW6y80iX4PWpVFg5vmIOccsQQq-i8iRUV81H9T-_TTcvHzhUC4pzqKYZk5n0rtBYmHkXealkedTV5fbk4Qlwt8h',
  },
  'hardcover-notebook': {
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?w=800&q=80&auto=format&fit=crop',
  },
  'steel-bottle': {
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80&auto=format&fit=crop',
  },
  'cotton-scarf': {
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80&auto=format&fit=crop',
  },
  'daily-bag': {
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop',
    hoverImage: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80&auto=format&fit=crop',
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
      image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80&auto=format&fit=crop',
      extraImages: ['https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80&auto=format&fit=crop'],
    };
  }
  if (title.includes('تراورتن') || title.includes('جلو مبلی')) {
    return {
      image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop',
      extraImages: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80&auto=format&fit=crop'],
    };
  }
  if (title.includes('بوکله') || title.includes('صندلی')) {
    return {
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80&auto=format&fit=crop',
      extraImages: ['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80&auto=format&fit=crop'],
    };
  }
  if (title.includes('میز تحریر') || title.includes('گردو')) {
    return {
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=900&q=80&auto=format&fit=crop',
    };
  }
  if (title.includes('گوشواره') || title.includes('دستبند') || title.includes('انگشتر')) {
    return {
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&q=80&auto=format&fit=crop',
      extraImages: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900&q=80&auto=format&fit=crop'],
    };
  }
  if (title.includes('دیفیوزر')) {
    return {
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80&auto=format&fit=crop',
    };
  }
  if (title.includes('فرش')) {
    return {
      image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80&auto=format&fit=crop',
    };
  }
  if (title.includes('ظروف سرامیکی')) {
    return {
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900&q=80&auto=format&fit=crop',
      hoverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80&auto=format&fit=crop',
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
  image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80&auto=format&fit=crop',
  hoverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80&auto=format&fit=crop',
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
