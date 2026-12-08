import { useRef, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  Compass,
  Gem,
  Gift,
  Handshake,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useCategories, useProductSearch } from '@/api/plugins/ecommerce';
import Reveal from '@/components/Reveal';
import SeoHead from '@/seo/SeoHead';
import { useAtelierStore } from '@/lib/atelier-store';
import { formatNumber } from '@/lib/money';
import { EASE } from '@/lib/motion';
import { ROUTES } from '@/lib/routes';
import { siteConfig } from '@/config/site';
import { homeContent } from './home.content';

const HERO_PANORAMA_IMAGE =
  'https://api.joorchin.ai/assets/4e08e1de-b8de-4093-bdb2-6690043281b4';

const COLLAGE_PRIMARY_IMAGE =
  'https://api.joorchin.ai/assets/3c06f95d-486e-4e9d-b45f-2c69b069a0f1';

const COLLAGE_SECONDARY_IMAGE =
  'https://api.joorchin.ai/assets/0ff18fba-553d-47ad-9c6d-1da7d735f1b0';

const PILLAR_CHAPTERS = [
  {
    id: 'material-purity',
    badge: 'MATERIAL PURITY',
    badgeTone: 'bg-copper-mist text-on-copper-mist',
    icon: Gem,
    title: '۱. اصالت متریال و بافت طبیعی',
    description:
      'سنگ مرمر و تراورتن با رگه‌های طبیعی، چوب گردوی پرداخت‌شده با روغن‌های گیاهی، سرامیک دست‌ساز و کتان ارگانیک. در روما هیچ متریال مصنوعی جایگزین لمس واقعی طبیعت نمی‌شود.',
    note: 'سرامیک دست‌ساز · سنگ معدن · کتان ارگانیک',
    image:
      'https://api.joorchin.ai/assets/8979098d-3ad3-42f0-80c3-1ba0352e38b3',
    imageAlt: 'اصالت متریال طبیعی',
    reversed: false,
  },
  {
    id: 'timeless-form',
    badge: 'TIMELESS FORM',
    badgeTone: 'bg-saffron-mist text-on-saffron-mist',
    icon: Compass,
    title: '۲. طراحی بی‌زمان و آرامش بصری',
    description:
      'آثاری که وابسته به موج‌های زودگذر نیستند و با گذر سال‌ها و تغییر چیدمان خانه همچنان اصالت و زیبایی خود را حفظ می‌کنند. تناسبات دقیق، خطوط آرام و پالت رنگی خاکی.',
    note: 'خطوط آرام · تناسباتی فراتر از مدهای فصلی',
    image:
      'https://api.joorchin.ai/assets/667c31cb-fd28-4c93-bebd-bf93de30b840',
    imageAlt: 'طراحی بی‌زمان و نورپردازی آرام',
    reversed: true,
  },
  {
    id: 'craft-integrity',
    badge: 'CRAFT INTEGRITY',
    badgeTone: 'bg-copper-mist text-on-copper-mist',
    icon: Handshake,
    title: '۳. احترام به دست‌رنج کارگاه‌های مستقل',
    description:
      'حمایت مستقیم از کارگاه‌های محلی و هنرمندان مستقل؛ هر سفارش با نام سازنده، شناسنامه متریال و بسته‌بندی محافظ اختصاصی روما برای شما ارسال می‌شود.',
    note: 'همکاری مستقیم با کارگاه‌ها و هنرمندان مستقل',
    image:
      'https://api.joorchin.ai/assets/2e40a699-cefb-4b59-a99f-80179f3ca513',
    imageAlt: 'احترام به دست‌رنج هنرمندان',
    reversed: false,
  },
];

function subscribeDesktopPointer(callback) {
  const mq = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopPointerSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches;
}

/**
 * RUMA Story Page (`/story`):
 * Centered editorial manifesto hero with masked headline & aperture panorama,
 * warm sand founder's narrative & counter-drifting 2-photo collage,
 * alternating 3-pillar chapters, and deep espresso showroom & concierge band.
 */
export default function Story() {
  const shouldReduceMotion = useReducedMotion();
  const canParallax = useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    () => false,
  );
  const { storeSettings } = useAtelierStore();

  const heroFrameRef = useRef(null);
  const collageRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroFrameRef,
    offset: ['start end', 'end start'],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], [-10, 10]);

  const { scrollYProgress: collageScroll } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });
  const collagePrimaryY = useTransform(collageScroll, [0, 1], [14, -14]);
  const collageSecondaryY = useTransform(collageScroll, [0, 1], [-10, 10]);

  const enableParallax = canParallax && !shouldReduceMotion;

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

  const metricsContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.03 : 0.06,
        delayChildren: 0.04,
      },
    },
  };

  const metricItem = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25, ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: 12 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE },
        },
      };

  const heroStagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.02 : 0.08,
        delayChildren: 0.04,
      },
    },
  };

  const heroItem = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25, ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE },
        },
      };

  const headlineReveal = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25, ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: '100%' },
        show: {
          opacity: 1,
          y: '0%',
          transition: { duration: 0.75, ease: EASE },
        },
      };

  const chapterContainer = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.02 : 0.07,
        delayChildren: 0.05,
      },
    },
  };

  const chapterItem = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25, ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE },
        },
      };

  return (
    <div className="min-h-screen bg-paper">
      <SeoHead
        title="داستان و فلسفه روما | RUMA"
        description={homeContent.brandStory.description}
      />

      {/* 1. Centered Editorial Manifesto Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-14">
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto mb-10"
        >
          <motion.nav
            variants={heroItem}
            aria-label="مسیر صفحه"
            className="flex items-center gap-2 text-[11px] font-medium text-muted"
          >
            <Link to={ROUTES.home} className="transition-colors hover:text-espresso">
              خانه
            </Link>
            <ChevronLeft size={13} aria-hidden="true" />
            <span className="text-copper">داستان روما</span>
          </motion.nav>

          <motion.span
            variants={heroItem}
            dir="ltr"
            className="font-display text-xs tracking-[3px] font-medium text-copper uppercase"
          >
            OUR STORY · EST. ۱۴۰۳ · TEHRAN
          </motion.span>

          <h1 className="font-heading text-[32px] leading-[42px] lg:text-[44px] lg:leading-[56px] font-extrabold tracking-[-0.25px] lg:tracking-[-0.5px] text-espresso text-balance overflow-hidden py-1">
            <motion.span variants={headlineReveal} className="block">
              «تجربه‌ای منحصربه‌فرد از یک خرید خاص»
            </motion.span>
          </h1>

          <motion.p variants={heroItem} className="text-base leading-7 text-muted text-pretty">
            از انتخاب دقیق هنرمندان و کارگاه‌ها تا آخرین گره بر بسته‌بندی سفارش، هر تصمیم در
            روما با یک پرسش سنجیده می‌شود: آیا همین اثر را با افتخار در خانه خود جای می‌دادیم؟
          </motion.p>
        </motion.div>

        {/* Wide Panoramic Editorial Frame with Aperture Reveal & Subtle Scroll Parallax */}
        <div ref={heroFrameRef} className="w-full max-w-4xl mx-auto mb-8">
          <motion.div
            style={{ y: enableParallax ? heroParallaxY : 0 }}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(6% 3% 6% 3% round 24px)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }
            }
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.9, delay: 0.15, ease: EASE }}
            className="w-full rounded-3xl overflow-hidden bg-sand border border-line aspect-[16/9] max-h-[480px] will-change-transform"
          >
            <motion.img
              src={HERO_PANORAMA_IMAGE}
              alt="چیدمان چوب گردو و سرامیک دست‌ساز روما"
              loading="eager"
              initial={shouldReduceMotion ? false : { scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.05, ease: EASE }}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </div>

        {/* Subtle Editorial Metrics Strip */}
        <motion.div
          variants={metricsContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-line py-6 text-center"
        >
          <motion.div variants={metricItem} className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              {totalProducts > 0 ? `${formatNumber(totalProducts)} اثر` : '۳۲ اثر'}
            </span>
            <span className="text-xs leading-5 text-muted">قطعات فعال در فروشگاه</span>
          </motion.div>
          <motion.div variants={metricItem} className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              {formatNumber(totalCategories)} مجموعه
            </span>
            <span className="text-xs leading-5 text-muted">شاخه‌های تخصصی چیدمان</span>
          </motion.div>
          <motion.div variants={metricItem} className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              ۱۴ کارگاه
            </span>
            <span className="text-xs leading-5 text-muted">همکاری مستقیم با هنرمندان</span>
          </motion.div>
          <motion.div variants={metricItem} className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-copper tabular-nums">
              ۷ روز
            </span>
            <span className="text-xs leading-5 text-muted">ضمانت بازگشت بی‌قیدوشرط</span>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Founder's Narrative & Craftsmanship Collage (Warm Sand Band) */}
      <section className="bg-sand/65 border-y border-line py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="text-xs font-semibold text-copper">چرا روما شکل گرفت؟</span>
            <h2 className="font-heading text-[26px] leading-[34px] lg:text-[34px] lg:leading-[44px] font-bold text-espresso text-balance">
              برای خانه‌هایی که شتاب‌زده چیده نمی‌شوند
            </h2>
            <p className="text-base leading-7 text-on-paper/85 text-pretty">
              روما در پاییز ۱۴۰۳ با این باور آغاز شد که اشیاء روزمره—از فنجان قهوه‌ی صبح تا چراغ
              کنار مبلمان—می‌توانند آرامش و اصالت را به لحظه‌های عادی زندگی بیاورند.
            </p>
            <p className="text-sm leading-6 text-muted text-pretty">
              ما به‌جای تولید انبوه، با کارگاه‌های کوچک سفالگری، نجاری و چرم‌دوزی در سراسر ایران
              همکاری می‌کنیم تا هر قطعه با متریال خالص، رنگ‌های خاکی و دوام واقعی ساخته شود و با
              بسته‌بندی امضادار به دست شما برسد.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={ROUTES.shopIndex}
                className="group inline-flex items-center gap-2 rounded-full bg-espresso text-on-espresso px-6 py-3 text-sm font-semibold hover:bg-copper transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <span>مشاهده فروشگاه</span>
                <ArrowLeft
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                />
              </Link>
              <a
                href="#pillars"
                className="inline-flex items-center gap-2 rounded-full bg-card text-espresso border border-line px-6 py-3 text-sm font-semibold hover:border-espresso transition-[border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <span>سه اصل انتخاب ما</span>
              </a>
            </div>
          </Reveal>

          {/* 2-Photo Editorial Collage with Layered Scroll Counter-Drift */}
          <div
            ref={collageRef}
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-end"
          >
            <motion.div
              style={{ y: enableParallax ? collagePrimaryY : 0 }}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: shouldReduceMotion ? 0.25 : 0.65, ease: EASE }}
              className="col-span-7 rounded-3xl overflow-hidden bg-card border border-line aspect-[4/5] will-change-transform"
            >
              <motion.img
                src={COLLAGE_PRIMARY_IMAGE}
                alt="سرامیک و شمع موم طبیعی روما"
                loading="lazy"
                initial={shouldReduceMotion ? false : { scale: 1.06 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              style={{ y: enableParallax ? collageSecondaryY : 0 }}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0.25 : 0.65,
                delay: shouldReduceMotion ? 0 : 0.1,
                ease: EASE,
              }}
              className="col-span-5 flex flex-col gap-4 will-change-transform"
            >
              <div className="rounded-3xl overflow-hidden bg-card border border-line aspect-square">
                <motion.img
                  src={COLLAGE_SECONDARY_IMAGE}
                  alt="فنجان سفالی لعاب خاکی"
                  loading="lazy"
                  initial={shouldReduceMotion ? false : { scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-card border border-line p-4">
                <motion.div
                  initial={shouldReduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
                  className="h-[2px] w-8 origin-right bg-copper mb-2.5"
                />
                <span className="text-[11px] font-medium text-copper">کیفیت ماندگار</span>
                <p className="text-xs leading-5 text-espresso mt-1">
                  انتخاب‌شده برای دوام، بافت و هماهنگی با نور طبیعی خانه.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Editorial Chapters: Three Pillars */}
      <section id="pillars" className="scroll-mt-20 max-w-7xl mx-auto px-6 py-16">
        <Reveal className="flex flex-col items-start gap-2 mb-12">
          <span
            dir="ltr"
            className="font-display text-xs tracking-[3px] font-medium text-copper uppercase"
          >
            THREE PILLARS
          </span>
          <h2 className="font-heading text-[26px] leading-[34px] lg:text-[34px] lg:leading-[44px] font-bold text-espresso">
            سه‌گانه‌ی فلسفه‌ی روما
          </h2>
          <p className="text-sm leading-6 text-muted">
            سه معیار تغییرناپذیر که پیش از ورود هر اثر به فروشگاه روما، آن را با دقت می‌آزماییم.
          </p>
        </Reveal>

        <div className="flex flex-col gap-12">
          {PILLAR_CHAPTERS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isLast = idx === PILLAR_CHAPTERS.length - 1;

            return (
              <motion.article
                key={pillar.id}
                variants={chapterContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  isLast ? '' : 'pb-12 border-b border-dotted border-line'
                }`}
              >
                <motion.div
                  variants={chapterItem}
                  className={`lg:col-span-5 rounded-3xl overflow-hidden bg-sand border border-line aspect-[4/3] ${
                    pillar.reversed ? 'order-1 lg:order-2' : ''
                  }`}
                >
                  <motion.img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    initial={shouldReduceMotion ? false : { scale: 1.07 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <div
                  className={`lg:col-span-7 flex flex-col items-start gap-4 ${
                    pillar.reversed ? 'lg:pl-6 order-2 lg:order-1' : 'lg:pr-6'
                  }`}
                >
                  <motion.div
                    variants={chapterItem}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 ${pillar.badgeTone}`}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span dir="ltr" className="text-[11px] font-medium">
                      {pillar.badge}
                    </span>
                  </motion.div>
                  <motion.h3
                    variants={chapterItem}
                    className="font-heading text-2xl leading-[34px] font-bold text-espresso"
                  >
                    {pillar.title}
                  </motion.h3>
                  <motion.p
                    variants={chapterItem}
                    className="text-base leading-7 text-muted text-pretty"
                  >
                    {pillar.description}
                  </motion.p>
                  <motion.span
                    variants={chapterItem}
                    className="text-xs font-semibold text-copper"
                  >
                    {pillar.note}
                  </motion.span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. Showroom & Concierge Band (Deep Espresso) */}
      <section id="atelier" className="scroll-mt-20 max-w-7xl mx-auto px-6 pb-16">
        <Reveal className="rounded-3xl bg-espresso text-on-espresso p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2">
              {siteConfig.logoUrl && (
                <img
                  src={siteConfig.logoUrl}
                  alt="نشان روما"
                  className="w-8 h-8 rounded-lg object-cover bg-paper/90 p-0.5"
                />
              )}
              <span
                dir="ltr"
                className="font-display text-xs tracking-[3px] font-medium text-saffron uppercase"
              >
                VISIT RUMA SHOWROOM
              </span>
            </div>

            <h2 className="font-heading text-[26px] leading-[34px] lg:text-[34px] lg:leading-[44px] font-bold text-on-espresso">
              گالری و فروشگاه حضوری روما
            </h2>

            <p className="text-sm leading-6 text-on-espresso/85 max-w-xl text-pretty">
              اگر پیش از خرید آنلاین مایل به دیدن بافت سنگ‌ها، لعاب سرامیک‌ها و رنگ پارچه‌ها از
              نزدیک هستید، در فضای آرام نمایشگاه روما میزبان شما هستیم.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={ROUTES.productList}
                className="group inline-flex items-center gap-2 rounded-full bg-saffron text-on-saffron px-6 py-3 text-sm font-semibold hover:bg-card transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <span>مشاهده همه محصولات</span>
                <ArrowLeft
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                />
              </Link>
              <Link
                to={ROUTES.shopIndex}
                className="inline-flex items-center gap-2 rounded-full bg-on-espresso/10 text-on-espresso border border-on-espresso/20 px-6 py-3 text-sm font-semibold hover:bg-on-espresso/20 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
              >
                <span>مرور دسته‌بندی‌ها</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-on-espresso/10 border border-on-espresso/15 p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-saffron shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="text-[11px] font-medium text-on-espresso/70">
                  نشانی گالری و تحویل حضوری
                </span>
                <p className="text-sm font-semibold text-on-espresso mt-0.5">
                  {storeSettings?.studioAddress ||
                    'تهران، الهیه، خیابان فرشته، پلاک ۲۴، خانه روما'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-on-espresso/15 pt-4">
              <div className="flex items-start gap-2.5">
                <Phone size={17} className="text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[11px] font-medium text-on-espresso/70">
                    تلفن پشتیبانی
                  </span>
                  <p dir="ltr" className="text-xs font-semibold text-on-espresso tabular-nums mt-0.5 text-end">
                    {storeSettings?.supportPhone || '۰۲۱-۲۲۶۵۸۴۱۰'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail size={17} className="text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-[11px] font-medium text-on-espresso/70">رایانامه</span>
                  <p dir="ltr" className="text-xs font-semibold text-on-espresso mt-0.5 text-end">
                    {storeSettings?.supportEmail || 'hello@ruma.ir'}
                  </p>
                </div>
              </div>
            </div>

            {storeSettings?.giftWrapAvailable !== false && (
              <div className="border-t border-on-espresso/15 pt-3 flex items-center gap-2 text-saffron">
                <Gift size={16} aria-hidden="true" />
                <span className="text-[11px] font-medium">
                  بسته‌بندی هدیه امضادار روما برای تمامی سفارش‌ها فعال است
                </span>
              </div>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
