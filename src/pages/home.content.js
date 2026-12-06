/**
 * Static editorial content for the RUMA storefront home page.
 * Single source of truth for home marketing copy, editorial imagery, and curated blocks.
 *
 * Rules:
 * - Persian headings and text use proper Persian punctuation and zero-width non-joiners (نیم‌فاصله).
 * - Eyebrows with Latin letters stay capitalized and tracked; Persian stays untracked.
 * - Image URLs are CDN-hosted, high-resolution and optimized.
 */

export const homeContent = {
  announcement: {
    text: 'ارسال رایگان برای سفارش‌های بالای پنج میلیون تومان · ضمانت اصالت و سلامت کالا',
  },

  hero: {
    eyebrow: 'NEW SEASON — ۱۴۰۵',
    title: 'زیبایی،\nدر جزئیات است',
    description:
      'روما مجموعه‌ای دست‌چین از طراحی، کیفیت و اصالت است — برای کسانی که می‌دانند چیزهای خوب هرگز تصادفی انتخاب نمی‌شوند.',
    primaryCta: {
      label: 'مشاهده فروشگاه',
      to: '/shop',
    },
    secondaryCta: {
      label: 'داستان روما',
      to: '#story',
    },
    watermark: 'RUMA',
    est: 'EST. ۱۴۰۴',
    location: 'تهران · تهران',
    images: {
      main: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&q=80&auto=format&fit=crop',
      secondary: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=80&auto=format&fit=crop',
    },
  },

  trustRow: [
    {
      id: 'authenticity',
      icon: 'ShieldCheck',
      label: 'ضمانت اصالت کالا',
      subline: 'تضمین اصالت تمامی دست‌سازه‌ها',
    },
    {
      id: 'payment',
      icon: 'Lock',
      label: 'پرداخت امن و سریع',
      subline: 'درگاه‌های معتبر و رمزنگاری‌شده',
    },
    {
      id: 'shipping',
      icon: 'Truck',
      label: 'ارسال ایمن به سراسر کشور',
      subline: 'بسته‌بندی اختصاصی و مطمئن',
    },
    {
      id: 'return',
      icon: 'RotateCcw',
      label: '۷ روز ضمانت بازگشت',
      subline: 'پشتیبانی بی‌قیدوشرط بازگشت',
    },
  ],

  categories: {
    eyebrow: 'COLLECTIONS',
    title: 'دسته‌بندی‌های برگزیده',
    subtitle: 'کاوش در میان مجموعه‌های اصیل و دست‌چین روما',
    viewAllLabel: 'همه مجموعه‌ها',
    fallbacks: [
      {
        id: 'living',
        title: 'خانه و چیدمان',
        latin: 'Living',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBwgpwWLmbbdxm-pPq-YutLmoKq2zQ4_Xa-ICDZBiQBqR5_xwPHQ5OnxKqgR4TDBE3cQgXb4jHFtcsBZ7-8OZZoGB8rcYU1Coem5H3xb5Io3xhYPif9IA2pBUl-jclwDjo7HJgAhxcC9K9Q3FAxqhJIokIFiInjI-cLlLn7cPAGf9HnljvN50L-LEANfdyxN0NqGuQ_22Q4zCHkcZnZD43mznf0qBwdbC-0IXK3wiG_c0xXAPuk5oJsH9R7',
        icon: 'Sparkles',
      },
      {
        id: 'lighting',
        title: 'نورپردازی',
        latin: 'Lighting',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAK-VMUaOl-6WyB9zi7SlhpyJ0gOtT6Bjc8vWvyeRcOs9Y6lqB7lkAadk-JFebSLilIRboZ1W1DSsKP4O-r78bAaqCkEmuL2y05IzIk0EBXphgZB80b9Okibq285f7iXmBSirNBUDF6b5E_-5daubsDB2Dlcih11z0hfVx0cg0ePVrB0cR-EdLzpcde3xRfASnNcxFSOZ8MkNsvX3_wC2-_YIyWU3JQn_u3e3ZPS9AlTvIF_2kHdyEddA',
        icon: 'Sparkles',
      },
      {
        id: 'accessories',
        title: 'اکسسوری و زیورآلات',
        latin: 'Accessories',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAveFSwkwYMJskD3tXUp-a732z2O1cF32midAbd3XzB1ZMiWCqKZfK2dbE5mFP4p-i7VHIv_HAljYXIe8eteb58ACE-ADtpLrqe3TlmA_PMzREvlpFcpkeDfMjCfoAcItfvYvB-NZx8tVylnI0nADj3pVsyNd5Hw4vEICgET0OLiCegxiNAdtcSGU7bc16dwgai7NwHopmE_aQ1GwE7XNk2LLLVc1BLCXPPsQK6pWXGXc54ufVSNuoVzpEF7Qs',
        icon: 'Sparkles',
      },
      {
        id: 'bestsellers',
        title: 'پرفروش‌های فصل',
        latin: 'Bestsellers',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAYatXYkyOG_lwB_IegEhefd5pKdE2FMb-xayylRkXVnuUk3yktsCdzcVKiCD-vSajQy2Hzi6j84ainCPLkj6GigNzImsmYHK9ar8NrE1qUbYMHLQ9GWAEHr7ZXafX_OnmZronKQzwMytf0-csm6mZq35QsQrfCSVuCuDW6y80iX4PWpVFg5vmIOccsQQq-i8iRUV81H9T-_TTcvHzhUC4pzqKYZk5n0rtBYmHkXealkedTV5fbk4Qlwt8h',
        icon: 'Sparkles',
      },
    ],
  },

  giftEdit: {
    eyebrow: 'GIFT EDIT',
    title: 'پیشنهادهای هدیه',
    subtitle: 'انتخابی سنجیده با بسته‌بندی امضادار برای خاطره‌هایی ماندگار',
    items: [
      {
        id: 'g1',
        title: 'ست چرم دست‌دوز',
        descriptor: 'کیف مدارک و جاکارتی نفیس',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrAYatXYkyOG_lwB_IegEhefd5pKdE2FMb-xayylRkXVnuUk3yktsCdzcVKiCD-vSajQy2Hzi6j84ainCPLkj6GigNzImsmYHK9ar8NrE1qUbYMHLQ9GWAEHr7ZXafX_OnmZronKQzwMytf0-csm6mZq35QsQrfCSVuCuDW6y80iX4PWpVFg5vmIOccsQQq-i8iRUV81H9T-_TTcvHzhUC4pzqKYZk5n0rtBYmHkXealkedTV5fbk4Qlwt8h',
        link: '/shop',
      },
      {
        id: 'g2',
        title: 'شمع معطر موم طبیعی',
        descriptor: 'رایحه وانیل دودی و چوب صندل',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBkpTjkjIhbF8oCpJh6IvDNu4h9bANi16yAo7tGbxfqWMiUM9_6dUAXjHPZyG3EqioEWBHP5UcKzviS8MSqD6CK9Nr0RPYw3yHghGmw2pS04gc0cvmbf8UyOelFcM6FdfOyyH1bEzJ4DSI1XFM6V7q9gtbdKMUDrN3V6OiiNu37gLu1pwmHuyO0Cg8jqlL0n5kUgaiJRq06lWu7zkhmI9JEaalwqPScwtGOCwWsEHYHk2AclBkFXZl-JLjB_PLa',
        link: '/shop',
      },
      {
        id: 'g3',
        title: 'فنجان سرامیکی دست‌ساز',
        descriptor: 'طراحی ارگونومیک با لعاب مات خاکی',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDZAoJCuGMxVubOalo33-y717NpQsC4-lTKZ9LkbTd31X4J5p-Mk1lJfGE2J3MUKf7ilteDW3qz5uywL4HCtWAzSjLu1j1DO4bodknl1GCDNqYRGKUiczyRoGqUlD4hFTl5KcO0OFzT8QYTv4bUA61iP8euRVYXCvCZ1Y80Zf07aXeIjcEzNuol29A8praSy1bLDA21_fi2vtJkfMveCZ_i6SVmMLuNsk9g2OdHcluelDTi0UNGSaSe7Bc',
        link: '/shop',
      },
      {
        id: 'g4',
        title: 'شال الیاف طبیعی',
        descriptor: 'تنفس‌پذیر با رنگرزی گیاهی',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBkNitf4A2Cks0vT5WiTqMP3c-1KIaDY-LkjVhcLFL3w3e-YF4dUrh1bcDXGGjbKPxBRhR39XdxS9sQCgwzKnkSxQDbMluCXsfuJpBJUi6O1kvV4cu65gRAefSKghi15TkXSvsYw-6mz9RmPOOg2wqs_UiUB2VFiruDuPYq6DNfScbTIHpLDdi3klVWZIK3x98tgfZ0tMSbMf9vYBx4rAoEKrEuUe8Nlw0_NNC166hheslev7sMVRorgFc',
        link: '/shop',
      },
    ],
  },

  pairings: {
    eyebrow: 'STYLE PAIRINGS',
    title: 'ست‌های هماهنگ',
    subtitle: 'همنشینی هارمونیک اشیا و بافت‌ها در زندگی روزمره',
    items: [
      {
        id: 'p1',
        title: 'آرامش صبحگاهی با سرامیک و روایح چوبی',
        descriptor:
          'ترکیبی از ماگ‌های سرامیکی استودیویی و شمع‌های دست‌ساز آروماتیک که شروع روز شما را به مراسمی آرام و دلپذیر تبدیل می‌کنند.',
        cta: 'مشاهده ست صبحگاهی',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrDZAoJCuGMxVubOalo33-y717NpQsC4-lTKZ9LkbTd31X4J5p-Mk1lJfGE2J3MUKf7ilteDW3qz5uywL4HCtWAzSjLu1j1DO4bodknl1GCDNqYRGKUiczyRoGqUlD4hFTl5KcO0OFzT8QYTv4bUA61iP8euRVYXCvCZ1Y80Zf07aXeIjcEzNuol29A8praSy1bLDA21_fi2vtJkfMveCZ_i6SVmMLuNsk9g2OdHcluelDTi0UNGSaSe7Bc',
        link: '/shop',
      },
      {
        id: 'p2',
        title: 'میز کار مینیمال با چرم طبیعی و مس',
        descriptor:
          'وسایل رومیزی طراحی‌شده با خطوط خالص، چرم طبیعی گرم و جزئیات دست‌ساز برای تمرکز عمیق و زیبایی محیط کار.',
        cta: 'مشاهده چیدمان میز',
        image: 'https://lh3.googleusercontent.com/aida/ALJJyrBFMwY8GrearICKx4v_Z8MUC74R5Hilr-sZj7dRWLHYTLh-C1sOUlqBxHaLBYJD7TmMooW-UukJPGicniWRlg9Y6CXsc3_WgZRSVt2ylnpaRDQPMclWUeuTKJXVvqjQx8QC9iFE_kT24GJmwUyfmU0NSNQmITUP3SabEyvP-ydo1zcbmcj0fi0Awt6GamHv6LU8npDugVct1uy9uhIvNbrjdSO2dewZFV15rGxlywI3rTslQyaNqSEl1Zns',
        link: '/shop',
      },
    ],
  },

  trending: {
    eyebrow: 'TRENDING NOW',
    title: 'محبوب‌ترین‌های روما',
    subtitle: 'آثاری که توجه و علاقه بیشتری را به خود جلب کرده‌اند',
    viewAllLabel: 'مشاهده همه',
  },

  brandStory: {
    eyebrow: 'OUR PHILOSOPHY',
    quote: '«تجربه‌ای منحصربه‌فرد از یک خرید خاص»',
    description:
      'از انتخاب دقیق هنرمندان و تولیدکنندگان تا آخرین گره بر بسته‌بندی سفارش، هر تصمیم با یک پرسش سنجیده می‌شود: آیا همین را با افتخار در خانه خود جای می‌دادیم؟ کیفیت برای ما یک ادعا نیست، روال هر روزه است.',
    points: [
      {
        icon: 'Gem',
        title: 'اصالت متریال',
        text: 'استفاده از خالص‌ترین چرم، سرامیک دست‌ساز و الیاف طبیعی',
      },
      {
        icon: 'Hourglass',
        title: 'طراحی بی‌زمان',
        text: 'آثاری که وابسته به مدهای گذرا نیستند و با گذر سال‌ها زیباتر می‌شوند',
      },
      {
        icon: 'Hammer',
        title: 'احترام به دسترنج',
        text: 'حمایت مستقیم از کارگاه‌های محلی و تولید اصیل و اخلاقی',
      },
    ],
    cta: {
      label: 'مشاهده محصولات فروشگاه',
      to: '/shop',
    },
    secondaryCtaLabel: 'داستان کامل روما',
    image: 'https://lh3.googleusercontent.com/aida/ALJJyrBwgpwWLmbbdxm-pPq-YutLmoKq2zQ4_Xa-ICDZBiQBqR5_xwPHQ5OnxKqgR4TDBE3cQgXb4jHFtcsBZ7-8OZZoGB8rcYU1Coem5H3xb5Io3xhYPif9IA2pBUl-jclwDjo7HJgAhxcC9K9Q3FAxqhJIokIFiInjI-cLlLn7cPAGf9HnljvN50L-LEANfdyxN0NqGuQ_22Q4zCHkcZnZD43mznf0qBwdbC-0IXK3wiG_c0xXAPuk5oJsH9R7',
  },

  newArrivals: {
    eyebrow: 'JUST ARRIVED',
    title: 'تازه‌ترین رسیده‌ها',
    subtitle: 'جدیدترین دست‌سازه‌ها و قطعات افزوده‌شده به گالری روما',
    viewAllLabel: 'مشاهده همه',
  },

  seasonBanner: {
    eyebrow: 'کالکشن پاییز و زمستان',
    title: 'فصل نو، نگاه نو',
    subtitle: 'کالکشن فصلی روما با تمرکز بر بافت‌های ارگانیک، خطوط آزاد و رنگ‌های خاکی و گرم',
    cta: {
      label: 'کشف کالکشن جدید',
      to: '/shop',
    },
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?fm=jpg&q=60&w=3000&auto=format&fit=crop',
  },

  testimonials: {
    eyebrow: 'CLIENT VOICES',
    title: 'روایت همراهان روما',
    subtitle: 'دیدگاه کسانی که به روما اعتماد کرده‌اند',
    items: [
      {
        id: 't1',
        quote:
          'کیفیت بسته‌بندی و ظرافت دوخت فراتر از انتظارم بود. پیدا کردن چنین وسواس و اصالتی در خرید آنلاین کم‌نظیر است.',
        author: 'سارا رادمهر',
        city: 'تهران',
        verified: true,
      },
      {
        id: 't2',
        quote:
          'خرید از روما درست مانند قدم زدن در یک بوتیک دنج با نور ملایم است؛ دقیق، بی‌هیاهو و سرشار از سلیقه.',
        author: 'علیرضا شمس',
        city: 'اصفهان',
        verified: true,
      },
      {
        id: 't3',
        quote:
          'ظروف سرامیکی که سفارش دادم الان نقطه کانونی میز پذیرایی من هستند. از پشتیبانی و پیگیری عالی‌تان سپاسگزارم.',
        author: 'نیلوفر پارسا',
        city: 'شیراز',
        verified: true,
      },
    ],
  },

  newsletter: {
    eyebrow: 'NEWSLETTER',
    title: 'اول از همه باخبر شوید',
    description:
      'رونمایی از مجموعه‌های تازه، یادداشت‌های طراحی و پیشنهادهای ویژه — ماهی یک ایمیل، بدون هیاهو.',
    placeholder: 'نشانی ایمیل شما',
    buttonText: 'عضویت',
    successMessage: 'سپاس! ایمیل شما با موفقیت ثبت شد.',
  },
};

export default homeContent;
