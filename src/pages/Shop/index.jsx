import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  Layers,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useCategories, useProductSearch } from '@/api/plugins/ecommerce';
import SectionHeading from '@/components/SectionHeading';
import { resolveCategoryImage } from '@/lib/category-media';
import { formatNumber } from '@/lib/money';
import { EASE } from '@/lib/motion';
import { ROUTES } from '@/lib/routes';

const FALLBACK_CATEGORIES = [
  {
    id: 'living',
    slug: 'living',
    title: 'خانه و چیدمان',
    latin: 'Living',
    description: 'اشیای دست‌ساز و گرم برای فضای نشیمن',
  },
  {
    id: 'lighting',
    slug: 'lighting',
    title: 'نورپردازی',
    latin: 'Lighting',
    description: 'آباژورها و چراغ‌های رومیزی با نور ملایم',
  },
  {
    id: 'textiles',
    slug: 'textiles',
    title: 'منسوجات',
    latin: 'Textiles',
    description: 'رومیزی، کوسن و بافت‌های الیاف طبیعی',
  },
  {
    id: 'decor',
    slug: 'decor',
    title: 'دکور و سفال',
    latin: 'Decor',
    description: 'گلدان‌های سرامیکی، آینه‌ها و مجسمه‌های مینیمال',
  },
];

function CategoryCardSkeleton() {
  return (
    <div className="rounded-3xl bg-card p-3.5 border border-line/70 shadow-xs">
      <div className="aspect-4/5 w-full rounded-2xl bg-sand/70 animate-pulse" />
      <div className="mt-4 px-1 pb-1 flex items-center justify-between gap-3">
        <div className="space-y-2 flex-1">
          <div className="h-4 w-2/3 rounded-full bg-sand/80 animate-pulse" />
          <div className="h-3 w-1/2 rounded-full bg-sand/60 animate-pulse" />
        </div>
        <div className="size-9 rounded-full bg-sand/70 animate-pulse shrink-0" />
      </div>
    </div>
  );
}

/**
 * RUMA Shop Categories Page (`/shop`):
 * Showcases all store categories with editorial photography, live product counts,
 * and direct navigation into the filtered catalog (`/shop/productlist?category=...`).
 */
export default function ShopCategoriesPage() {
  const shouldReduceMotion = useReducedMotion();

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

  return (
    <div className="min-h-screen bg-paper pb-20">
      {/* 1. Moss Hero Band */}
      <section className="container-max pt-6 sm:pt-8">
        <div className="bg-moss-band relative overflow-hidden rounded-3xl p-8 sm:p-10 md:p-14 text-cream shadow-xl border border-moss-800">
          {/* Subtle warm ambient glows */}
          <div className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full bg-clay/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-saffron/15 blur-3xl" />

          <div className="relative z-10 grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-center">
            <div>
              {/* Breadcrumbs */}
              <nav
                aria-label="مسیر راهنما"
                className="flex items-center gap-1.5 text-xs text-on-moss-band/75"
              >
                <Link
                  to={ROUTES.home}
                  className="transition-colors hover:text-saffron"
                >
                  خانه
                </Link>
                <ChevronLeft size={13} className="text-saffron" />
                <span className="text-saffron font-semibold">فروشگاه</span>
              </nav>

              {/* Eyebrow */}
              <p className="mt-5 text-xs font-semibold text-saffron">
                مجموعه‌ی پاییز و زمستان ۱۴۰۵
              </p>

              {/* Title */}
              <h1 className="mt-2.5 font-heading text-[32px] font-extrabold leading-[42px] lg:text-[44px] lg:leading-[56px] text-on-moss-band text-balance">
                دسته‌بندی‌های فروشگاه
              </h1>

              {/* Narrative description */}
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-7 text-on-moss-band/85 text-pretty">
                کاوش در میان مجموعه‌های اصیل و دست‌چین روما؛ از سرامیک‌های
                استودیویی و نورپردازی گرم تا منسوجات طبیعی و اشیای ماندگار برای
                خانه.
              </p>

              {/* Frosted glass stat badges */}
              <dl className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-2xl bg-on-moss-band/10 px-4 py-2.5 backdrop-blur-md border border-on-moss-band/15 flex items-center gap-2.5">
                  <dt className="font-heading text-lg font-bold text-saffron tabular-nums">
                    {formatNumber(categories.length || 4)}
                  </dt>
                  <dd className="text-[11px] font-medium text-on-moss-band/85">
                    دسته‌بندی فعال
                  </dd>
                </div>
                <div className="rounded-2xl bg-on-moss-band/10 px-4 py-2.5 backdrop-blur-md border border-on-moss-band/15 flex items-center gap-2.5">
                  <dt className="font-heading text-lg font-bold text-saffron tabular-nums">
                    {isProductsLoading && totalProductsCount === 0
                      ? '—'
                      : formatNumber(totalProductsCount)}
                  </dt>
                  <dd className="text-[11px] font-medium text-on-moss-band/85">
                    کالای منتخب
                  </dd>
                </div>
                <div className="rounded-2xl bg-on-moss-band/10 px-4 py-2.5 backdrop-blur-md border border-on-moss-band/15 flex items-center gap-2.5">
                  <dt className="font-heading text-lg font-bold text-saffron tabular-nums">
                    ۱۰۰٪
                  </dt>
                  <dd className="text-[11px] font-medium text-on-moss-band/85">
                    ضمانت اصالت و سلامت
                  </dd>
                </div>
              </dl>

              {/* Hero CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={ROUTES.productList}
                  className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-sm font-bold text-espresso shadow-md transition-[transform,background-color] duration-150 ease-out hover:bg-saffron/90 active:scale-[0.98]"
                >
                  <span>مشاهده همه محصولات</span>
                  <ArrowLeft size={16} strokeWidth={2} aria-hidden />
                </Link>
              </div>
            </div>

            {/* Desktop visual showcase */}
            <div className="relative hidden md:block">
              <div className="relative aspect-5/4 w-full overflow-hidden rounded-2xl border border-cream/20 shadow-2xl">
                <img
                  src={resolveCategoryImage({ slug: 'living' }, 0)}
                  alt="فضای نشیمن پاییزی با محصولات دست‌ساز روما"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-moss-950/60 via-transparent to-transparent" />
              </div>

              {/* Floating saffron callout badge */}
              <div className="absolute -bottom-4 start-6 -rotate-2 rounded-xl bg-saffron px-4 py-2.5 text-espresso shadow-xl">
                <p className="text-[10px] font-semibold">انتخاب فصل</p>
                <p className="font-heading text-sm font-bold">
                  دست‌سازهای ماندگار
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. All Categories Grid */}
      <section className="container-max section-padding">
        <SectionHeading
          eyebrow="COLLECTIONS"
          title="همه دسته‌بندی‌ها"
          subtitle="هر مجموعه را انتخاب کنید تا کالاهای همان دسته را با فیلترهای دقیق ببینید"
          link={{ to: ROUTES.productList, label: 'همه محصولات فروشگاه' }}
        />

        {categoriesError && categories.length === 0 ? (
          <div className="rounded-3xl bg-sand/70 border border-line/70 p-8 sm:p-12 text-center">
            <p className="font-heading text-lg font-bold text-espresso">
              بارگذاری دسته‌بندی‌ها با خطا مواجه شد
            </p>
            <p className="mt-2 text-sm text-muted">
              لطفاً اتصال خود را بررسی کرده و دوباره تلاش کنید.
            </p>
            <button
              type="button"
              onClick={() => refetchCategories()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2.5 text-sm font-bold text-cream transition-transform duration-150 active:scale-[0.98]"
            >
              <RotateCcw size={15} />
              <span>تلاش مجدد</span>
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <CategoryCardSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((cat, idx) => {
              const targetUrl = `${ROUTES.productList}?category=${encodeURIComponent(
                cat.resolvedTarget,
              )}`;

              return (
                <motion.div
                  key={cat.resolvedId}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.25 : 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.05, 0.35),
                    ease: EASE,
                  }}
                >
                  <Link
                    to={targetUrl}
                    className="group flex h-full flex-col rounded-3xl bg-card p-3.5 border border-line/70 shadow-xs transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
                  >
                    {/* Media Frame */}
                    <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-sand/40">
                      <img
                        src={cat.resolvedImage}
                        alt={cat.title}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                      />

                      {/* Subtle top-start count pill */}
                      {cat.resolvedCount != null && (
                        <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-card/90 px-3 py-1 text-[11px] font-bold text-espresso backdrop-blur-xs shadow-xs border border-line/60">
                          <Layers size={12} className="text-brand-600" />
                          <span>{formatNumber(cat.resolvedCount)} کالا</span>
                        </span>
                      )}
                    </div>

                    {/* Card Details */}
                    <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 pb-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          {cat.latin && (
                            <p
                              dir="ltr"
                              className="font-display text-[10px] tracking-[0.25em] uppercase text-muted mb-1"
                            >
                              {cat.latin}
                            </p>
                          )}
                          <h2 className="font-heading text-base sm:text-lg font-bold text-espresso transition-colors duration-150 group-hover:text-brand-600 text-balance">
                            {cat.title}
                          </h2>
                          {cat.description ? (
                            <p className="mt-1 text-xs leading-5 text-muted line-clamp-2 text-pretty">
                              {cat.description}
                            </p>
                          ) : (
                            <p className="mt-1 text-xs text-muted">
                              مشاهده محصولات این مجموعه
                            </p>
                          )}
                        </div>

                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sand text-espresso transition-colors duration-150 group-hover:bg-brand-600 group-hover:text-white"
                        >
                          <ArrowLeft size={16} strokeWidth={1.8} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Editorial Explore All Band */}
      <section className="container-max">
        <div className="bg-copper-gradient relative overflow-hidden rounded-3xl p-8 sm:p-10 text-cream shadow-md">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron">
                <Sparkles size={14} />
                <span>جستجوی پیشرفته در کاتالوگ روما</span>
              </p>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-white text-balance">
                به دنبال رنگ، جنس یا سایز خاصی هستید؟
              </h2>
              <p className="mt-2 text-sm leading-6 text-cream/90 text-pretty">
                در صفحه کامل محصولات می‌توانید تمامی کالاها را بر اساس موجودی،
                رنگ‌بندی، جنس و بازه قیمتی فیلتر و مرتب‌سازی کنید.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to={ROUTES.productList}
                className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3.5 text-sm font-bold text-espresso shadow-md transition-[transform,background-color] duration-150 ease-out hover:bg-sand active:scale-[0.98]"
              >
                <span>ورود به کاتالوگ کامل</span>
                <ArrowLeft size={16} strokeWidth={2} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
