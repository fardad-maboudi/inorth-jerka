import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Star,
  Loader2,
  Check,
  Sparkles,
  MessageCircleQuestion,
  ChevronDown,
  X,
  ZoomIn,
  PackageCheck,
  MapPin,
  FileText,
  SlidersHorizontal,
  HeartHandshake,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Tag,
} from 'lucide-react';
import {
  useProduct,
  searchProducts,
  useCategory,
  useStorefront,
} from '@/api/plugins/ecommerce';
import { useCart } from '@/lib/cart-context';
import { useCartDrawer } from '@/components/cart-drawer-context';
import ProductGrid from '@/components/ProductGrid';
import Reveal from '@/components/Reveal';
import { formatPrice, formatMoney, formatNumber } from '@/lib/money';
import { ROUTES } from '@/lib/routes';
import { fadeUp, staggerParent, EASE } from '@/lib/motion';
import { resolveProductGallery } from '@/lib/product-media';
import { resolveProductDetails } from '@/lib/product-details';

/**
 * Editorial Gallery with Scroll-Linked Parallax Translation:
 * - Image is slightly smaller within its container (padded frame with floating card).
 * - When user scrolls down, the image moves downward within its own container,
 *   smoothly following scroll progress until it reaches the same vertical position
 *   as the adjacent product details section.
 * - Smooth AnimatePresence crossfade when switching thumbnails.
 * - Fullscreen lightbox modal with keyboard navigation.
 */
function Gallery({ images = [], title = '', badges = [], containerRef }) {
  const [active, setActive] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const imageBlockRef = useRef(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowRight') setActive((prev) => (prev - 1 + images.length) % images.length);
      if (e.key === 'ArrowLeft') setActive((prev) => (prev + 1) % images.length);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen, images.length]);

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setActive((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setActive((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (!containerRef?.current || !imageBlockRef.current) return;

    const measure = () => {
      if (!containerRef?.current || !imageBlockRef.current) return;
      if (window.innerWidth < 1024) {
        setMaxTravel(0);
        return;
      }
      const cHeight = containerRef.current.offsetHeight;
      const iHeight = imageBlockRef.current.offsetHeight;
      const available = Math.max(0, cHeight - iHeight - 64);
      setMaxTravel(available);
    };

    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(containerRef.current);
    if (imageBlockRef.current) ro.observe(imageBlockRef.current);

    return () => ro.disconnect();
  }, [containerRef, images]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 160px', 'end end'],
  });

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isDesktop ? maxTravel : 0],
    { clamp: true }
  );

  const smoothY = useSpring(rawY, {
    stiffness: 220,
    damping: 28,
    mass: 0.4,
  });

  const shouldReduceMotion = useReducedMotion();

  if (!images.length) {
    return (
      <div className="flex aspect-4/5 w-full items-center justify-center rounded-2xl border border-line bg-sand/50">
        <span className="font-display text-4xl tracking-[0.35em] text-brand-700/40">RUMA</span>
      </div>
    );
  }

  const safeIndex = active < images.length ? active : 0;
  const currentSrc = images[safeIndex];

  return (
    <>
      <motion.div
        ref={imageBlockRef}
        style={{ y: shouldReduceMotion ? 0 : smoothY }}
        className="flex flex-col gap-4 w-full will-change-transform"
      >
        <motion.div
          role="button"
          tabIndex={0}
          onClick={() => setIsModalOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsModalOpen(true);
            }
          }}
          aria-label={`بزرگ‌نمایی تصویر ${title}`}
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: 'inset(4% 2% 4% 2% round 24px)' }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }
          }
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: EASE }}
          className="group relative aspect-square w-full overflow-hidden rounded-3xl border border-line bg-sand cursor-zoom-in focus-visible:outline-2 focus-visible:outline-copper"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSrc}
              src={currentSrc}
              alt={title ? `${title} — تصویر ${safeIndex + 1}` : ''}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.15 : 0.32, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
            />
          </AnimatePresence>

          {badges.length > 0 && (
            <div className="pointer-events-none absolute start-4 top-4 z-10 flex flex-col gap-1.5">
              {badges.map((b) => (
                <span
                  key={b.text}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-medium leading-none ${
                    b.variant === 'espresso'
                      ? 'bg-moss-band text-on-moss-band'
                      : b.variant === 'copper'
                        ? 'bg-copper text-on-copper'
                        : 'bg-card/90 backdrop-blur-sm border border-line text-espresso'
                  }`}
                >
                  {b.text}
                </span>
              ))}
            </div>
          )}

          <div className="pointer-events-none absolute bottom-3.5 end-3.5 z-10 size-8 rounded-full bg-espresso/75 text-on-espresso backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <ZoomIn size={14} />
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="تصویر قبلی"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 size-9 rounded-full bg-card/85 backdrop-blur-md text-espresso border border-line flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 opacity-90"
              >
                <ChevronRight size={17} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="تصویر بعدی"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 size-9 rounded-full bg-card/85 backdrop-blur-md text-espresso border border-line flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 opacity-90"
              >
                <ChevronLeft size={17} />
              </button>
            </>
          )}
        </motion.div>

        {images.length > 1 && (
          <div
            className="grid grid-cols-4 gap-3"
            role="tablist"
            aria-label="تصاویر محصول"
          >
            {images.slice(0, 4).map((src, i) => {
              const isSelected = safeIndex === i;
              return (
                <button
                  key={src + i}
                  type="button"
                  role="tab"
                  onClick={() => setActive(i)}
                  aria-label={`نمایش تصویر ${i + 1} از ${title}`}
                  aria-selected={isSelected}
                  className={`relative aspect-square overflow-hidden rounded-2xl bg-sand transition-[opacity,transform] duration-150 active:scale-95 ${
                    isSelected
                      ? 'opacity-100'
                      : 'border border-line opacity-80 hover:opacity-100 hover:border-espresso'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-thumb-ring"
                      transition={{ duration: shouldReduceMotion ? 0.1 : 0.25, ease: EASE }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-copper"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/85 backdrop-blur-md p-4 sm:p-6 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`نمایش تمام‌صفحه تصویر ${title}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-4xl w-full max-h-[92vh]"
            >
              <div className="flex w-full items-center justify-between pb-3 sm:pb-4 text-cream">
                <div className="flex items-center gap-2 rounded-full bg-espresso/70 border border-white/10 px-3.5 py-1 text-xs font-heading font-medium text-cream backdrop-blur-xs">
                  <span className="truncate max-w-[180px] sm:max-w-xs">{title}</span>
                  <span className="text-white/40">•</span>
                  <span>
                    {formatNumber(safeIndex + 1)} از {formatNumber(images.length)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="بستن تصویر"
                  className="size-9 sm:size-10 rounded-full bg-card/90 text-ink border border-line/70 shadow-md flex items-center justify-center hover:bg-card hover:scale-105 active:scale-95 transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative flex items-center justify-center w-full max-h-[70vh] sm:max-h-[74vh] overflow-hidden rounded-3xl bg-card border border-line/70 p-3 sm:p-5 shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSrc}
                    src={currentSrc}
                    alt={title ? `${title} — تصویر ${safeIndex + 1}` : ''}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="max-h-[64vh] sm:max-h-[68vh] w-auto max-w-full object-contain rounded-2xl select-none"
                  />
                </AnimatePresence>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="تصویر قبلی"
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 size-10 sm:size-11 rounded-full bg-card/90 text-ink border border-line/70 shadow-md flex items-center justify-center hover:bg-card hover:scale-110 active:scale-95 transition-all"
                    >
                      <ChevronRight size={20} />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="تصویر بعدی"
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 size-10 sm:size-11 rounded-full bg-card/90 text-ink border border-line/70 shadow-md flex items-center justify-center hover:bg-card hover:scale-110 active:scale-95 transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex items-center justify-center gap-2 pt-3 sm:pt-4 overflow-x-auto max-w-full">
                  {images.map((src, i) => {
                    const isSelected = safeIndex === i;
                    return (
                      <button
                        key={src + i}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`انتخاب تصویر ${i + 1}`}
                        className={`relative size-12 sm:size-14 shrink-0 overflow-hidden rounded-xl border bg-card p-0.5 transition-all duration-200 active:scale-95 ${
                          isSelected
                            ? 'border-brand-600 ring-2 ring-brand-600/40 opacity-100 scale-105'
                            : 'border-white/20 opacity-60 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={src}
                          alt=""
                          loading="lazy"
                          className="h-full w-full rounded-[8px] object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Accordion({ title, children, defaultOpen = false, icon: Icon = Sparkles }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-line/70 bg-card overflow-hidden transition-all duration-200">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between p-4 sm:p-5 text-start font-heading text-sm font-semibold text-ink transition-colors duration-200 hover:text-brand-600"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-sand/60 text-brand-600">
            <Icon size={16} strokeWidth={1.8} />
          </span>
          <span>{title}</span>
        </div>
        <ChevronDown
          size={17}
          strokeWidth={1.8}
          className={`shrink-0 text-muted transition-transform duration-250 ease-out ${open ? 'rotate-180 text-brand-600' : 'rotate-0'}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 pt-2 text-sm leading-8 text-muted border-t border-line/40">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

const ASSURANCES = [
  { icon: ShieldCheck, title: 'اصالت کالا', text: 'ضمانت اصالت و کیفیت تمام محصولات' },
  { icon: Truck, title: 'ارسال ایمن', text: 'بسته‌بندی چندلایه و ارسال مطمئن' },
  { icon: RefreshCcw, title: 'بازگشت آسان', text: '۷ روز مهلت تعویض یا بازگشت سفارش' },
];

const SHIPPING_LABELS = {
  'In-store pickup': 'تحویل حضوری از فروشگاه',
  'Standard Shipping': 'ارسال استاندارد پستی / پیک',
};

function formatShippingMethod(method, currency) {
  const name = SHIPPING_LABELS[method.name] || method.name || 'روش ارسال';
  let costText = 'رایگان';
  if (method.pricing !== 'free' && Number(method.cost) > 0) {
    costText = formatMoney(method.cost, currency);
  }
  const etaText =
    Number(method.etaDays) > 0
      ? `تحویل حدود ${formatNumber(method.etaDays)} روز کاری`
      : method.kind === 'pickup'
        ? 'آماده تحویل در همان روز'
        : 'ارسال سریع پس از ثبت سفارش';
  const thresholdText =
    Number(method.freeThreshold) > 0
      ? `ارسال رایگان برای سفارش‌های بالای ${formatMoney(method.freeThreshold, currency)}`
      : null;

  return { name, costText, etaText, thresholdText };
}

export default function ProductDetail() {
  const { id } = useParams();

  const {
    data: product = null,
    error,
    isLoading,
  } = useProduct(id);

  return (
    <div className="min-h-screen bg-paper pb-20">
      <div className="container-max pt-6 sm:pt-8">
        {error ? (
          <div className="mx-auto max-w-lg border border-line bg-card p-10 text-center rounded-3xl my-12 shadow-sm">
            <h1 className="font-heading text-xl font-bold text-ink">محصول مورد نظر یافت نشد</h1>
            <p className="mt-3 text-sm leading-7 text-muted">
              {error.message || 'ممکن است این محصول حذف شده یا آدرس وارد شده نادرست باشد.'}
            </p>
            <Link to={ROUTES.shop} className="btn-outline mt-8 px-6 py-2.5 text-xs rounded-full">
              بازگشت به فروشگاه
            </Link>
          </div>
        ) : isLoading || !product ? (
          <ProductSkeleton />
        ) : (
          <LoadedProduct key={product._id || product.id} product={product} />
        )}
      </div>
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div>
      <div className="mb-8 flex items-center gap-2">
        <div className="h-4 w-14 rounded-full bg-line/60 animate-pulse" />
        <span className="text-line">/</span>
        <div className="h-4 w-16 rounded-full bg-line/60 animate-pulse" />
        <span className="text-line">/</span>
        <div className="h-4 w-32 rounded-full bg-line/60 animate-pulse" />
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14" aria-busy>
        <div className="h-[640px] w-full rounded-3xl border border-line/70 bg-sand/40 animate-pulse flex items-center justify-center p-8">
          <div className="aspect-4/5 w-4/5 rounded-2xl bg-card/60 animate-pulse" />
        </div>

        <div className="space-y-6 pt-2">
          <div className="h-3.5 w-24 rounded-full bg-line/60 animate-pulse" />
          <div className="h-9 w-3/4 rounded-2xl bg-line/70 animate-pulse" />
          <div className="h-7 w-1/3 rounded-full bg-line/60 animate-pulse" />
          <div className="border-t border-line/60 pt-6 space-y-3">
            <div className="h-4 w-full rounded-full bg-line/45 animate-pulse" />
            <div className="h-4 w-5/6 rounded-full bg-line/45 animate-pulse" />
            <div className="h-4 w-2/3 rounded-full bg-line/45 animate-pulse" />
          </div>
          <div className="h-14 w-full rounded-2xl bg-line/50 animate-pulse pt-4" />
        </div>
      </div>
    </div>
  );
}

const DETAIL_TABS = [
  { id: 'intro', label: 'معرفی و بررسی محصول', icon: FileText },
  { id: 'specs', label: 'مشخصات فنی و ابعاد', icon: SlidersHorizontal },
  { id: 'shipping', label: 'ارسال و ضمانت', icon: Truck },
  { id: 'faq', label: 'پرسش‌های متداول', icon: HelpCircle },
];

const VARIANT_COLOR_MAP = {
  مسی: 'bg-brand-600',
  آجری: 'bg-clay',
  خردلی: 'bg-saffron',
  زیتونی: 'bg-moss-800',
  سبز: 'bg-moss-800',
  کرم: 'bg-[#f0e6d6]',
  قهوه‌ای: 'bg-[#6d4c38]',
  چوب: 'bg-[#8c6747]',
  مشکی: 'bg-[#222222]',
  آبی: 'bg-[#4a6b82]',
  سفید: 'bg-[#ffffff]',
  طوسی: 'bg-[#9e9e9e]',
};

function LoadedProduct({ product }) {
  const { add, items: cartItems = [] } = useCart();
  const { openDrawer } = useCartDrawer();
  const details = useMemo(() => resolveProductDetails(product), [product]);
  const hasServerVariants = Array.isArray(product.variants) && product.variants.length > 0;
  const variants = hasServerVariants ? product.variants : details.variants;
  const [variant, setVariant] = useState(() => {
    if (variants.length === 0) return null;
    return variants.find((v) => v.stock == null || Number(v.stock) > 0) || variants[0];
  });
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('intro');

  const galleryContainerRef = useRef(null);
  const detailsColRef = useRef(null);

  const { data: categoryData } = useCategory(product?.categoryId, {
    enabled: Boolean(product?.categoryId),
  });

  const { data: storefront } = useStorefront();
  const { data: relatedData } = useRelated(product);

  const productId = product._id || product.id;
  const priceable = variant?.price != null ? variant : product;
  const activeCurrency = priceable.currency || storefront?.settings?.currency || 'IRR';

  const hasStockField = Object.prototype.hasOwnProperty.call(priceable, 'stock') || Object.prototype.hasOwnProperty.call(product, 'stock');
  const stockCount = hasStockField ? Number(priceable.stock ?? product.stock ?? 0) : null;
  const outOfStock = hasStockField && stockCount <= 0;
  const lowStock = hasStockField && stockCount > 0 && stockCount <= 5;

  const selectedVariantId = variant ? (variant.sku || variant._id || variant.id) : undefined;
  const cartVariantId = hasServerVariants ? selectedVariantId : undefined;
  const inCartQty = useMemo(() => {
    return cartItems
      .filter((item) => item.productId === productId && (!cartVariantId || item.variantId === cartVariantId))
      .reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  }, [cartItems, productId, cartVariantId]);

  const maxAddable = hasStockField ? Math.max(1, stockCount - inCartQty) : 99;

  const comparePrice = priceable.compare_at_price ?? priceable.compareAtPrice ?? null;
  const hasComparePrice =
    comparePrice != null && Number(comparePrice) > Number(priceable.price || 0);
  const discountPercent = hasComparePrice
    ? Math.round(((Number(comparePrice) - Number(priceable.price || 0)) / Number(comparePrice)) * 100)
    : 0;

  const ratingValue = product.rating ?? product.rate ?? product.average_rating ?? null;
  const galleryImages = resolveProductGallery(product, variant);

  const isNew = Boolean(
    product.is_new ||
      product.isNew ||
      (Array.isArray(product.tags) && product.tags.includes('new')),
  );
  const isSale = Boolean(product.is_sale || product.isSale || hasComparePrice);

  const badges = [];
  if (outOfStock) {
    badges.push({ text: 'ناموجود', variant: 'muted' });
  } else {
    if (isNew) badges.push({ text: 'جدید', variant: 'espresso' });
    if (isSale) {
      badges.push({
        text: discountPercent > 0 ? `٪${formatNumber(discountPercent)} تخفیف` : 'تخفیف',
        variant: 'copper',
      });
    }
  }

  const categoryName = categoryData?.name || product?.categoryName || product?.category?.title || null;

  // Merge backend attributeList + backend metadata + enriched specs without duplicates
  const allSpecs = useMemo(() => {
    const rows = [];
    const seenLabels = new Set();
    const pushSpec = (label, value) => {
      if (value == null || value === '' || seenLabels.has(label)) return;
      seenLabels.add(label);
      rows.push({ label, value: Array.isArray(value) ? value.join('، ') : String(value) });
    };

    const attrs = product.attributes && typeof product.attributes === 'object' ? product.attributes : {};
    const backendAttrs =
      Array.isArray(product.attributeList) && product.attributeList.length > 0
        ? product.attributeList
        : Object.entries(attrs).map(([key, value]) => ({ label: key, value }));

    for (const item of backendAttrs) {
      pushSpec(item.label, item.value);
    }
    if (categoryName) pushSpec('دسته‌بندی', categoryName);
    if (product.sku) pushSpec('کد محصول (SKU)', product.sku);
    if (Number(product.weight) > 0) pushSpec('وزن ثبت‌شده', `${formatNumber(product.weight)} گرم`);

    for (const s of details.specs) {
      pushSpec(s.label, s.value);
    }

    if (hasStockField) {
      pushSpec(
        'وضعیت موجودی',
        outOfStock ? 'ناموجود' : `موجود در انبار (${formatNumber(stockCount)} عدد)`
      );
    }

    return rows;
  }, [product, categoryName, details.specs, hasStockField, outOfStock, stockCount]);

  const shippingMethods = Array.isArray(storefront?.shippingMethods)
    ? storefront.shippingMethods
    : [];
  const pickupLocations = Array.isArray(storefront?.pickupLocations)
    ? storefront.pickupLocations.filter((loc) => loc.active !== false)
    : [];
  const storeSettings = storefront?.settings || null;

  async function handleAdd() {
    if (adding || outOfStock) return;
    setAdding(true);
    try {
      await add(productId, qty, cartVariantId);
      setAdded(true);
      openDrawer();
      setTimeout(() => setAdded(false), 1800);
    } catch (err) {
      console.error('[ruma] add to cart failed:', err?.message || err);
    } finally {
      setAdding(false);
    }
  }

  const relatedProducts = useMemo(() => {
    const items = relatedData?.items ?? [];
    return items.filter((p) => (p._id || p.id) !== productId).slice(0, 4);
  }, [relatedData, productId]);

  return (
    <div>
      {/* Editorial Breadcrumbs */}
      <nav aria-label="مسیر صفحه" className="mb-6 md:mb-8 text-xs text-muted">
        <ol className="flex items-center flex-wrap gap-2">
          <li>
            <Link to={ROUTES.home} className="transition-colors duration-200 hover:text-brand-600">
              خانه
            </Link>
          </li>
          <li aria-hidden className="text-saffron">
            <ChevronLeft size={13} />
          </li>
          <li>
            <Link to={ROUTES.shop} className="transition-colors duration-200 hover:text-brand-600">
              فروشگاه
            </Link>
          </li>
          {categoryName && (
            <>
              <li aria-hidden className="text-saffron">
                <ChevronLeft size={13} />
              </li>
              <li>
                <Link
                  to={`${ROUTES.shop}?category=${product.categoryId}`}
                  className="transition-colors duration-200 hover:text-brand-600 font-medium"
                >
                  {categoryName}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden className="text-saffron">
            <ChevronLeft size={13} />
          </li>
          <li className="truncate font-semibold text-ink max-w-xs sm:max-w-md">
            {product.title}
          </li>
        </ol>
      </nav>

      {/* Main product showcase: 2 columns in desktop */}
      <div className="grid gap-10 lg:grid-cols-12 items-start">
        {/* Column 1: Gallery */}
        <div
          ref={galleryContainerRef}
          className="lg:col-span-6"
        >
          <Gallery
            images={galleryImages}
            title={product.title}
            badges={badges}
            containerRef={galleryContainerRef}
          />
        </div>

        {/* Column 2: Rich Buy Box & Key Info */}
        <motion.div
          ref={detailsColRef}
          variants={staggerParent}
          initial="hidden"
          animate="show"
          className="lg:col-span-6 flex flex-col justify-between space-y-6"
        >
          <div>
            {/* Category + SKU row */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="eyebrow" dir="ltr">
                  RUMA ATELIER
                </span>
                {categoryName && (
                  <>
                    <span className="text-line">•</span>
                    <Link
                      to={`${ROUTES.shop}?category=${product.categoryId}`}
                      className="text-xs font-medium text-brand-600 hover:underline"
                    >
                      {categoryName}
                    </Link>
                  </>
                )}
              </div>
              {product.sku && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 border border-line/60 px-2.5 py-0.5 text-[11px] text-muted" dir="ltr">
                  <Tag size={11} className="text-brand-600" />
                  {product.sku}
                </span>
              )}
            </motion.div>

            {/* Title + Subtitle */}
            <motion.h1
              variants={fadeUp}
              className="mt-2.5 font-heading text-2xl font-bold leading-snug text-ink sm:text-3xl lg:text-4xl text-wrap-balance"
            >
              {product.title}
            </motion.h1>

            {details.subtitle && (
              <motion.p variants={fadeUp} className="mt-1.5 text-sm text-muted">
                {details.subtitle}
              </motion.p>
            )}

            {/* Rating (when provided by server) + Stock Status */}
            <motion.div variants={fadeUp} className="mt-3.5 flex flex-wrap items-center gap-2.5 text-xs">
              {ratingValue != null && (
                <div className="flex items-center gap-1.5 text-muted">
                  <div className="flex items-center gap-1 bg-saffron-mist text-ink border border-saffron/30 rounded-full px-2.5 py-0.5">
                    <Star size={13} className="fill-saffron text-saffron" />
                    <span className="font-heading font-bold tabular-nums">
                      {Number(ratingValue).toLocaleString('fa-IR', {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}
                    </span>
                  </div>
                  {product.reviews_count != null && (
                    <span>({formatNumber(product.reviews_count)} نظر خریداران)</span>
                  )}
                </div>
              )}

              {hasStockField && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
                    outOfStock
                      ? 'bg-espresso/10 text-espresso border-espresso/20'
                      : lowStock
                        ? 'bg-clay/10 text-clay border-clay/25'
                        : 'bg-moss-900/10 text-moss-900 border-moss-900/20'
                  }`}
                >
                  {outOfStock ? (
                    <>
                      <AlertCircle size={13} />
                      ناموجود
                    </>
                  ) : lowStock ? (
                    <>
                      <AlertCircle size={13} />
                      تنها {formatNumber(stockCount)} عدد در انبار باقی مانده
                    </>
                  ) : (
                    <>
                      <PackageCheck size={13} />
                      موجود در انبار ({formatNumber(stockCount)} عدد)
                    </>
                  )}
                </span>
              )}
            </motion.div>

            {/* Price block */}
            <motion.div variants={fadeUp} className="mt-5 rounded-2xl border border-line/70 bg-card p-4 sm:p-5 shadow-2xs">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <span className="block text-[11px] text-muted mb-1">قیمت مصرف‌کننده</span>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={String(priceable.price ?? priceable.amount ?? '')}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: EASE }}
                        className="font-heading text-2xl sm:text-3xl font-black text-ink inline-block tabular-nums"
                      >
                        {formatPrice({ ...priceable, currency: activeCurrency })}
                      </motion.span>
                    </AnimatePresence>
                    {hasComparePrice && (
                      <span className="text-sm sm:text-base text-muted line-through font-display">
                        {formatMoney(comparePrice, activeCurrency)}
                      </span>
                    )}
                  </div>
                </div>

                {hasComparePrice && discountPercent > 0 && (
                  <span className="bg-clay text-white rounded-full px-3 py-1 text-xs font-bold shadow-xs">
                    ٪{formatNumber(discountPercent)} تخفیف ویژه
                  </span>
                )}
              </div>

              {storeSettings?.taxRate > 0 && (
                <p className="mt-2 text-[11px] text-muted">
                  {storeSettings.taxIncluded
                    ? 'قیمت نهایی با احتساب مالیات بر ارزش افزوده است.'
                    : `مالیات (${formatNumber(storeSettings.taxRate)}٪) در مرحله تسویه محاسبه می‌شود.`}
                </p>
              )}
            </motion.div>

            {/* Product short description */}
            {product.description && (
              <motion.p
                variants={fadeUp}
                className="mt-5 text-sm sm:text-base leading-8 text-muted whitespace-pre-line"
              >
                {product.description}
              </motion.p>
            )}

            {/* Variants selector */}
            {variants.length > 0 && (
              <motion.div variants={fadeUp} className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-heading text-sm font-semibold text-espresso">
                    انتخاب گزینه و تنوع
                  </h2>
                  {variant?.sku && (
                    <span className="text-[11px] font-mono text-muted" dir="ltr">
                      {variant.sku}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {variants.map((vr, i) => {
                    const isSelected = variant === vr;
                    const vrOut = vr.stock != null && Number(vr.stock) <= 0;
                    const colorVal = vr.attributes?.['رنگ'] || vr.attributes?.color;
                    const swatchClass = colorVal ? VARIANT_COLOR_MAP[colorVal] : null;
                    const label =
                      Object.values(vr.attributes || {}).join(' / ') ||
                      vr.sku ||
                      `گزینه ${formatNumber(i + 1)}`;
                    return (
                      <button
                        key={vr.sku || i}
                        type="button"
                        disabled={vrOut}
                        onClick={() => {
                          setVariant(vr);
                          setQty(1);
                        }}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed ${
                          isSelected
                            ? 'bg-espresso text-on-espresso'
                            : 'border border-line bg-card text-on-card hover:border-espresso'
                        }`}
                      >
                        {swatchClass && (
                          <span
                            className={`size-3.5 rounded-full ring-1 ring-black/15 shrink-0 ${swatchClass}`}
                          />
                        )}
                        <span>{label}</span>
                        {vrOut ? (
                          <span className="text-[11px] opacity-75">(ناموجود)</span>
                        ) : vr.price != null ? (
                          <span className="ms-1 font-heading text-xs opacity-75">
                            {formatMoney(vr.price, activeCurrency)}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Digikala-style Key Highlights Box */}
            {details.highlights.length > 0 && (
              <motion.div
                variants={fadeUp}
                className="mt-6 rounded-2xl border border-line/60 bg-sand/40 p-4 sm:p-5"
              >
                <h2 className="mb-3 flex items-center gap-2 font-heading text-xs font-bold text-ink">
                  <Sparkles size={14} className="text-brand-600" />
                  ویژگی‌های برجسته محصول
                </h2>
                <ul className="space-y-2">
                  {details.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 leading-6">
                      <CheckCircle2 size={15} className="mt-1 shrink-0 text-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          <div>
            {/* Already in cart notice */}
            {inCartQty > 0 && (
              <motion.div
                variants={fadeUp}
                className="mb-3 flex items-center justify-between rounded-2xl border border-brand-400/40 bg-brand-600/5 px-4 py-2.5 text-xs text-ink"
              >
                <span>
                  هم‌اکنون <strong>{formatNumber(inCartQty)} عدد</strong> از این کالا در سبد خرید شماست.
                </span>
                <Link to={ROUTES.cart} className="font-bold text-brand-600 hover:underline">
                  مشاهده سبد خرید
                </Link>
              </motion.div>
            )}

            {/* Quantity Stepper + Add to Cart CTA */}
            <motion.div variants={fadeUp} className="mt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-line bg-card p-1">
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.min(maxAddable, n + 1))}
                  aria-label="افزایش تعداد"
                  disabled={outOfStock || qty >= maxAddable}
                  className="size-9 rounded-full flex items-center justify-center text-espresso transition-colors duration-150 hover:bg-sand active:scale-95 disabled:opacity-40"
                >
                  <Plus size={15} />
                </button>
                <span className="min-w-10 text-center font-heading font-semibold text-sm tabular-nums text-espresso overflow-hidden inline-flex justify-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={qty}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.14, ease: EASE }}
                      className="inline-block"
                    >
                      {formatNumber(qty)}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  aria-label="کاهش تعداد"
                  disabled={outOfStock || qty <= 1}
                  className="size-9 rounded-full flex items-center justify-center text-espresso transition-colors duration-150 hover:bg-sand active:scale-95 disabled:opacity-40"
                >
                  <Minus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={adding || outOfStock}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-full bg-espresso text-on-espresso px-7 py-3.5 text-sm font-semibold transition-colors duration-150 hover:bg-copper active:scale-[0.98] disabled:opacity-45"
              >
                {outOfStock ? (
                  'ناموجود'
                ) : adding ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    در حال افزودن به سبد…
                  </>
                ) : added ? (
                  <>
                    <Check size={18} />
                    به سبد اضافه شد ✓
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} strokeWidth={1.8} />
                    افزودن به سبد خرید
                  </>
                )}
              </button>
            </motion.div>

            {/* Live Shipping & Pickup Options from Storefront API */}
            {shippingMethods.length > 0 && (
              <motion.div
                variants={fadeUp}
                className="mt-6 rounded-2xl border border-line/70 bg-card p-4 space-y-3 shadow-2xs"
              >
                <h3 className="flex items-center gap-2 font-heading text-xs font-bold text-ink">
                  <Truck size={15} className="text-brand-600" />
                  روش‌های ارسال و تحویل فعال
                </h3>
                <div className="space-y-2">
                  {shippingMethods.map((method) => {
                    const info = formatShippingMethod(method, activeCurrency);
                    return (
                      <div
                        key={method._id || method.name}
                        className="flex items-center justify-between gap-3 rounded-xl bg-sand/35 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          {method.kind === 'pickup' ? (
                            <MapPin size={14} className="shrink-0 text-brand-600" />
                          ) : (
                            <Truck size={14} className="shrink-0 text-brand-600" />
                          )}
                          <div>
                            <span className="font-semibold text-ink block">{info.name}</span>
                            <span className="text-[11px] text-muted">{info.etaText}</span>
                          </div>
                        </div>
                        <span className="font-heading font-bold text-ink shrink-0">
                          {info.costText}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Assurances strip */}
            <motion.div variants={fadeUp} className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {ASSURANCES.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-card p-3.5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sand text-copper">
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-heading text-xs font-semibold text-espresso">{title}</h3>
                    <p className="text-[11px] text-muted line-clamp-1">{text}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Full-width Tabbed Product Information Section */}
      <section aria-label="اطلاعات تکمیلی محصول" className="mt-14 md:mt-18">
        <div className="rounded-3xl border border-line/70 bg-card shadow-xs overflow-hidden">
          {/* Tab Navigation Bar */}
          <div
            role="tablist"
            aria-label="بخش‌های اطلاعات محصول"
            className="flex items-center gap-1 overflow-x-auto border-b border-line/70 bg-sand/35 px-4 sm:px-6 pt-3"
          >
            {DETAIL_TABS.map(({ id, label, icon: Icon }) => {
              const isSelected = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(id)}
                  className={`relative flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs sm:text-sm font-heading font-semibold transition-colors ${
                    isSelected
                      ? 'text-brand-600'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon size={15} />
                  <span>{label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="product-detail-tab-indicator"
                      className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-600"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="p-6 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                {activeTab === 'intro' && (
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-5">
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-ink">
                    بررسی و معرفی {product.title}
                  </h2>
                  {product.description && (
                    <p className="text-sm sm:text-base leading-8 text-ink/90 whitespace-pre-line">
                      {product.description}
                    </p>
                  )}
                  {details.extendedDescription && (
                    <p className="text-sm sm:text-base leading-8 text-muted whitespace-pre-line">
                      {details.extendedDescription}
                    </p>
                  )}

                  {details.care.length > 0 && (
                    <div className="mt-6 rounded-2xl border border-line/60 bg-sand/30 p-5">
                      <h3 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold text-ink">
                        <HeartHandshake size={16} className="text-brand-600" />
                        راهنمای نگهداری و مراقبت
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm leading-7 text-muted list-disc list-inside">
                        {details.care.map((tip) => (
                          <li key={tip}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Side summary card inside Intro tab */}
                <div className="rounded-2xl border border-line/60 bg-sand/35 p-5 h-fit space-y-4">
                  <h3 className="font-heading text-sm font-bold text-ink">خلاصه مشخصات</h3>
                  <dl className="space-y-2.5 text-xs sm:text-sm">
                    {allSpecs.slice(0, 5).map(({ label, value }) => (
                      <div key={label} className="flex items-center justify-between gap-3 border-b border-line/40 pb-2 last:border-b-0 last:pb-0">
                        <dt className="text-muted">{label}</dt>
                        <dd className="font-semibold text-ink text-end">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  {allSpecs.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('specs')}
                      className="text-xs font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
                    >
                      مشاهده تمام مشخصات فنی
                      <ChevronLeft size={14} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                <h2 className="mb-6 font-heading text-lg sm:text-xl font-bold text-ink">
                  مشخصات فنی و شناسنامه کالا
                </h2>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {allSpecs.map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 rounded-xl bg-sand/30 border border-line/50 px-4 py-3 text-xs sm:text-sm"
                    >
                      <dt className="text-muted font-medium">{label}</dt>
                      <dd className="font-semibold text-ink text-end">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-4">
                  <h2 className="font-heading text-lg font-bold text-ink">
                    روش‌های ارسال و تحویل سفارش
                  </h2>
                  {shippingMethods.length > 0 ? (
                    <div className="space-y-3">
                      {shippingMethods.map((method) => {
                        const info = formatShippingMethod(method, activeCurrency);
                        return (
                          <div
                            key={method._id || method.name}
                            className="rounded-2xl border border-line/60 bg-sand/30 p-4 space-y-1.5"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-heading text-sm font-bold text-ink">{info.name}</span>
                              <span className="rounded-full bg-card border border-line/70 px-3 py-0.5 text-xs font-bold text-brand-600">
                                {info.costText}
                              </span>
                            </div>
                            <p className="text-xs text-muted">{info.etaText}</p>
                            {info.thresholdText && (
                              <p className="text-xs text-moss-900 font-medium">{info.thresholdText}</p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm leading-7 text-muted">
                      سفارش‌های ثبت‌شده حداکثر ظرف ۲۴ الی ۴۸ ساعت کاری در بسته‌بندی ایمن و اختصاصی روما آماده‌سازی و ارسال می‌شوند.
                    </p>
                  )}

                  {pickupLocations.length > 0 && (
                    <div className="rounded-2xl border border-line/60 bg-sand/30 p-4">
                      <h3 className="font-heading text-xs font-bold text-ink mb-2 flex items-center gap-1.5">
                        <MapPin size={14} className="text-brand-600" />
                        شعبه تحویل حضوری
                      </h3>
                      {pickupLocations.map((loc) => (
                        <p key={loc._id || loc.name} className="text-xs text-muted">
                          {loc.name === 'Main Store' ? 'فروشگاه مرکزی روما' : loc.name}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h2 className="font-heading text-lg font-bold text-ink">
                    ضمانت اصالت و بازگشت ۷ روزه
                  </h2>
                  <div className="rounded-2xl border border-line/60 bg-sand/30 p-5 space-y-3 text-sm leading-8 text-muted">
                    <p>
                      تمام کالاهای ارائه‌شده در روما دارای ضمانت اصالت فیزیکی و کنترل کیفیت پیش از ارسال هستند.
                    </p>
                    <p>
                      در صورت مغایرت یا وجود هرگونه ایراد هنگام تحویل، تا ۷ روز پس از دریافت سفارش امکان بازگشت کامل وجه یا تعویض کالا برای خریدار محترم فراهم است.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-3 max-w-3xl">
                <h2 className="mb-4 font-heading text-lg font-bold text-ink">
                  پرسش‌های متداول خریداران
                </h2>
                {details.faqs.map((faq) => (
                  <Accordion key={faq.q} title={faq.q} icon={HelpCircle}>
                    <p>{faq.a}</p>
                  </Accordion>
                ))}
              </div>
            )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Editorial consultation card */}
      <Reveal className="mx-auto mt-14 rounded-3xl bg-copper p-7 lg:p-8 text-on-copper flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-start">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-on-copper/15 text-on-copper">
            <MessageCircleQuestion size={24} />
          </span>
          <div>
            <h4 className="font-heading font-bold text-lg text-on-copper">نیاز به مشاوره در خرید یا ست کردن با فضای منزل دارید؟</h4>
            <p className="text-sm text-on-copper/90 mt-1">
              کارشناسان روما آماده راهنمایی شما در انتخاب بهترین ترکیب و ابعاد هستند.
            </p>
            {(storeSettings?.contactPhone || storeSettings?.contactEmail) && (
              <p className="mt-1 text-xs text-on-copper/90" dir="ltr">
                {[storeSettings.contactPhone, storeSettings.contactEmail].filter(Boolean).join(' • ')}
              </p>
            )}
          </div>
        </div>
        <Link
          to={ROUTES.shop}
          className="shrink-0 rounded-full bg-card text-espresso px-6 py-3 text-sm font-semibold hover:bg-saffron active:scale-95 transition-[background-color,transform] duration-150 ease-out"
        >
          مشاهده سایر محصولات
        </Link>
      </Reveal>

      {/* Related products showcase */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 md:mt-20">
          <Reveal className="mb-6 flex items-end justify-between gap-4 text-start">
            <div>
              <p className="eyebrow" dir="ltr">
                CURATED PAIRINGS
              </p>
              <h2 className="mt-1.5 font-heading text-[26px] lg:text-[34px] font-bold leading-[34px] lg:leading-[44px] text-espresso">
                ست‌های پیشنهادی و محصولات مشابه
              </h2>
            </div>
            <Link
              to={ROUTES.shop}
              className="link-underline text-sm font-semibold text-copper hover:text-espresso transition-colors duration-150"
            >
              مشاهده همه
            </Link>
          </Reveal>
          <div className="rounded-3xl bg-sand p-4 sm:p-6 border border-line">
            <ProductGrid
              products={relatedProducts}
              columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/** Fetches related products once the main product is known; falls back to general catalog if category has too few items. */
function useRelated(product) {
  const categoryId = product?.categoryId;
  const productId = product?._id || product?.id;
  const enabled = Boolean(product);
  return useQuery({
    queryKey: ['ruma', 'related', categoryId ?? productId].filter(Boolean),
    queryFn: async () => {
      const sameCat = await searchProducts({
        categoryId: categoryId || undefined,
        limit: 8,
      }).catch(() => []);
      const filtered = (Array.isArray(sameCat) ? sameCat : sameCat?.items || []).filter(
        (p) => (p._id || p.id) !== productId
      );
      if (filtered.length >= 2) {
        return { items: filtered };
      }
      const general = await searchProducts({ limit: 8 }).catch(() => []);
      const generalList = (Array.isArray(general) ? general : general?.items || []).filter(
        (p) => (p._id || p.id) !== productId
      );
      return { items: [...filtered, ...generalList.filter((g) => !filtered.some((f) => (f._id || f.id) === (g._id || g.id)))] };
    },
    enabled,
    staleTime: 120000,
  });
}
