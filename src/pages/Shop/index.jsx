import { useMemo, useRef, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, RotateCcw } from 'lucide-react';
import { useCategories, useProductSearch } from '@/api/plugins/ecommerce';
import Reveal from '@/components/Reveal';
import { resolveCategoryImage } from '@/lib/category-media';
import { formatNumber } from '@/lib/money';
import { EASE } from '@/lib/motion';
import { ROUTES } from '@/lib/routes';

const FALLBACK_CATEGORIES = [
  {
    id: 'living',
    slug: 'living',
    title: 'خانه و چیدمان',
    description: 'میزهای سنگ تراورتن، چوب گردو و سینی‌های پذیرایی دست‌ساز',
  },
  {
    id: 'ceramics',
    slug: 'ceramics',
    title: 'سفال و سرامیک',
    description: 'ظروف و گلدان‌های چرخ‌کاری دست‌ساز با لعاب خاکی',
  },
  {
    id: 'lighting',
    slug: 'lighting',
    title: 'نورپردازی و آباژور',
    description: 'آباژورها و چراغ‌های رومیزی با نور گرم و ملایم',
  },
  {
    id: 'accessories',
    slug: 'accessories',
    title: 'اکسسوری و زیورآلات',
    description: 'جزئیات دست‌ساز و اشیای ظریف روزمره',
  },
  {
    id: 'textiles',
    slug: 'textiles',
    title: 'منسوجات و بافت',
    description: 'رومیزی، کوسن و بافت‌های الیاف طبیعی',
  },
  {
    id: 'decor',
    slug: 'decor',
    title: 'دکور و اشیاء تندیس‌وار',
    description: 'آینه‌ها، مجسمه‌ها و آثار دکوراتیو مینیمال',
  },
];

const MATERIAL_STRIPS = [
  {
    id: 'marble',
    title: 'مرمر و تراورتن',
    subtitle: 'سنگ طبیعی معدن',
    query: 'سنگ',
    image:
      'https://api.joorchin.ai/assets/4023f0a6-b9cf-4dca-a162-07648a1a1aae',
  },
  {
    id: 'walnut',
    title: 'چوب گردو و برنج',
    subtitle: 'نجاری ظریف کارگاهی',
    query: 'چوب',
    image:
      'https://api.joorchin.ai/assets/ddf3843d-4d8f-4130-b6f4-8cb4015f6077',
  },
  {
    id: 'ceramic',
    title: 'سفال و لعاب خاکی',
    subtitle: 'چرخ‌کاری دست‌ساز',
    query: 'سفال',
    image:
      'https://api.joorchin.ai/assets/79be0ccc-7885-4ad1-98ec-0c0c572f1460',
  },
  {
    id: 'linen',
    title: 'کتان و پشم طبیعی',
    subtitle: 'رنگرزی گیاهی اصیل',
    query: 'کتان',
    image:
      'https://api.joorchin.ai/assets/e88bd69f-a90c-4c8f-982c-c72d69326c64',
  },
];

function BentoSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-7 rounded-3xl bg-sand/70 min-h-[380px] lg:min-h-[460px] animate-pulse" />
      <div className="lg:col-span-5 grid grid-cols-1 gap-6">
        <div className="rounded-3xl bg-sand/70 min-h-[218px] animate-pulse" />
        <div className="rounded-3xl bg-sand/70 min-h-[218px] animate-pulse" />
      </div>
    </div>
  );
}

function CategoryCardSkeleton() {
  return (
    <div className="rounded-2xl bg-card border border-line p-3 flex flex-col gap-3">
      <div className="aspect-[4/3] rounded-xl bg-sand/70 animate-pulse" />
      <div className="flex items-center justify-between px-1 pb-1">
        <div className="space-y-2 flex-1">
          <div className="h-4 w-2/3 rounded-full bg-sand/80 animate-pulse" />
          <div className="h-3 w-1/2 rounded-full bg-sand/60 animate-pulse" />
        </div>
        <div className="size-8 rounded-full bg-sand/70 animate-pulse shrink-0" />
      </div>
    </div>
  );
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

/**
 * RUMA Shop Collections Page (`/shop`):
 * Editorial lookbook header with masked headline, asymmetric bento showcase with
 * scroll counterweight, 4-column grid of remaining collections, curated material strip,
 * and catalog CTA banner.
 */
export default function ShopCategoriesPage() {
  const shouldReduceMotion = useReducedMotion();
  const canParallax = useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    () => false,
  );
  const enableParallax = canParallax && !shouldReduceMotion;

  const bentoRef = useRef(null);
  const { scrollYProgress: bentoScroll } = useScroll({
    target: bentoRef,
    offset: ['start end', 'end start'],
  });
  const bentoLeadY = useTransform(bentoScroll, [0, 1], [8, -8]);
  const bentoSideY = useTransform(bentoScroll, [0, 1], [-8, 8]);

  const {
    data: serverCategories = [],
    isLoading: isCategoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useCategories({ limit: 100 });

  const { data: productsResponse, isLoading: isProductsLoading } = useProductSearch({
    limit: 100,
  });

  const products = useMemo(() => {
    return (
      productsResponse?.items ??
      (Array.isArray(productsResponse) ? productsResponse : [])
    );
  }, [productsResponse]);

  const totalProductsCount =
    typeof productsResponse?.total === 'number'
      ? productsResponse.total
      : products.length;

  // Build product count map by category id/slug/title
  const productCountByCategory = useMemo(() => {
    const counts = new Map();
    for (const p of products) {
      const cat = p?.category;
      if (!cat) continue;
      const keys = [cat._id, cat.id, cat.slug, cat.title, cat.name]
        .filter(Boolean)
        .map((k) => String(k).toLowerCase());
      const uniqueKeys = new Set(keys);
      for (const k of uniqueKeys) {
        counts.set(k, (counts.get(k) || 0) + 1);
      }
    }
    return counts;
  }, [products]);

  // Merge server categories with any distinct categories present on products
  const categories = useMemo(() => {
    const list = Array.isArray(serverCategories)
      ? serverCategories
          .map((c) => ({
            ...c,
            title: c.title || c.name || c.label || '',
          }))
          .filter((c) => Boolean(c.title))
      : [];

    const seen = new Set(
      list.map((c) => String(c._id || c.id || c.slug || c.title).toLowerCase()),
    );

    for (const p of products) {
      if (p?.category && (p.category.title || p.category.name)) {
        const id = p.category._id || p.category.id || p.category.slug || p.category.title;
        const key = String(id).toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          list.push({
            _id: p.category._id || p.category.id,
            id: p.category.id || p.category._id,
            slug: p.category.slug,
            title: p.category.title || p.category.name,
            description: p.category.description,
            image: p.category.image || p.category.thumbnail || p.category.cover,
          });
        }
      }
    }

    const sourceList = list.length > 0 ? list : isCategoriesLoading ? [] : FALLBACK_CATEGORIES;

    return sourceList.map((cat, idx) => {
      const id = cat._id || cat.id || cat.slug || String(idx);
      const countKeys = [cat._id, cat.id, cat.slug, cat.title]
        .filter(Boolean)
        .map((k) => String(k).toLowerCase());
      let resolvedCount = typeof cat.count === 'number' ? cat.count : null;
      if (resolvedCount == null) {
        for (const k of countKeys) {
          if (productCountByCategory.has(k)) {
            resolvedCount = productCountByCategory.get(k);
            break;
          }
        }
      }

      return {
        ...cat,
        resolvedId: id,
        resolvedTarget: cat._id || cat.id || cat.slug || cat.title,
        resolvedImage: resolveCategoryImage(cat, idx),
        resolvedCount,
      };
    });
  }, [serverCategories, products, productCountByCategory, isCategoriesLoading]);

  const isLoading = isCategoriesLoading && categories.length === 0;
  const flagshipCategories = categories.slice(0, 3);
  const remainingCategories = categories.slice(3);
  const leadCategory = flagshipCategories[0];
  const secondaryCategories = flagshipCategories.slice(1, 3);

  const categoryUrl = (cat) =>
    `${ROUTES.productList}?category=${encodeURIComponent(cat.resolvedTarget)}`;

  const headerStagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.02 : 0.07,
        delayChildren: 0.04,
      },
    },
  };

  const headerItem = shouldReduceMotion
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
          transition: { duration: 0.7, ease: EASE },
        },
      };

  const gridContainerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0.02 : 0.05,
        delayChildren: 0.04,
      },
    },
  };

  const gridItemVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.25, ease: EASE } },
      }
    : {
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE },
        },
      };

  return (
    <div className="min-h-screen bg-paper">
      {/* 1. Editorial Lookbook Header + Asymmetric Bento Showcase */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-14 border-b border-line">
        <motion.div
          variants={headerStagger}
          initial="hidden"
          animate="show"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="flex flex-col items-start gap-3">
            <motion.nav
              variants={headerItem}
              aria-label="مسیر صفحه"
              className="flex items-center gap-2 text-[11px] font-medium text-muted"
            >
              <Link to={ROUTES.home} className="transition-colors hover:text-espresso">
                خانه
              </Link>
              <ChevronLeft size={13} aria-hidden="true" />
              <span className="text-copper">مجموعه‌های فروشگاه</span>
            </motion.nav>

            <motion.span
              variants={headerItem}
              dir="ltr"
              className="font-display text-xs tracking-[3px] font-medium text-copper uppercase"
            >
              RUMA CURATED GALLERIES
            </motion.span>

            <h1 className="font-heading text-[32px] leading-[42px] lg:text-[44px] lg:leading-[56px] font-extrabold tracking-[-0.25px] lg:tracking-[-0.5px] text-espresso text-balance overflow-hidden py-0.5">
              <motion.span variants={headlineReveal} className="block">
                گالری مجموعه‌های روما
              </motion.span>
            </h1>

            <motion.p variants={headerItem} className="text-base leading-7 text-muted max-w-2xl text-pretty">
              هر مجموعه بر پایه یک متریال اصیل و حال‌وهوای ویژه شکل گرفته است؛ از سفال‌های
              دست‌ساز و سنگ مرمر تا نورپردازی گرم و منسوجات طبیعی.
            </motion.p>
          </div>

          <motion.div variants={headerItem} className="shrink-0 self-start lg:self-end">
            <Link
              to={ROUTES.productList}
              className="group inline-flex items-center gap-2 rounded-full bg-espresso text-on-espresso px-6 py-3.5 text-sm font-semibold hover:bg-copper transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            >
              <span>
                {isProductsLoading && totalProductsCount === 0
                  ? 'مشاهده همه محصولات'
                  : `مشاهده همه محصولات (${formatNumber(totalProductsCount)})`}
              </span>
              <ArrowLeft
                size={18}
                strokeWidth={1.8}
                aria-hidden="true"
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Asymmetric Editorial Bento of Top 3 Flagship Collections */}
        {isLoading ? (
          <BentoSkeleton />
        ) : categoriesError && categories.length === 0 ? null : leadCategory ? (
          <div ref={bentoRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Flagship Large Card (7 cols) */}
            <motion.div
              style={{ y: enableParallax ? bentoLeadY : 0 }}
              className="lg:col-span-7 flex will-change-transform"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: 'inset(5% 3% 5% 3% round 24px)' }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }
              }
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.75, delay: 0.08, ease: EASE }}
            >
              <Link
                to={categoryUrl(leadCategory)}
                className="group relative w-full rounded-3xl overflow-hidden bg-espresso min-h-[380px] lg:min-h-[460px] flex items-end"
              >
                <motion.img
                  src={leadCategory.resolvedImage}
                  alt={leadCategory.title}
                  loading="eager"
                  initial={shouldReduceMotion ? false : { scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.95, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />
                <div className="relative p-7 lg:p-9 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex self-start rounded-full bg-saffron text-on-saffron px-3 py-1 text-[11px] font-medium tabular-nums">
                      {leadCategory.resolvedCount != null
                        ? `مجموعه شاخص · ${formatNumber(leadCategory.resolvedCount)} کالا`
                        : 'مجموعه شاخص'}
                    </span>
                    <h2 className="font-heading text-[26px] leading-[34px] lg:text-[34px] lg:leading-[44px] font-bold text-on-espresso">
                      {leadCategory.title}
                    </h2>
                    <p className="text-sm leading-6 text-on-espresso/85 max-w-md line-clamp-2">
                      {leadCategory.description ||
                        'اشیای دست‌ساز و ماندگار برای فضای زندگی'}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-card text-espresso flex items-center justify-center shrink-0 group-hover:bg-saffron transition-colors duration-150 ease-out"
                  >
                    <ArrowLeft
                      size={18}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* End Stacked Editorial Pair (5 cols) */}
            {secondaryCategories.length > 0 && (
              <motion.div
                style={{ y: enableParallax ? bentoSideY : 0 }}
                className="lg:col-span-5 grid grid-cols-1 gap-6 will-change-transform"
              >
                {secondaryCategories.map((cat, idx) => (
                  <motion.div
                    key={cat.resolvedId}
                    className="flex"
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
                    transition={{
                      duration: shouldReduceMotion ? 0.2 : 0.7,
                      delay: shouldReduceMotion ? 0 : 0.14 + idx * 0.08,
                      ease: EASE,
                    }}
                  >
                    <Link
                      to={categoryUrl(cat)}
                      className="group relative w-full rounded-3xl overflow-hidden bg-espresso min-h-[218px] flex items-end"
                    >
                      <motion.img
                        src={cat.resolvedImage}
                        alt={cat.title}
                        loading="eager"
                        initial={shouldReduceMotion ? false : { scale: 1.05 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.12 + idx * 0.06, ease: EASE }}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/60 to-espresso/15" />
                      <div className="relative p-6 w-full flex items-end justify-between gap-4">
                        <div>
                          <span className="text-[11px] font-medium text-saffron tabular-nums">
                            {cat.resolvedCount != null
                              ? `${formatNumber(cat.resolvedCount)} کالای استودیویی`
                              : 'مجموعه منتخب'}
                          </span>
                          <h2 className="font-heading text-2xl leading-[34px] font-bold text-on-espresso mt-0.5">
                            {cat.title}
                          </h2>
                        </div>
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 rounded-full bg-card/90 text-espresso flex items-center justify-center shrink-0 group-hover:bg-saffron transition-colors duration-150 ease-out"
                        >
                          <ArrowLeft
                            size={18}
                            strokeWidth={1.8}
                            className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                          />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        ) : null}
      </section>

      {/* 2. Remaining Collections in a Balanced 4-col Grid */}
      {(isLoading ||
        (categoriesError && categories.length === 0) ||
        remainingCategories.length > 0) && (
        <section className="max-w-7xl mx-auto px-6 py-14">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span
                dir="ltr"
                className="font-display text-xs tracking-[3px] font-medium text-copper uppercase"
              >
                ALL COLLECTIONS
              </span>
              <h2 className="font-heading text-[26px] leading-[34px] lg:text-[34px] lg:leading-[44px] font-bold text-espresso mt-1">
                سایر دسته‌بندی‌های فروشگاه
              </h2>
              <p className="text-sm leading-6 text-muted">
                هر مجموعه را انتخاب کنید تا کالاهای همان دسته را با فیلترهای دقیق ببینید
              </p>
            </div>
          </Reveal>

          {categoriesError && categories.length === 0 ? (
            <div className="rounded-3xl bg-sand/70 border border-line p-8 sm:p-12 text-center">
              <p className="font-heading text-lg font-bold text-espresso">
                بارگذاری دسته‌بندی‌ها با خطا مواجه شد
              </p>
              <p className="mt-2 text-sm text-muted">
                لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.
              </p>
              <button
                type="button"
                onClick={() => refetchCategories()}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2.5 text-sm font-bold text-on-espresso transition-transform duration-150 active:scale-[0.98]"
              >
                <RotateCcw size={15} />
                <span>تلاش مجدد</span>
              </button>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <CategoryCardSkeleton key={idx} />
              ))}
            </div>
          ) : (
            <motion.div
              variants={gridContainerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {remainingCategories.map((cat, idx) => (
                <motion.div key={cat.resolvedId} variants={gridItemVariants}>
                  <Link
                    to={categoryUrl(cat)}
                    className="group rounded-2xl bg-card border border-line p-3 flex flex-col gap-3 hover:-translate-y-0.5 hover:border-copper transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 h-full"
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-sand">
                      <img
                        src={cat.resolvedImage}
                        alt={cat.title}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                      />
                    </div>
                    <div className="flex items-center justify-between px-1 pb-1 gap-2">
                      <div className="min-w-0">
                        <h3 className="font-heading text-[15px] leading-6 font-semibold text-espresso truncate">
                          {cat.title}
                        </h3>
                        <span className="text-xs leading-5 text-muted tabular-nums">
                          {cat.resolvedCount != null
                            ? `${formatNumber(cat.resolvedCount)} محصول`
                            : 'مشاهده محصولات'}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-sand text-espresso flex items-center justify-center shrink-0 group-hover:bg-espresso group-hover:text-on-espresso transition-colors duration-150 ease-out"
                      >
                        <ArrowLeft size={16} strokeWidth={1.8} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      )}

      {/* 3. Curated Material & Mood Strip (Warm Sand Band) */}
      <section className="bg-sand/70 border-y border-line py-12">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-heading text-2xl leading-[34px] font-bold text-espresso">
                انتخاب بر اساس متریال اصلی
              </h2>
              <p className="text-xs leading-5 text-muted">
                جست‌وجوی مستقیم میان آثار بر پایه جنس و بافت طبیعی
              </p>
            </div>
          </Reveal>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {MATERIAL_STRIPS.map((mat) => (
              <motion.div key={mat.id} variants={gridItemVariants}>
                <Link
                  to={`${ROUTES.productList}?q=${encodeURIComponent(mat.query)}`}
                  className="group rounded-2xl bg-card border border-line p-4 flex items-center gap-3.5 hover:-translate-y-0.5 hover:border-copper transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-sand">
                    <img
                      src={mat.image}
                      alt={mat.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-[15px] leading-6 font-semibold text-espresso">
                      {mat.title}
                    </h3>
                    <span className="text-xs leading-5 text-muted">{mat.subtitle}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Copper Advanced Catalog CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <Reveal className="rounded-3xl bg-copper text-on-copper p-7 lg:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="inline-flex self-start rounded-full bg-saffron text-on-saffron px-3 py-0.5 text-[11px] font-medium">
              جست‌وجوی پیشرفته در کاتالوگ روما
            </span>
            <h2 className="font-heading text-2xl leading-[34px] font-bold text-on-copper">
              به دنبال رنگ، جنس یا سایز خاصی هستید؟
            </h2>
            <p className="text-sm leading-6 text-on-copper">
              در صفحه کامل محصولات می‌توانید تمامی کالاها را بر اساس موجودی، رنگ‌بندی،
              جنس و بازه قیمتی فیلتر و مرتب‌سازی کنید.
            </p>
          </div>
          <Link
            to={ROUTES.productList}
            className="group inline-flex items-center gap-2 rounded-full bg-card text-espresso px-6 py-3.5 text-sm font-semibold hover:bg-saffron transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] shrink-0 active:scale-[0.98]"
          >
            <span>ورود به کاتالوگ کامل</span>
            <ArrowLeft
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
