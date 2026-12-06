import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  Gem,
  Hourglass,
  Hammer,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Gift,
} from 'lucide-react';
import { useCategories, useProductSearch } from '@/api/plugins/ecommerce';
import Reveal from '@/components/Reveal';
import SeoHead from '@/seo/SeoHead';
import { useAtelierStore } from '@/lib/atelier-store';
import { PRODUCT_MEDIA_FALLBACKS } from '@/lib/product-media';
import { formatMoney, formatNumber } from '@/lib/money';
import { fadeUp, staggerParent } from '@/lib/motion';
import { ROUTES } from '@/lib/routes';
import { siteConfig } from '@/config/site';
import { homeContent } from './home.content';

const ICON_MAP = {
  Gem,
  Hourglass,
  Hammer,
  Sparkles,
};

const PILLAR_COMPANIONS = [
  {
    chapter: '۰۱',
    latin: 'MATERIAL PURITY',
    materialNote: 'سرامیک دست‌ساز، چرم گیاهی و کتان ارگانیک',
    image: PRODUCT_MEDIA_FALLBACKS['small-vase'].image,
    imageAlt: 'سرامیک دست‌ساز و بافت‌های طبیعی روما',
  },
  {
    chapter: '۰۲',
    latin: 'TIMELESS FORM',
    materialNote: 'خطوط آرام و تناسباتی فراتر از مدهای فصلی',
    image: PRODUCT_MEDIA_FALLBACKS['desk-lamp'].image,
    imageAlt: 'نورپردازی و فرم‌های بی‌زمان روما',
  },
  {
    chapter: '۰۳',
    latin: 'CRAFT INTEGRITY',
    materialNote: 'همکاری مستقیم با کارگاه‌ها و هنرمندان مستقل',
    image: PRODUCT_MEDIA_FALLBACKS['leather-cardholder'].image,
    imageAlt: 'دسترنج و ظرافت دوخت کارگاهی',
  },
];

/* --------------------------------------------------------------------------
   1. MANIFESTO HERO (Deep Pine Moss — signature BrandStory DNA)
   -------------------------------------------------------------------------- */
function StoryHero({ totalProducts, totalCategories, freeShippingThreshold }) {
  const shouldReduceMotion = useReducedMotion();
  const story = homeContent.brandStory;
  const hero = homeContent.hero;

  const containerVariants = shouldReduceMotion
    ? { hidden: {}, show: { transition: { staggerChildren: 0.04 } } }
    : staggerParent;
  const itemVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : fadeUp;

  const stats = [
    {
      label: 'آثار فعال در گالری',
      value: totalProducts > 0 ? `${formatNumber(totalProducts)} اثر` : 'منتخب فصلی',
    },
    {
      label: 'مجموعه‌ها و شاخه‌های هنر',
      value: `${formatNumber(totalCategories)} مجموعه`,
    },
    {
      label: 'آستانه ارسال رایگان',
      value: formatMoney(freeShippingThreshold, 'IRT'),
    },
    {
      label: 'تضمین همراهی',
      value: '۷ روز بازگشت بی‌قیدوشرط',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-moss-band text-on-moss-band">
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute -top-8 end-6 select-none font-display text-[7rem] font-bold tracking-[0.08em] text-on-moss-band/[0.035] sm:text-[11rem] lg:text-[15rem]"
      >
        {hero.watermark}
      </div>

      <div className="container-max relative z-10 py-12 sm:py-16 lg:py-20">
        <nav aria-label="مسیر صفحه" className="mb-8 flex items-center gap-2 text-xs text-on-moss-band/70">
          <Link
            to={ROUTES.home}
            className="transition-colors duration-150 hover:text-saffron"
          >
            خانه
          </Link>
          <ChevronLeft size={13} className="text-saffron" aria-hidden />
          <span className="font-medium text-on-moss-band">داستان روما</span>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 text-start"
          >
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
              <span dir="ltr" className="font-display text-xs uppercase tracking-[0.28em] text-saffron">
                {story.eyebrow}
              </span>
              <span className="h-3 w-px bg-on-moss-band/25" aria-hidden />
              <span dir="ltr" className="font-display text-[11px] tracking-[0.22em] text-on-moss-band/65">
                {hero.est}
              </span>
              <span className="h-3 w-px bg-on-moss-band/25" aria-hidden />
              <span className="text-xs text-on-moss-band/75">{hero.location}</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-5 font-heading text-3xl font-bold leading-[1.4] text-on-moss-band sm:text-4xl lg:text-[42px] text-balance"
            >
              {story.quote}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base leading-8 text-on-moss-band/85 sm:text-[17px]"
            >
              {story.description}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-2xl text-sm leading-7 text-on-moss-band/70"
            >
              {hero.description}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to={ROUTES.shop}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron px-7 py-3.5 text-sm font-semibold text-on-saffron transition-[background-color,transform] duration-150 ease-out hover:bg-card active:scale-[0.98]"
              >
                <span>{story.cta.label}</span>
                <ArrowLeft size={16} strokeWidth={1.8} aria-hidden />
              </Link>
              <a
                href="#pillars"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-on-moss-band/25 bg-on-moss-band/5 px-6 py-3.5 text-sm font-medium text-on-moss-band transition-[background-color,border-color,transform] duration-150 ease-out hover:border-saffron/60 hover:bg-on-moss-band/10 active:scale-[0.98]"
              >
                <span>مرور اصول و کارگاه</span>
              </a>
            </motion.div>
          </motion.div>

          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-on-moss-band/15 bg-moss-950 shadow-xl">
                <img
                  src={story.image}
                  alt="فضای داخلی و چیدمان آتلیه روما"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-moss-band/85 via-moss-band/25 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-on-moss-band/90">
                    آتلیه طراحی و خانه روما
                  </span>
                  <span dir="ltr" className="font-display text-[11px] tracking-[0.22em] text-saffron">
                    ATELIER
                  </span>
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-6 -start-6 w-36 md:w-44 aspect-square overflow-hidden rounded-2xl border-2 border-moss-band bg-sand shadow-lg">
                <img
                  src={hero.images.secondary}
                  alt="جزئیات بافت و نور در بوتیک روما"
                  loading="lazy"
                  width={360}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 border-t border-on-moss-band/15 pt-8 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-start">
              <p className="text-xs text-on-moss-band/65">{stat.label}</p>
              <p className="mt-1.5 font-heading text-base font-bold text-saffron sm:text-lg">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   2. THREE PILLARS (Expanded BrandStory Points)
   -------------------------------------------------------------------------- */
function PhilosophyPillars() {
  const points = homeContent.brandStory.points;

  return (
    <section id="pillars" className="section-padding scroll-mt-20 bg-paper">
      <div className="container-max">
        <div className="mb-10 max-w-2xl md:mb-14 text-start">
          <p dir="ltr" className="eyebrow inline-block">
            THREE PILLARS
          </p>
          <h2 className="mt-2 font-heading text-[26px] font-bold leading-[34px] text-espresso lg:text-[34px] lg:leading-[44px] text-balance">
            سه‌گانه‌ی فلسفه‌ی روما
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted md:text-base">
            سه معیار تغییرناپذیر که پیش از ورود هر اثر به گالری روما، آن را با دقت می‌آزماییم
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {points.map((pt, idx) => {
            const Icon = ICON_MAP[pt.icon] || Sparkles;
            const companion = PILLAR_COMPANIONS[idx % PILLAR_COMPANIONS.length];

            return (
              <Reveal key={pt.title} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card p-4 transition-colors duration-150 hover:border-copper">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                    <img
                      src={companion.image}
                      alt={companion.imageAlt}
                      loading="lazy"
                      width={640}
                      height={480}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                    />
                    <div className="absolute top-3 start-3 flex items-center gap-2 rounded-full bg-espresso/85 px-3 py-1 text-xs font-bold text-saffron backdrop-blur-xs">
                      <span>{companion.chapter}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-3 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sand text-copper">
                        <Icon size={19} strokeWidth={1.6} />
                      </div>
                      <span dir="ltr" className="font-display text-[10px] tracking-[0.24em] text-muted">
                        {companion.latin}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-bold text-espresso">
                      {pt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-muted">
                      {pt.text}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="rule-dots mb-3" />
                      <p className="text-xs font-medium text-copper">
                        {companion.materialNote}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   3. ATELIER INVITATION BAND (Uses live storeSettings)
   -------------------------------------------------------------------------- */
function AtelierInvitation({ storeSettings }) {
  const season = homeContent.seasonBanner;

  return (
    <section id="atelier" className="scroll-mt-20 border-t border-line bg-sand/45 py-14 sm:py-16">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-3xl bg-espresso text-on-espresso shadow-lg">
          <img
            src={season.image}
            alt="آتلیه و گالری روما"
            loading="lazy"
            width={1600}
            height={700}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-l from-espresso via-espresso/90 to-espresso/65"
          />

          <div className="relative z-10 grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="lg:col-span-7 text-start">
              <div className="flex items-center gap-3">
                {siteConfig.logoUrl && (
                  <img
                    src={siteConfig.logoUrl}
                    alt="نشان روما"
                    width={36}
                    height={36}
                    className="size-9 rounded-full bg-paper/90 p-1 object-contain"
                  />
                )}
                <span dir="ltr" className="font-display text-xs tracking-[0.28em] text-saffron">
                  VISIT THE ATELIER
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-bold leading-snug text-on-espresso sm:text-3xl lg:text-4xl text-balance">
                {storeSettings?.storeName || 'روما — آتلیه طراحی و خانه'}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-on-espresso/80 sm:text-base">
                {season.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to={ROUTES.shop}
                  className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-on-saffron transition-[background-color,transform] duration-150 ease-out hover:bg-card active:scale-[0.98]"
                >
                  <span>مشاهده همه آثار</span>
                  <ArrowLeft size={16} strokeWidth={1.8} aria-hidden />
                </Link>
                <Link
                  to={ROUTES.shopIndex}
                  className="inline-flex items-center gap-2 rounded-full border border-on-espresso/25 px-6 py-3 text-sm font-medium text-on-espresso transition-[background-color,border-color,transform] duration-150 ease-out hover:border-saffron hover:bg-on-espresso/10 active:scale-[0.98]"
                >
                  <span>مرور دسته‌بندی‌ها</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-4 rounded-2xl border border-on-espresso/15 bg-on-espresso/10 p-6 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-saffron" />
                  <div>
                    <p className="text-xs text-on-espresso/65">نشانی گالری</p>
                    <p className="mt-1 text-sm font-medium leading-6 text-on-espresso">
                      {storeSettings?.studioAddress || 'تهران، الهیه، خیابان فرشته، پلاک ۲۴، گالری روما'}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-on-espresso/15" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Phone size={16} className="mt-0.5 shrink-0 text-saffron" />
                    <div>
                      <p className="text-xs text-on-espresso/65">تلفن آتلیه</p>
                      <p dir="ltr" className="mt-1 text-end text-sm font-semibold text-on-espresso">
                        {storeSettings?.supportPhone || '۰۲۱-۲۲۶۵۸۴۱۰'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail size={16} className="mt-0.5 shrink-0 text-saffron" />
                    <div>
                      <p className="text-xs text-on-espresso/65">رایانامه</p>
                      <p dir="ltr" className="mt-1 text-end text-sm font-medium text-on-espresso">
                        {storeSettings?.supportEmail || 'atelier@ruma.ir'}
                      </p>
                    </div>
                  </div>
                </div>

                {storeSettings?.giftWrapAvailable && (
                  <>
                    <div className="h-px bg-on-espresso/15" />
                    <div className="flex items-center gap-2 text-xs text-saffron">
                      <Gift size={14} aria-hidden />
                      <span>بسته‌بندی هدیه امضادار روما برای تمامی سفارش‌ها فعال است</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   STORY PAGE EXPORT (`/story`)
   -------------------------------------------------------------------------- */
export default function Story() {
  const { storeSettings } = useAtelierStore();

  const { data: categories = [] } = useCategories({ limit: 20 });
  const { data: productsResponse } = useProductSearch({ limit: 1 });

  const totalProducts =
    typeof productsResponse?.total === 'number'
      ? productsResponse.total
      : Array.isArray(productsResponse)
        ? productsResponse.length
        : (productsResponse?.items?.length ?? 0);

  const totalCategories =
    Array.isArray(categories) && categories.length > 0
      ? categories.length
      : homeContent.categories.fallbacks.length;

  const freeShippingThreshold = storeSettings?.freeShippingThreshold ?? 5000000;

  return (
    <>
      <SeoHead
        title="داستان و فلسفه روما | RUMA Atelier"
        description={homeContent.brandStory.description}
      />
      <StoryHero
        totalProducts={totalProducts}
        totalCategories={totalCategories}
        freeShippingThreshold={freeShippingThreshold}
      />
      <PhilosophyPillars />
      <AtelierInvitation storeSettings={storeSettings} />
    </>
  );
}
