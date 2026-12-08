import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, Menu, X, Check, User, LogOut } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { signOut, useAtelierStore } from '@/lib/atelier-store';
import { ROUTES } from '@/lib/routes';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import CartDrawer from '@/components/CartDrawer';
import { CartDrawerContext } from '@/components/cart-drawer-context';
import { homeContent } from '@/pages/home.content';
import { siteConfig } from '@/config/site';
import EnamadSeal from '@/seo/EnamadSeal';

const NAV_LINKS = [
  { to: ROUTES.home, label: 'صفحه اصلی' },
  { to: ROUTES.shopIndex, label: 'فروشگاه' },
  { to: ROUTES.productList, label: 'محصولات' },
  { to: ROUTES.story, label: 'داستان روما' },
];

function Wordmark({ tone = 'dark' }) {
  return (
    <Link
      to={ROUTES.home}
      className="group flex items-center gap-2.5 leading-none"
      aria-label="روما — صفحه اصلی"
    >
      {siteConfig.logoUrl && (
        <img
          src={siteConfig.logoUrl}
          alt="لوگوی روما"
          width={44}
          height={44}
          className="size-10 sm:size-11 object-contain shrink-0 transition-transform duration-150 ease-out group-hover:scale-105"
        />
      )}
      <div className="flex flex-col items-start">
        <span
          className={`font-heading text-xl sm:text-2xl font-bold transition-colors duration-150 ${
            tone === 'light' ? 'text-on-espresso' : 'text-espresso'
          } group-hover:text-copper`}
        >
          روما
        </span>
        <span
          dir="ltr"
          className={`mt-0.5 font-display text-[10px] tracking-[0.25em] transition-colors duration-150 ${
            tone === 'light' ? 'text-on-espresso/60' : 'text-muted'
          } group-hover:text-copper`}
        >
          RUMA
        </span>
      </div>
    </Link>
  );
}

function Header({ drawer }) {
  const { count } = useCart();
  const { currentUser, isAuthenticated, storeSettings } = useAtelierStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/' || location.pathname === ROUTES.home;
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 20);

  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const announcementText =
    storeSettings?.announcementText || homeContent.announcement.text;

  return (
    <>
      {/* Announcement band — hidden on home page so navbar sits directly on hero image */}
      {!isHome && (
        <div className="bg-espresso py-2.5 text-center text-on-espresso">
          <p className="container-max text-xs text-on-espresso/90 md:text-[13px]">
            {announcementText}
          </p>
        </div>
      )}

      <header
        className={
          isHome
            ? scrolled
              ? 'fixed top-0 inset-x-0 z-30 border-b border-line bg-paper/95 backdrop-blur-md shadow-xs transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
              : 'absolute top-0 inset-x-0 z-30 border-b border-transparent bg-transparent transition-[background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
            : 'sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md'
        }
      >
        <div className="container-max flex h-[72px] items-center justify-between gap-4">
          {/* Center: Dual-script Wordmark */}
          <div className="flex shrink-0 lg:flex-initial justify-center">
            <Wordmark />
          </div>
          {/* Inline-start: Desktop Navigation */}
          <nav aria-label="ناوبری اصلی" className="hidden lg:flex flex-1 justify-center items-center">
            <ul className="flex items-center gap-8">
              {NAV_LINKS.map((link) =>
                link.hash ? (
                  <li key={link.label}>
                    <a
                      href={link.to}
                      onClick={(e) => {
                        const targetId = link.to.replace('/#', '');
                        const el = document.getElementById(targetId);
                        if (el) {
                          e.preventDefault();
                          el.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="link-underline text-sm font-semibold text-muted transition-colors duration-150 hover:text-espresso"
                    >
                      {link.label}
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `link-underline text-sm font-semibold transition-colors duration-150 ${
                          isActive ? 'text-espresso border-b-2 border-copper pb-1' : 'text-muted hover:text-espresso'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          {/* Inline-end: Account + Cart cluster */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2.5">
            {isAuthenticated && currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label={`حساب کاربری ${currentUser.name}`}
                  title={currentUser.name}
                  className="grid size-10 place-items-center rounded-full border border-line bg-sand text-espresso transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-copper hover:text-copper active:scale-95 cursor-pointer"
                >
                  <User size={18} strokeWidth={1.9} />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="min-w-56 rounded-2xl border-line bg-card p-1.5 text-ink shadow-lg"
                >
                  <DropdownMenuLabel className="px-3 py-2">
                    <p className="font-heading text-sm font-bold text-espresso truncate">
                      {currentUser.name}
                    </p>
                    {currentUser.phone && (
                      <p dir="ltr" className="mt-0.5 text-right text-xs font-normal text-muted">
                        {currentUser.phone}
                      </p>
                    )}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-1 bg-line/70" />
                  <DropdownMenuItem
                    onSelect={() => navigate(ROUTES.profile)}
                    className="gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-ink hover:bg-sand/80 focus:bg-sand/80 focus:text-espresso"
                  >
                    <User size={15} className="text-copper" />
                    <span>پروفایل کاربری</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="my-1 bg-line/70" />
                  <DropdownMenuItem
                    onSelect={() => {
                      signOut();
                      if (location.pathname === ROUTES.profile || location.pathname === ROUTES.admin) {
                        navigate(ROUTES.login);
                      }
                    }}
                    className="gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-state-error-ink hover:bg-clay-mist focus:bg-clay-mist focus:text-state-error-ink"
                  >
                    <LogOut size={15} />
                    <span>خروج از حساب کاربری</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to={
                  location.pathname === ROUTES.login || location.pathname === ROUTES.adminLogin
                    ? ROUTES.login
                    : `${ROUTES.login}?redirect=${encodeURIComponent(`${location.pathname}${location.search || ''}`)}`
                }
                aria-label="ورود یا ثبت‌نام در روما"
                title="ورود / ثبت‌نام"
                className="grid size-10 place-items-center rounded-full border border-line bg-card/90 text-espresso backdrop-blur-xs transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-copper hover:text-copper active:scale-95"
              >
                <User size={18} strokeWidth={1.9} className="text-copper" />
              </Link>
            )}

            <button
              type="button"
              onClick={drawer.openDrawer}
              aria-label={`سبد خرید، ${count} کالا`}
              className="relative flex items-center gap-2 rounded-full bg-espresso py-2 px-4 text-xs sm:text-sm font-semibold text-on-espresso transition-[background-color,transform] duration-150 ease-out hover:bg-copper active:scale-95 cursor-pointer"
            >
              <ShoppingBag size={16} strokeWidth={1.9} className="text-on-espresso" />
              <span className="font-heading font-semibold leading-none">سبد خرید</span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="grid size-5 place-items-center rounded-full bg-saffron text-on-saffron font-heading text-[11px] font-semibold leading-none tabular-nums"
                  >
                    {count.toLocaleString('fa-IR')}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="منوی موبایل"
              className="p-2 text-neutral-800 transition-[color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-brand-700 active:scale-[0.98] lg:hidden"
            >
              {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-paper shadow-md lg:hidden"
              aria-label="ناوبری موبایل"
            >
              <ul className="container-max divide-y divide-line py-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.hash ? link.to : link.to}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 text-sm font-medium text-neutral-800"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to={
                      location.pathname === ROUTES.login || location.pathname === ROUTES.adminLogin
                        ? ROUTES.login
                        : `${ROUTES.login}?redirect=${encodeURIComponent(`${location.pathname}${location.search || ''}`)}`
                    }
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-bold text-brand-700"
                  >
                    {isAuthenticated ? 'مدیریت نشست / تغییر حساب' : 'ورود و ثبت‌نام در روما'}
                  </Link>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 4000);
  }

  const columns = [
    {
      title: 'فروشگاه',
      links: [
        { label: 'نشیمن', to: `${ROUTES.shop}?category=living` },
        { label: 'نورپردازی', to: `${ROUTES.shop}?category=lighting` },
        { label: 'منسوجات', to: `${ROUTES.shop}?category=textiles` },
        { label: 'دکور', to: `${ROUTES.shop}?category=decor` },
      ],
    },
    {
      title: 'روما',
      links: [
        { label: 'داستان ما', to: ROUTES.story },
        { label: 'هنرمندان', to: `${ROUTES.story}#pillars` },
        { label: 'کارگاه‌ها', to: `${ROUTES.story}#atelier` },
        { label: 'تماس', to: `${ROUTES.story}#atelier` },
      ],
    },
    {
      title: 'حساب کاربری',
      links: [
        { label: 'ورود و عضویت', to: ROUTES.login },
        { label: 'پروفایل من', to: ROUTES.profile },
        { label: 'سفارش‌ها و رهگیری', to: `${ROUTES.profile}?tab=orders` },
        { label: 'پنل مدیریت', to: ROUTES.admin },
      ],
    },
  ];

  return (
    <footer className="relative bg-espresso text-on-espresso overflow-hidden pt-14 sm:pt-20">
      <div className="container-max">
        {/* Top: Newsletter Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          {/* Right (start): Eyebrow + Heading */}
          <div className="text-start">
            <span className="text-saffron text-xs font-semibold">
              خبرنامه‌ی روما
            </span>
            <h2 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-on-espresso leading-snug">
              اولین نفری باشید که مجموعه‌ی تازه را می‌بیند.
            </h2>
          </div>

          {/* Left (end): Pill Newsletter Form */}
          <div className="w-full sm:w-auto">
            {submitted ? (
              <div className="flex items-center gap-2.5 rounded-full border border-success/40 bg-success/20 px-6 py-3 text-sm text-on-espresso">
                <Check size={16} className="text-saffron" />
                <span>عضویت شما با موفقیت ثبت شد.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative flex items-center w-full sm:w-[380px] md:w-[420px] rounded-full bg-on-espresso/10 border border-on-espresso/20 p-1.5 backdrop-blur-xs transition-[border-color,box-shadow] focus-within:border-saffron focus-within:ring-2 focus-within:ring-saffron/25 overflow-hidden"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل شما"
                  aria-label="نشانی ایمیل شما"
                  className="min-w-0 flex-1 bg-transparent px-4 sm:px-5 py-2 text-sm text-on-espresso placeholder:text-on-espresso/50 outline-none border-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0 shadow-none text-start [&:-webkit-autofill]:[transition:background-color_5000s_ease-in-out_0s] [&:-webkit-autofill]:[-webkit-text-fill-color:#F7F3EB]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-copper hover:bg-saffron hover:text-on-saffron active:scale-[0.97] px-6 py-2.5 text-xs sm:text-sm font-semibold text-on-copper transition-[background-color,color,transform] duration-150 ease-out cursor-pointer"
                >
                  عضویت
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Subtle Horizontal Divider */}
        <div className="w-full border-t border-on-espresso/15 my-12 sm:my-14" />

        {/* Middle: 3 Columns center aligned */}
        <div className="flex flex-wrap items-start justify-center gap-16 sm:gap-24 md:gap-32 lg:gap-36">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col items-center text-center min-w-[120px]">
              <h4 className="font-heading text-sm font-semibold text-saffron text-center">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3 text-center">
                {col.links.map((link) => (
                  <li key={link.label} className="text-center">
                    {link.hash ? (
                      <a
                        href={link.to}
                        onClick={(e) => {
                          const targetId = link.to.replace('/#', '');
                          const el = document.getElementById(targetId);
                          if (el) {
                            e.preventDefault();
                            el.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="text-sm text-on-espresso/80 transition-colors duration-150 hover:text-on-espresso"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-sm text-on-espresso/80 transition-colors duration-150 hover:text-on-espresso"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom Giant Watermark "RUMA" */}
        <div className="relative mt-8 sm:mt-12 -mb-4 sm:-mb-8 md:-mb-12 lg:-mb-14 select-none pointer-events-none overflow-hidden text-center">
          <span className="block font-display text-[5.5rem] sm:text-[9.5rem] md:text-[13.5rem] lg:text-[17rem] xl:text-[20rem] font-bold tracking-[0.04em] leading-none text-on-espresso/[0.04] uppercase">
            RUMA
          </span>
        </div>
      </div>

      {/* Subtle Trust & Copyright strip */}
      <div className="relative z-10 border-t border-on-espresso/15 py-5 text-xs text-on-espresso/60">
        <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <p>© {year.toLocaleString('fa-IR', { useGrouping: false })} روما — تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-6">
            <EnamadSeal />
            <span dir="ltr" className="font-display tracking-[0.25em] text-[11px] text-on-espresso/50">
              RUMA · CRAFTED WITH CARE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Site shell. Auto-wraps every route, rendering pages through <Outlet/>.
 */
export default function Layout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute =
    location.pathname === ROUTES.admin ||
    location.pathname.startsWith(`${ROUTES.admin}/`);

  // Scroll to top on route navigation; in-page (#hash) jumps keep position.
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  const drawer = useMemo(
    () => ({
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
    }),
    [],
  );

  return (
    <CartDrawerContext.Provider value={drawer}>
      {isAdminRoute ? (
        <main className="min-h-screen bg-paper text-ink">{children ?? <Outlet />}</main>
      ) : (
        <div className="flex min-h-screen flex-col bg-paper text-ink">
          <Header drawer={drawer} />
          <main className="flex-1">{children ?? <Outlet />}</main>
          <Footer />
        </div>
      )}
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </CartDrawerContext.Provider>
  );
}
