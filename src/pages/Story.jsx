import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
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
  'https://lh3.googleusercontent.com/aida/ALJJyrBEnoGQwosb2ch8TpjjBToPuBp9Z25ov2uqDcN5Btx-3CZtw_qwnq-P1L-e0ctX4mgTJwboFvIAad7sRTCKkS4lVZJJsn4RGmnk0gj_xmAuHvuMcyig8A2D7DUbBWwnnXS8jwjD0V-_4EGwxJiWzWsOafZUw2hJeZO35haP2MJP5OOkAzvPkJQ9zXuX7qlBJFssGTBvg2TNjOR7ZukK2oE_96pzYzDvt06FKhmMM6HVKyOpwL2_KpWsIXHNfkppHA';

const COLLAGE_PRIMARY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrADDiKJDyHTqpUHZ89_a7R_aPGiNre6DE6pzvTO-IwC9qp9LQUMpcfjfOuKN_07ngK9H1cEJ9SEr_k85ISgKIUkb-37iNXPm_rFrABFYNwQf_SlW2M-yS9pFKKj0-WIOcrZ3b6OwwKH476nGVu4IDi9w2z-DuxZCc6HWsxLewvHaodYPJ3Obr-R-J11X5jqXw6IpAFtj9v_B82mdsKT8h8XloTrOM9sI1IxugF7bdVPrys1DnWwAdfN4Spaqg';

const COLLAGE_SECONDARY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDYgmLrLELeaUsjAXT9fvxa4MoNNaXCBw29KV09ZmhnGmYet3Mt_Ye1rzgAmsRfJp6J6kJ7fksRFtCJkGpkYIRBqduhf4dZw3Ec-yjgFBx1CRQt5whTYbJPawwjooWZ4El7jJ2zlMQab_mpx6mwolcIq95I0_EOXLP5gGg6d15ihEnkDbLgt1A_MBrZ8susluOn78Wv5SO8RyYNVgdsmbS1atD8vS5gxGulAC6DLRCv8aeTQgbDt_6PC_g';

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
      'https://lh3.googleusercontent.com/aida/ALJJyrDBCNPyvE3AGHgcN5-o1rOHgreYz4pnT_MC9T1s48BqJ4wrYg2n9mBzU7Y_-GpZpJHXhx8cDTC33WuMO4YxzwRo6V8uRORweW2cpKcUl1EYpGZlIRj_pFwTAzi7TiKp6YmH3KUrNuRqFGxC-BFkuR40prlJBxzoAOHbRGvQ_O38ECOodCKBHZjOHJDJNf3u-cR9SDUyzJ5iySdVMyDnDmDJzGL_3UHvy3GSqCobOItcd3JaDttIvQeA6I4o',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrDBXaFvLh_O3yrG5HIhXJEpbMfVc_vSjqfEarsgIbOS7mNB8h4F9YaLOC4ShyV_MebKrx6XkYEb3rLVkzL3TmFpBZF1o5Y3QDHbvRN-DK_t80n0MI-0_htvw0Am-hwBksyJepn3oqn03JReGTSZ-RWMaB2a2XMfap9A1NISlYNdOQhbI0KWaoXRsYtRuEw_ob1yXtPHgoqYLfTOPHN8pdmRpqdbWHQp9mdK0AeTA8eJVoiob7urttrbWg',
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
      'https://lh3.googleusercontent.com/aida/ALJJyrA8bTSZhnX2GXFpX9G8CFM3z_0VXoVRYNc2tUcVr7rax4sFQZizsncvjrJwHchegULbdyOipWLevOTmlD6F1Lm_VnfTDXv3eV5TkkqQRC5QOePaxzxDtz-KilCvRx4jz4ng5PYRJslXskbO5vvKocbkqQNupCd-PsPT3X0DlZRgiqinIR33Nfq_WWHgVwDDJtal_jpAtVY-X0b6fhnr6X3TZ2vHZUUem6_U9PMSuzDcAUtazLMCtZ-N7e5R',
    imageAlt: 'احترام به دست‌رنج هنرمندان',
    reversed: false,
  },
];

/**
 * RUMA Story Page (`/story`):
 * Centered editorial manifesto hero with panoramic frame & metrics strip,
 * warm sand founder's narrative & 2-photo collage, alternating 3-pillar chapters,
 * and deep espresso showroom & concierge band.
 */
export default function Story() {
  const shouldReduceMotion = useReducedMotion();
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

  return (
    <div className="min-h-screen bg-paper">
      <SeoHead
        title="داستان و فلسفه روما | RUMA"
        description={homeContent.brandStory.description}
      />

      {/* 1. Centered Editorial Manifesto Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-14">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, ease: EASE }}
          className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto mb-10"
        >
          <nav
            aria-label="مسیر صفحه"
            className="flex items-center gap-2 text-[11px] font-medium text-muted"
          >
            <Link to={ROUTES.home} className="transition-colors hover:text-espresso">
              خانه
            </Link>
            <ChevronLeft size={13} aria-hidden="true" />
            <span className="text-copper">داستان روما</span>
          </nav>

          <span
            dir="ltr"
            className="font-display text-xs tracking-[3px] font-medium text-copper uppercase"
          >
            OUR STORY · EST. ۱۴۰۳ · TEHRAN
          </span>

          <h1 className="font-heading text-[32px] leading-[42px] lg:text-[44px] lg:leading-[56px] font-extrabold tracking-[-0.25px] lg:tracking-[-0.5px] text-espresso text-balance">
            «تجربه‌ای منحصربه‌فرد از یک خرید خاص»
          </h1>

          <p className="text-base leading-7 text-muted text-pretty">
            از انتخاب دقیق هنرمندان و کارگاه‌ها تا آخرین گره بر بسته‌بندی سفارش، هر تصمیم در
            روما با یک پرسش سنجیده می‌شود: آیا همین اثر را با افتخار در خانه خود جای می‌دادیم؟
          </p>
        </motion.div>

        {/* Wide Panoramic Editorial Frame */}
        <Reveal>
          <div className="rounded-3xl overflow-hidden bg-sand border border-line aspect-[21/9] max-h-[460px] mb-8">
            <img
              src={HERO_PANORAMA_IMAGE}
              alt="چیدمان چوب گردو و سرامیک دست‌ساز روما"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        {/* Subtle Editorial Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-line py-6 text-center">
          <div className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              {totalProducts > 0 ? `${formatNumber(totalProducts)} اثر` : '۳۲ اثر'}
            </span>
            <span className="text-xs leading-5 text-muted">قطعات فعال در فروشگاه</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              {formatNumber(totalCategories)} مجموعه
            </span>
            <span className="text-xs leading-5 text-muted">شاخه‌های تخصصی چیدمان</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-espresso tabular-nums">
              ۱۴ کارگاه
            </span>
            <span className="text-xs leading-5 text-muted">همکاری مستقیم با هنرمندان</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-heading text-2xl leading-[34px] font-bold text-copper tabular-nums">
              ۷ روز
            </span>
            <span className="text-xs leading-5 text-muted">ضمانت بازگشت بی‌قیدوشرط</span>
          </div>
        </div>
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
                className="inline-flex items-center gap-2 rounded-full bg-espresso text-on-espresso px-6 py-3 text-sm font-semibold hover:bg-copper transition-colors duration-150 ease-out active:scale-[0.98]"
              >
                <span>مشاهده فروشگاه</span>
                <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <a
                href="#pillars"
                className="inline-flex items-center gap-2 rounded-full bg-card text-espresso border border-line px-6 py-3 text-sm font-semibold hover:border-espresso transition-colors duration-150 ease-out"
              >
                <span>سه اصل انتخاب ما</span>
              </a>
            </div>
          </Reveal>

          {/* 2-Photo Editorial Collage */}
          <Reveal delay={0.1} className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-7 rounded-3xl overflow-hidden bg-card border border-line aspect-[4/5]">
              <img
                src={COLLAGE_PRIMARY_IMAGE}
                alt="سرامیک و شمع موم طبیعی روما"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="rounded-3xl overflow-hidden bg-card border border-line aspect-square">
                <img
                  src={COLLAGE_SECONDARY_IMAGE}
                  alt="فنجان سفالی لعاب خاکی"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl bg-card border border-line p-4">
                <span className="text-[11px] font-medium text-copper">کیفیت ماندگار</span>
                <p className="text-xs leading-5 text-espresso mt-1">
                  انتخاب‌شده برای دوام، بافت و هماهنگی با نور طبیعی خانه.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Alternating Editorial Chapters: Three Pillars */}
      <section id="pillars" className="scroll-mt-20 max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col items-start gap-2 mb-12">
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
        </div>

        <div className="flex flex-col gap-12">
          {PILLAR_CHAPTERS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isLast = idx === PILLAR_CHAPTERS.length - 1;

            return (
              <Reveal key={pillar.id} delay={idx * 0.06}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                    isLast ? '' : 'pb-12 border-b border-dotted border-line'
                  }`}
                >
                  <div
                    className={`lg:col-span-5 rounded-3xl overflow-hidden bg-sand border border-line aspect-[4/3] ${
                      pillar.reversed ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-7 flex flex-col items-start gap-4 ${
                      pillar.reversed ? 'lg:pl-6 order-2 lg:order-1' : 'lg:pr-6'
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 ${pillar.badgeTone}`}
                    >
                      <Icon size={15} aria-hidden="true" />
                      <span dir="ltr" className="text-[11px] font-medium">
                        {pillar.badge}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl leading-[34px] font-bold text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="text-base leading-7 text-muted text-pretty">
                      {pillar.description}
                    </p>
                    <span className="text-xs font-semibold text-copper">{pillar.note}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Showroom & Concierge Band (Deep Espresso) */}
      <section id="atelier" className="scroll-mt-20 max-w-7xl mx-auto px-6 pb-16">
        <div className="rounded-3xl bg-espresso text-on-espresso p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                className="inline-flex items-center gap-2 rounded-full bg-saffron text-on-saffron px-6 py-3 text-sm font-semibold hover:bg-card transition-colors duration-150 ease-out active:scale-[0.98]"
              >
                <span>مشاهده همه محصولات</span>
                <ArrowLeft size={18} strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.shopIndex}
                className="inline-flex items-center gap-2 rounded-full bg-on-espresso/10 text-on-espresso border border-on-espresso/20 px-6 py-3 text-sm font-semibold hover:bg-on-espresso/20 transition-colors duration-150 ease-out"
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
        </div>
      </section>
    </div>
  );
}
