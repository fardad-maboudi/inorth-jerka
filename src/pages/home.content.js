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
      main: 'https://api.joorchin.ai/assets/7a25f82d-eb40-4420-84d2-0392da1f4275',
      secondary: 'https://api.joorchin.ai/assets/4e08e1de-b8de-4093-bdb2-6690043281b4',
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
        image: 'https://api.joorchin.ai/assets/b9d243ed-5ccb-42fb-87ab-57bcc1cb8d6e',
        icon: 'Sparkles',
      },
      {
        id: 'lighting',
        title: 'نورپردازی',
        latin: 'Lighting',
        image: 'https://api.joorchin.ai/assets/9cf2fedc-3729-46dc-a231-d5b0ffbc6291',
        icon: 'Sparkles',
      },
      {
        id: 'accessories',
        title: 'اکسسوری و زیورآلات',
        latin: 'Accessories',
        image: 'https://api.joorchin.ai/assets/56ea8f5b-c20c-40ed-8b90-ada0f43bc0de',
        icon: 'Sparkles',
      },
      {
        id: 'bestsellers',
        title: 'پرفروش‌های فصل',
        latin: 'Bestsellers',
        image: 'https://api.joorchin.ai/assets/8cab1f29-abfd-472f-83c4-d9970ddeac27',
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
        image: 'https://api.joorchin.ai/assets/8cab1f29-abfd-472f-83c4-d9970ddeac27',
        link: '/shop',
      },
      {
        id: 'g2',
        title: 'شمع معطر موم طبیعی',
        descriptor: 'رایحه وانیل دودی و چوب صندل',
        image: 'https://api.joorchin.ai/assets/c7642ac6-56ba-45a5-a16d-80edf0e55740',
        link: '/shop',
      },
      {
        id: 'g3',
        title: 'فنجان سرامیکی دست‌ساز',
        descriptor: 'طراحی ارگونومیک با لعاب مات خاکی',
        image: 'https://api.joorchin.ai/assets/89fc45d5-4f30-4bb4-bb5c-3eb9a6877e9c',
        link: '/shop',
      },
      {
        id: 'g4',
        title: 'شال الیاف طبیعی',
        descriptor: 'تنفس‌پذیر با رنگرزی گیاهی',
        image: 'https://api.joorchin.ai/assets/e4dcb077-7fbe-4e7b-a64a-272ef4c4288a',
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
        image: 'https://api.joorchin.ai/assets/89fc45d5-4f30-4bb4-bb5c-3eb9a6877e9c',
        link: '/shop',
      },
      {
        id: 'p2',
        title: 'میز کار مینیمال با چرم طبیعی و مس',
        descriptor:
          'وسایل رومیزی طراحی‌شده با خطوط خالص، چرم طبیعی گرم و جزئیات دست‌ساز برای تمرکز عمیق و زیبایی محیط کار.',
        cta: 'مشاهده چیدمان میز',
        image: 'https://api.joorchin.ai/assets/000dc5f3-63cb-4f7d-b08b-215ad1f9ddcb',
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
    image: 'https://api.joorchin.ai/assets/b9d243ed-5ccb-42fb-87ab-57bcc1cb8d6e',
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
    image: 'https://api.joorchin.ai/assets/a24d5a4d-d75f-49d8-8a84-26c92e863f42',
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
