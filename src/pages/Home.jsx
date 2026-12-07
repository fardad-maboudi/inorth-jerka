import { useRef, useSyncExternalStore } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ShieldCheck,
  Lock,
  Truck,
  RotateCcw,
  Sparkles,
  Gem,
  Hourglass,
  Hammer,
  CheckCircle2,
} from 'lucide-react';
import { searchProducts, listCategories } from '@/api/plugins/ecommerce';
import { useHomeSections } from '@/api/home-sections';
import { resolveApiUrl } from '@/api/joorchin';
import ProductSlider from '@/components/ProductSlider';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { ROUTES } from '@/lib/routes';
import { fadeUp, EASE } from '@/lib/motion';
import { homeContent } from './home.content';
import heroBannerWebp from '@/assets/hero-banner.webp';
import heroBannerAvif from '@/assets/hero-banner.avif';

const ICON_MAP = {
  ShieldCheck,
  Lock,
  Truck,
  RotateCcw,
  Sparkles,
  Gem,
  Hourglass,
  Hammer,
};

const VIEWPORT = { once: true, amount: 0.18 };

function makeStaggerContainer(stagger = 0.08, delay = 0.04) {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

function makeCardVariant(shouldReduceMotion, y = 24, duration = 0.72) {
  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.3, ease: EASE } },
    };
  }
  return {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EASE },
    },
  };
}

function subscribeDesktopPointer(callback) {
  const mq = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopPointerSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches;
}

/* --------------------------------------------------------------------------
   3. HERO SECTION
   -------------------------------------------------------------------------- */
function Hero({ content = homeContent.hero }) {
  const shouldReduceMotion = useReducedMotion();
  const canParallax = useSyncExternalStore(subscribeDesktopPointer, getDesktopPointerSnapshot, () => false);

  const { scrollY } = useScroll();
  // Parallax on image layer only: <= 8% travel (40px over 600px scroll = 6.67%)
  const yParallax = useTransform(scrollY, [0, 600], [0, 40]);
  const y = canParallax && !shouldReduceMotion ? yParallax : 0;

  const contentVariants = makeStaggerContainer(shouldReduceMotion ? 0.04 : 0.1, 0.1);
  const itemVariants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : fadeUp;

  const lineReveal = shouldReduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: '100%' },
        show: {
          opacity: 1,
          y: '0%',
          transition: { duration: 0.85, ease: EASE },
        },
      };

  const titleLines = content.title.split('\n');

  return (
    <section className="relative isolate flex min-h-[100dvh] w-full items-center overflow-hidden">
      {/* Hero background image layer with slow silk settle + subtle <= 8% desktop parallax */}
      <motion.div
        style={{ y }}
        initial={shouldReduceMotion ? false : { scale: 1.06, opacity: 0.88 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="pointer-events-none absolute inset-x-0 -top-10 -bottom-10 z-0 select-none will-change-transform"
      >
        {content?.image ? (
          <img
            src={content.image}
            alt={content.title || 'روما'}
            fetchPriority="high"
            width={1920}
            height={1080}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <picture className="h-full w-full">
            <source srcSet={heroBannerAvif} type="image/avif" />
            <source srcSet={heroBannerWebp} type="image/webp" />
            <img
              src={heroBannerWebp}
              alt="روما"
              fetchPriority="high"
              width={1920}
              height={1080}
              className="h-full w-full object-cover object-center"
            />
          </picture>
        )}
      </motion.div>

      {/* Subtle warm gradient overlay to guarantee text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-t from-paper/65 via-transparent to-espresso/15 md:bg-gradient-to-l md:from-paper/75 md:via-paper/30 md:to-transparent"
      />

      <div className="container-max relative z-10 flex min-h-[100dvh] w-full items-center pb-16 pt-24 sm:pt-28 lg:pt-24">
        {/* Start-anchored editorial copy */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-xl text-start"
        >
          <h1 className="font-heading text-4xl font-semibold leading-[1.3] text-ink sm:text-5xl md:text-[3.8rem] text-balance">
            {titleLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden py-0.5">
                <motion.span variants={lineReveal} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-base leading-[1.75] text-neutral-800 md:text-lg"
          >
            {content.description}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={content.primaryCta.to} className="group btn-primary rounded-[4px] active:scale-[0.98]">
              <span>{content.primaryCta.label}</span>
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
            <a
              href={content.secondaryCta.to}
              className="btn-outline rounded-[4px] border-neutral-400/60 bg-paper/70 backdrop-blur-xs hover:border-brand-600 hover:bg-paper active:scale-[0.98]"
            >
              {content.secondaryCta.label}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Quiet editorial scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0.5 } : { opacity: 0, scaleY: 0 }}
        animate={{ opacity: 0.55, scaleY: 1 }}
        transition={{ delay: shouldReduceMotion ? 0 : 1.0, duration: 0.8, ease: EASE }}
        className="pointer-events-none absolute bottom-6 start-1/2 z-10 hidden h-8 w-px -translate-x-1/2 origin-top bg-ink/40 md:block"
      />
    </section>
  );
}

/* --------------------------------------------------------------------------
   4. TRUST ROW (Brewly style under hero)
   -------------------------------------------------------------------------- */
function TrustRow() {
  const items = homeContent.trustRow;
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = makeStaggerContainer(0.07, 0.05);
  const itemVariants = makeCardVariant(shouldReduceMotion, 18, 0.65);

  return (
    <section aria-label="ارزش‌های فروشگاه" className="border-y border-line bg-card py-9 md:py-12">
      <div className="container-max">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid grid-cols-2 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <motion.div
                key={item.id || idx}
                variants={itemVariants}
                className={`group flex flex-col items-center text-center px-4 ${
                  idx % 2 === 1 ? 'border-s border-line' : ''
                } ${
                  idx > 0 ? 'lg:border-s lg:border-line' : 'lg:border-s-0'
                }`}
              >
                <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-sand text-copper transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-sm font-semibold text-espresso md:text-base">
                  {item.label}
                </h3>
                <p className="mt-1 text-xs text-muted leading-relaxed">
                  {item.subline}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   5. CATEGORY TILES (Aurelie tile strip)
   -------------------------------------------------------------------------- */
function CategoryTiles() {
  const shouldReduceMotion = useReducedMotion();
  const { data: serverCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => listCategories({ limit: 8 }),
    staleTime: 5 * 60 * 1000,
  });

  const fallbacks = homeContent.categories.fallbacks;

  // Use server categories only if they exist and include images; otherwise use curated fallbacks
  const hasServerImages =
    Array.isArray(serverCategories) &&
    serverCategories.some((cat) => cat.image || cat.thumbnail || cat.cover);

  // Display four categories as requested
  const categories = (hasServerImages ? serverCategories : fallbacks).slice(0, 4);

  const containerVariants = makeStaggerContainer(0.08, 0.04);
  const cardVariants = makeCardVariant(shouldReduceMotion, 22, 0.7);

  return (
    <section id="collections" className="section-padding scroll-mt-20 bg-paper">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            eyebrow={homeContent.categories.eyebrow}
            title={homeContent.categories.title}
            subtitle={homeContent.categories.subtitle}
            link={{ to: ROUTES.shop, label: homeContent.categories.viewAllLabel }}
          />
        </Reveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex gap-4 overflow-x-auto pb-4 pt-2 px-4 -mx-4 scrollbar-none [scroll-snap-type:x_mandatory] sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:mx-0 sm:pt-2 sm:pb-2 md:gap-6"
        >
          {categories.map((cat, idx) => {
            const catId = cat._id || cat.id;
            const targetUrl = catId ? `${ROUTES.shop}?category=${encodeURIComponent(catId)}` : ROUTES.shop;
            const fallback = fallbacks[idx % fallbacks.length];
            const title = cat.title || cat.name || fallback?.title || '';
            const latin = cat.latin || fallback?.latin;
            const rawImg = cat.image || cat.thumbnail || cat.cover || fallback?.image;
            const img = rawImg ? resolveApiUrl(rawImg) : rawImg;

            return (
              <motion.div
                key={catId || idx}
                variants={cardVariants}
                className="w-[160px] shrink-0 [scroll-snap-align:start] sm:w-auto"
              >
                <Link
                  to={targetUrl}
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-card border border-line p-3 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-sand">
                    {img ? (
                      <img
                        src={img}
                        alt={title}
                        loading="lazy"
                        width={400}
                        height={400}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-copper/40 font-display text-sm tracking-widest">
                        RUMA
                      </div>
                    )}
                  </div>
                  <div className="px-1 pb-0.5 flex items-center justify-between gap-2">
                    <span className="font-heading text-sm md:text-[15px] font-semibold text-espresso transition-colors duration-200 group-hover:text-copper">
                      {title}
                    </span>
                    {latin && (
                      <span dir="ltr" className="font-display text-[11px] tracking-widest text-muted">
                        {latin}
                      </span>
                    )}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   6. GIFT EDIT (Aurelie curated 4-tile grid)
   -------------------------------------------------------------------------- */
function GiftEdit({ content = homeContent.giftEdit }) {
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = makeStaggerContainer(0.09, 0.04);
  const cardVariants = makeCardVariant(shouldReduceMotion, 26, 0.75);

  return (
    <section className="section-padding border-y border-line bg-sand/60">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            title={content.title}
            subtitle={content.subtitle}
            align="center"
          />
        </Reveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 pt-2 pb-4"
        >
          {content.items.map((item) => (
            <motion.div key={item.id} variants={cardVariants} className="min-w-0">
              <Link
                to={item.link}
                className="group relative block aspect-4/5 w-full min-w-0 overflow-hidden rounded-2xl bg-espresso focus-visible:outline-offset-4"
              >
                {/* Background Image: silk smooth expansion on hover */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                />

                {/* Scrim & localized blur behind text only — keeps top product image clear */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-espresso/95 via-espresso/70 to-transparent opacity-80 backdrop-blur-[5px] [mask-image:linear-gradient(to_top,black_50%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_top,black_50%,transparent_100%)] transition-[height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-[65%] group-hover:opacity-95 group-focus-visible:h-[65%] group-focus-visible:opacity-95"
                />

                {/* Text Overlay: rests near bottom, glides up subtly on hover with descriptor */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 pb-5 text-center sm:p-5 sm:pb-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 sm:group-hover:-translate-y-3 md:group-hover:-translate-y-4 group-focus-visible:-translate-y-2 sm:group-focus-visible:-translate-y-3 md:group-focus-visible:-translate-y-4 motion-reduce:transform-none">
                  <h3 className="font-heading text-sm sm:text-base md:text-lg font-semibold leading-snug text-card line-clamp-2 text-balance break-words">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-200/95 leading-relaxed opacity-0 translate-y-3 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none line-clamp-2 break-words">
                    {item.descriptor}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   7. PAIRINGS (Curated 2 wide cards)
   -------------------------------------------------------------------------- */
function Pairings({ content = homeContent.pairings }) {
  const shouldReduceMotion = useReducedMotion();
  const containerVariants = makeStaggerContainer(0.14, 0.04);
  const cardVariants = makeCardVariant(shouldReduceMotion, 24, 0.75);

  return (
    <section className="section-padding border-t border-line bg-paper">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            subtitle={content.subtitle}
          />
        </Reveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {content.items.map((item) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors duration-200 hover:border-copper lg:flex-row"
            >
              <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-sand lg:w-5/12">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                <div>
                  <h3 className="font-heading text-xl font-semibold leading-snug text-espresso md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {item.descriptor}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    to={item.link}
                    className="group/cta link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-copper transition-colors duration-150 hover:text-espresso active:scale-[0.98]"
                  >
                    <span>{item.cta}</span>
                    <ArrowLeft
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/cta:translate-x-0"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   8. TRENDING PRODUCTS SLIDER
   -------------------------------------------------------------------------- */
function TrendingProducts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['home', 'trending'],
    queryFn: () => searchProducts({ sort: '-created_at', limit: 8 }),
    staleTime: 60 * 1000,
  });

  const content = homeContent.trending;
  const products = Array.isArray(data) ? data : data?.items ?? [];

  return (
    <section className="section-padding border-t border-line bg-sand/45">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            title={content.title}
            subtitle={content.subtitle}
            link={{ to: ROUTES.shop, label: content.viewAllLabel }}
          />
        </Reveal>

        {/* Dedicated carousel container with distinguishable sand surface */}
        <Reveal delay={0.08} className="relative rounded-3xl border border-line bg-sand p-4 sm:p-6 overflow-hidden">
          <ProductSlider
            products={products}
            loading={isLoading}
            error={error?.message ?? null}
            emptyMessage="محصولات محبوب به‌زودی به ویترین افزوده می‌شوند"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   9. BRAND STORY (Single Moss Band)
   -------------------------------------------------------------------------- */
function BrandStory({ content = homeContent.brandStory }) {
  const shouldReduceMotion = useReducedMotion();
  const pointsVariants = makeStaggerContainer(0.1, 0.12);
  const pointItemVariants = makeCardVariant(shouldReduceMotion, 16, 0.65);

  return (
    <section
      id="story"
      className="scroll-mt-20 bg-moss-band text-on-moss-band overflow-hidden"
    >
      <div className="container-max section-padding grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Editorial Text Content */}
        <Reveal>
          <p className="eyebrow text-saffron!">
            {content.eyebrow}
          </p>
          <blockquote className="mt-4 font-heading text-2xl font-semibold leading-[1.45] text-on-moss-band sm:text-3xl lg:text-[34px] text-balance">
            {content.quote}
          </blockquote>
          <p className="mt-5 text-base leading-7 text-on-moss-band/85">
            {content.description}
          </p>

          <motion.div
            variants={pointsVariants}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="mt-8 space-y-4 border-t border-on-moss-band/15 pt-7"
          >
            {content.points.map((pt, idx) => {
              const Icon = ICON_MAP[pt.icon] || Sparkles;
              return (
                <motion.div key={idx} variants={pointItemVariants} className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-on-moss-band/10 text-saffron">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-heading text-[15px] font-semibold text-on-moss-band">
                      {pt.title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-5 text-on-moss-band/75">
                      {pt.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={content.cta.to}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-saffron text-on-saffron px-6 py-3 text-sm font-semibold transition-[background-color,transform] duration-150 ease-out hover:bg-card active:scale-[0.98]"
            >
              <span>{content.cta.label}</span>
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
            <Link
              to={ROUTES.story}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-on-moss-band/25 px-6 py-3 text-sm font-semibold text-on-moss-band transition-[background-color,border-color,transform] duration-150 ease-out hover:border-saffron hover:bg-on-moss-band/10 active:scale-[0.98]"
            >
              <span>{content.secondaryCtaLabel}</span>
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          </div>
        </Reveal>

        {/* Feature Visual with silk scale-settle entrance */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE, delay: shouldReduceMotion ? 0 : 0.15 }}
          className="relative"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-on-moss-band/15 bg-moss-950">
            <img
              src={content.image}
              alt="بوتیک و استودیوی روما"
              loading="lazy"
              width={800}
              height={600}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   10. NEW ARRIVALS (Featured showcase slider)
   -------------------------------------------------------------------------- */
function NewArrivals() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['home', 'newest'],
    queryFn: () => searchProducts({ sort: '-created_at', limit: 8 }),
    staleTime: 60 * 1000,
  });

  const content = homeContent.newArrivals;
  const products = Array.isArray(data) ? data : data?.items ?? [];

  return (
    <section className="section-padding border-t border-line bg-paper">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            title={content.title}
            subtitle={content.subtitle}
            link={{ to: ROUTES.shop, label: content.viewAllLabel }}
          />
        </Reveal>

        {/* Distinct warm-white card container on paper ground */}
        <Reveal delay={0.08} className="relative rounded-3xl border border-line bg-card p-4 sm:p-6 overflow-hidden">
          <ProductSlider
            products={products}
            loading={isLoading}
            error={error?.message ?? null}
            emptyMessage="کالکشن جدید به‌زودی رونمایی خواهد شد"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   11. SEASON BANNER (Aurelie full-bleed)
   -------------------------------------------------------------------------- */
function SeasonBanner({ content = homeContent.seasonBanner }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const canParallax = useSyncExternalStore(subscribeDesktopPointer, getDesktopPointerSnapshot, () => false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const y = canParallax && !shouldReduceMotion ? yParallax : 0;

  const copyVariants = makeStaggerContainer(0.09, 0.05);
  const lineVariants = makeCardVariant(shouldReduceMotion, 20, 0.72);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[380px] md:min-h-[460px] overflow-hidden bg-espresso text-on-espresso"
    >
      {/* Background imagery with subtle desktop scroll parallax */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-x-0 -top-8 -bottom-8 will-change-transform"
      >
        <img
          src={content.image}
          alt="کالکشن فصلی روما"
          loading="lazy"
          width={1920}
          height={600}
          className="h-full w-full object-cover object-center opacity-60"
        />
      </motion.div>

      {/* Espresso gradient mask for legibility on text side (inline-start / right) */}
      <div className="absolute inset-0 bg-gradient-to-l from-espresso/90 via-espresso/60 to-transparent" />

      <div className="container-max relative z-10 flex min-h-[380px] md:min-h-[460px] items-center py-16">
        <motion.div
          variants={copyVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="max-w-xl text-start"
        >
          <motion.span variants={lineVariants} className="inline-block text-xs font-semibold text-saffron">
            {content.eyebrow}
          </motion.span>
          <motion.h2
            variants={lineVariants}
            className="mt-3 font-heading text-3xl font-semibold leading-tight text-on-espresso md:text-[44px] md:leading-[56px]"
          >
            {content.title}
          </motion.h2>
          <motion.p
            variants={lineVariants}
            className="mt-4 max-w-md text-sm md:text-base leading-7 text-on-espresso/90"
          >
            {content.subtitle}
          </motion.p>
          <motion.div variants={lineVariants} className="mt-7">
            <Link
              to={content.cta.to}
              className="group inline-flex items-center gap-2 rounded-full bg-saffron text-on-saffron px-6 py-3 text-sm font-semibold transition-colors duration-150 ease-out hover:bg-card active:scale-[0.98]"
            >
              <span>{content.cta.label}</span>
              <ArrowLeft
                size={16}
                strokeWidth={1.5}
                aria-hidden
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   12. TESTIMONIALS (Client voices)
   -------------------------------------------------------------------------- */
function Testimonials({ content = homeContent.testimonials }) {
  const shouldReduceMotion = useReducedMotion();

  if (!content.items || content.items.length === 0) return null;

  const containerVariants = makeStaggerContainer(0.1, 0.04);
  const cardVariants = makeCardVariant(shouldReduceMotion, 22, 0.7);

  return (
    <section aria-label="دیدگاه مشتریان" className="section-padding border-t border-line bg-paper">
      <div className="container-max">
        <Reveal>
          <SectionHeading
            title={content.title}
            subtitle={content.subtitle}
            align="center"
          />
        </Reveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid gap-6 md:grid-cols-3"
        >
          {content.items.map((item) => (
            <motion.article
              key={item.id}
              variants={cardVariants}
              className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-copper motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <p className="text-sm leading-7 text-on-card">
                «{item.quote}»
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <div>
                  <h4 className="font-heading text-sm font-semibold text-espresso">
                    {item.author}
                  </h4>
                  {item.city && (
                    <p className="text-xs text-muted mt-0.5">{item.city}</p>
                  )}
                </div>
                {item.verified && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                    <CheckCircle2 size={14} strokeWidth={1.5} />
                    <span>خریدار تأییدشده</span>
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   HOME PAGE EXPORT
   -------------------------------------------------------------------------- */
export default function Home() {
  const { sections } = useHomeSections();

  return (
    <>
      <Hero content={sections.hero} />
      <CategoryTiles />
      <GiftEdit content={sections.giftEdit} />
      <Pairings content={sections.pairings} />
      <TrendingProducts />
      <BrandStory content={sections.brandStory} />
      <NewArrivals />
      <SeasonBanner content={sections.seasonBanner} />
      <Testimonials content={sections.testimonials} />
      <TrustRow />
    </>
  );
}
