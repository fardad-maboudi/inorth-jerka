import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Phone,
  RefreshCw,
  ShieldCheck,
  Store,
} from 'lucide-react';
import {
  formatIranianMobile,
  normalizeIranianMobile,
  toLatinDigits,
} from '@/api/auth';
import {
  fetchAdminSession,
  forgotAdminPassword,
  loginAdminWithPassword,
  logoutAdmin,
  requestAdminOtp,
  resetAdminPassword,
  verifyAdminOtp,
} from '@/api/admin-auth';
import { formatNumber } from '@/lib/money';
import { EASE } from '@/lib/motion';
import { ROUTES } from '@/lib/routes';

const ADMIN_AUTH_TABS = [
  { id: 'password', label: 'ورود با رمز عبور', icon: KeyRound },
  { id: 'otp', label: 'ورود پیامکی مدیر', icon: Phone },
];

const SECURITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'احراز هویت دوگانه کارکنان و مدیران',
    text: 'دسترسی به پیشخوان مدیریت تنها برای شماره موبایل‌های دارای نقش مدیر یا عضویت فعال کارگاه صادر می‌شود.',
  },
  {
    icon: LayoutDashboard,
    title: 'مدیریت یکپارچه سفارش‌ها و موجودی',
    text: 'کنترل لحظه‌ای سفارش‌های ثبت‌شده، وضعیت آماده‌سازی، کدهای تخفیف و بخش‌های صفحه اصلی.',
  },
  {
    icon: Lock,
    title: 'نشست امن با توکن سرور',
    text: 'تمامی درخواست‌های پنل با نشست رمزنگاری‌شده و اعتبارسنجی سمت سرور انجام می‌شوند.',
  },
];

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${formatNumber(mins).padStart(2, '۰')}:${formatNumber(secs).padStart(2, '۰')}`;
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const redirectParam = searchParams.get('redirect');
  const safeRedirect =
    redirectParam && redirectParam.startsWith('/') && !redirectParam.startsWith('//')
      ? redirectParam
      : ROUTES.admin;

  const [activeTab, setActiveTab] = useState('password');
  const [checkingSession, setCheckingSession] = useState(true);
  const [activeAdmin, setActiveAdmin] = useState(null);

  // Password login state
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  // Staff OTP login state
  const [otpStep, setOtpStep] = useState('request'); // 'request' | 'verify'
  const [otpPhone, setOtpPhone] = useState('');
  const [otpMeta, setOtpMeta] = useState(null);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(0);
  const otpRefs = useRef([]);

  // Forgot / reset staff password state
  const [resetMode, setResetMode] = useState(false);
  const [resetStep, setResetStep] = useState('request'); // 'request' | 'confirm'
  const [resetPhone, setResetPhone] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [resetNewPwd, setResetNewPwd] = useState('');
  const [showResetPwd, setShowResetPwd] = useState(false);

  // Feedback state
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // Check existing backend admin session on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const session = await fetchAdminSession();
        if (!active) return;
        if (session.authenticated && session.user) {
          if (redirectParam && safeRedirect) {
            navigate(safeRedirect, { replace: true });
            return;
          }
          setActiveAdmin(session.user);
        } else if (session.forbidden) {
          setError('نشست فعلی شما دسترسی مدیریت ندارد. لطفاً با حساب مدیر وارد شوید.');
        }
      } finally {
        if (active) setCheckingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [navigate, redirectParam, safeRedirect]);

  // Countdown tick for OTP resend
  useEffect(() => {
    if (otpStep !== 'verify' || countdown <= 0) return undefined;
    const id = setInterval(() => {
      setCountdown((c) => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [otpStep, countdown]);

  const validPwdPhone = Boolean(normalizeIranianMobile(phone));
  const validOtpPhone = Boolean(normalizeIranianMobile(otpPhone));

  function switchTab(nextTab) {
    setActiveTab(nextTab);
    setResetMode(false);
    setError('');
    setNotice('');
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await loginAdminWithPassword({ phone, password });
      navigate(safeRedirect, { replace: true });
    } catch (err) {
      setError(err?.message || 'ورود به پنل مدیریت انجام نشد.');
      setBusy(false);
    }
  }

  async function handleRequestOtp(e) {
    if (e) e.preventDefault();
    if (busy) return;
    setError('');
    setNotice('');
    setBusy(true);
    try {
      const info = await requestAdminOtp(otpPhone);
      setOtpMeta(info);
      setOtpStep('verify');
      setOtpDigits(['', '', '', '', '', '']);
      setCountdown(info.expiresInSeconds || 120);
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 80);
    } catch (err) {
      setError(err?.message || 'ارسال کد تأیید انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  async function submitOtpCode(joinedCode) {
    if (busy) return;
    setError('');
    setBusy(true);
    try {
      await verifyAdminOtp({
        phone: otpMeta?.phone || otpPhone,
        otpCode: joinedCode,
      });
      navigate(safeRedirect, { replace: true });
    } catch (err) {
      setError(err?.message || 'تأیید کد انجام نشد.');
      setBusy(false);
    }
  }

  function handleOtpDigitChange(index, rawVal) {
    const clean = toLatinDigits(rawVal).replace(/\D/g, '');
    if (!clean) {
      const next = [...otpDigits];
      next[index] = '';
      setOtpDigits(next);
      return;
    }

    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split('');
      const next = ['', '', '', '', '', ''];
      chars.forEach((ch, idx) => {
        next[idx] = ch;
      });
      setOtpDigits(next);
      const focusIdx = Math.min(chars.length, 5);
      otpRefs.current[focusIdx]?.focus();
      if (chars.length === 6) {
        void submitOtpCode(chars.join(''));
      }
      return;
    }

    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
    const combined = next.join('');
    if (combined.length === 6 && !next.includes('')) {
      void submitOtpCode(combined);
    }
  }

  function handleOtpKeyDown(index, e) {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  function autofillPreviewCode() {
    if (!otpMeta?.previewCode) return;
    const chars = String(otpMeta.previewCode).slice(0, 6).split('');
    setOtpDigits(chars);
    void submitOtpCode(chars.join(''));
  }

  async function handleForgotPasswordRequest(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    setNotice('');
    setBusy(true);
    try {
      const res = await forgotAdminPassword(resetPhone);
      setResetStep('confirm');
      setNotice(res.message || 'کد بازیابی رمز عبور ارسال شد.');
    } catch (err) {
      setError(err?.message || 'ارسال کد بازیابی انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  async function handleResetPasswordSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await resetAdminPassword({
        phone: resetPhone,
        otpCode: resetOtp,
        newPassword: resetNewPwd,
      });
      setResetMode(false);
      setResetStep('request');
      setResetOtp('');
      setResetNewPwd('');
      setPhone(resetPhone);
      setPassword('');
      setNotice('رمز عبور با موفقیت تغییر یافت. اکنون با رمز جدید وارد شوید.');
    } catch (err) {
      setError(err?.message || 'بازنشانی رمز عبور انجام نشد.');
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    await logoutAdmin();
  }

  const cardMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: EASE },
      };

  return (
    <div dir="rtl" className="min-h-screen bg-paper px-4 py-8 sm:py-12 flex flex-col justify-center">
      <div className="container-max max-w-5xl">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link to={ROUTES.home} className="flex items-center gap-2.5 group">
            <span className="grid size-10 place-items-center rounded-2xl bg-espresso font-heading text-lg font-bold text-saffron shadow-sm">
              ژ
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading text-lg font-bold text-ink">روما</span>
                <span className="rounded-full bg-espresso/10 px-2.5 py-0.5 font-heading text-[10px] font-bold text-espresso">
                  پنل مدیریت
                </span>
              </div>
              <span
                dir="ltr"
                className="block font-display text-[9px] tracking-[0.32em] text-muted"
              >
                ATELIER ADMIN
              </span>
            </div>
          </Link>

          <Link
            to={ROUTES.home}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-line bg-card px-4 py-2 font-heading text-xs font-bold text-ink transition-colors hover:border-brand-600 hover:text-brand-700"
          >
            <Store size={14} />
            <span>بازگشت به ویترین سایت</span>
          </Link>
        </div>

        <div className="grid items-stretch gap-7 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Editorial Espresso Security Column */}
          <motion.section
            {...cardMotion}
            aria-label="معرفی پرتال مدیریت روما"
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-espresso p-7 sm:p-10 text-on-espresso shadow-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(218,165,32,0.14),transparent_55%)]"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-on-espresso/15 bg-on-espresso/8 px-3.5 py-1.5">
                <ShieldCheck size={14} className="text-saffron" />
                <span className="eyebrow text-saffron!" dir="ltr">
                  STAFF ACCESS PORTAL
                </span>
              </div>

              <h1 className="mt-6 font-heading text-2xl sm:text-3xl font-bold leading-[1.4] text-on-espresso text-balance">
                ورود به پیشخوان مدیریت کارگاه و فروشگاه روما
              </h1>

              <p className="mt-3 text-sm leading-7 text-on-espresso/75">
                این بخش ویژه مدیر فروشگاه و اعضای مجاز تیم روما است. برای مدیریت سفارش‌ها، محصولات و تنظیمات فروشگاه با حساب مدیریتی خود وارد شوید.
              </p>

              <div className="mt-8 space-y-3.5 border-t border-on-espresso/12 pt-7">
                {SECURITY_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-on-espresso/10 bg-on-espresso/5 p-4"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-on-espresso/10 text-saffron">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      <div>
                        <h2 className="font-heading text-xs sm:text-sm font-bold text-on-espresso">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs leading-6 text-on-espresso/65">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between border-t border-on-espresso/12 pt-5 text-xs text-on-espresso/60">
              <span>پشتیبانی فنی و امنیتی روما</span>
              <span className="font-display text-[10px] tracking-[0.3em]" dir="ltr">
                RUMA BACKOFFICE
              </span>
            </div>
          </motion.section>

          {/* Admin Auth Card */}
          <motion.section
            {...cardMotion}
            aria-label="فرم ورود مدیر"
            className="flex flex-col justify-between rounded-3xl border border-line/80 bg-card p-6 sm:p-9 shadow-sm"
          >
            <div>
              {/* Active Session Check / Banner */}
              {checkingSession ? (
                <div className="mb-6 flex items-center gap-2.5 rounded-2xl border border-line bg-sand/40 px-4 py-3 text-xs text-muted">
                  <Loader2 size={15} className="animate-spin text-brand-600" />
                  <span>در حال بررسی نشست فعال مدیریت…</span>
                </div>
              ) : (
                activeAdmin && (
                  <div className="mb-7 rounded-2xl border border-moss-600/30 bg-moss-mist p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-espresso font-heading text-sm font-bold text-saffron">
                          {(activeAdmin.name || 'م').slice(0, 1)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-moss-800">
                            نشست مدیریت فعال است
                          </p>
                          <p className="truncate font-heading text-sm sm:text-base font-bold text-ink">
                            {activeAdmin.name}
                          </p>
                          {activeAdmin.phone && (
                            <p className="text-xs text-muted" dir="ltr">
                              {formatIranianMobile(activeAdmin.phone)}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleLogout()}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-clay hover:text-clay cursor-pointer"
                      >
                        <LogOut size={13} />
                        <span>خروج</span>
                      </button>
                    </div>

                    <div className="mt-4">
                      <Link
                        to={safeRedirect}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-espresso px-4 py-2.5 font-heading text-xs font-bold text-cream transition-colors hover:bg-brand-600"
                      >
                        <LayoutDashboard size={14} />
                        <span>ورود به پنل مدیریت</span>
                      </Link>
                    </div>
                  </div>
                )
              )}

              {/* Header */}
              <div className="mb-6">
                <p className="eyebrow" dir="ltr">
                  ADMIN SIGN IN
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-ink">
                  {resetMode ? 'بازیابی رمز عبور مدیر' : 'ورود به حساب مدیریت'}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-muted">
                  {resetMode
                    ? 'شماره موبایل ثبت‌شده مدیر را وارد کنید تا کد بازیابی پیامک شود.'
                    : activeTab === 'password'
                      ? 'شماره موبایل مدیریتی و رمز عبور خود را وارد کنید.'
                      : 'شماره موبایل مدیریتی خود را وارد کنید تا کد تأیید یک‌بارمصرف ارسال شود.'}
                </p>
              </div>

              {/* Tabs (hidden during forgot-password flow) */}
              {!resetMode && (
                <div
                  role="tablist"
                  aria-label="روش ورود مدیر"
                  className="mb-6 grid grid-cols-2 gap-1 rounded-2xl border border-line/70 bg-sand/75 p-1"
                >
                  {ADMIN_AUTH_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => switchTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 font-heading text-xs sm:text-[13px] font-bold transition-[background-color,color,transform] duration-200 active:scale-[0.98] cursor-pointer ${
                          active
                            ? 'bg-espresso text-cream shadow-xs'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        <Icon size={14} strokeWidth={1.8} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Error / Notice */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    key="admin-auth-error"
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="mb-5 rounded-2xl border border-clay/40 bg-clay-mist px-4 py-3 text-xs leading-6 font-medium text-state-error-ink"
                  >
                    {error}
                  </motion.div>
                )}
                {notice && !error && (
                  <motion.div
                    key="admin-auth-notice"
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="mb-5 flex items-center gap-2 rounded-2xl border border-moss-600/30 bg-moss-mist px-4 py-3 text-xs font-medium text-moss-900"
                  >
                    <CheckCircle2 size={15} className="text-moss-800 shrink-0" />
                    <span>{notice}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* FORGOT / RESET PASSWORD FLOW */}
              {resetMode ? (
                resetStep === 'request' ? (
                  <form onSubmit={handleForgotPasswordRequest} className="space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-xs sm:text-sm font-medium text-ink">
                        شماره موبایل مدیر
                      </span>
                      <input
                        type="tel"
                        inputMode="tel"
                        dir="ltr"
                        required
                        value={resetPhone}
                        onChange={(e) => setResetPhone(e.target.value)}
                        placeholder="0912 345 6789"
                        className="w-full rounded-2xl border border-line bg-paper/60 px-4 py-3.5 text-left text-sm text-ink placeholder:text-muted/55 transition-colors focus:border-brand-600 focus:bg-card"
                      />
                    </label>

                    <div className="flex gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setResetMode(false);
                          setError('');
                        }}
                        className="rounded-2xl border border-line px-4 py-3 font-heading text-xs font-bold text-muted hover:text-ink cursor-pointer"
                      >
                        بازگشت
                      </button>
                      <button
                        type="submit"
                        disabled={busy}
                        className="btn-primary flex-1 rounded-2xl py-3.5 font-heading text-sm font-bold"
                      >
                        {busy ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>در حال ارسال…</span>
                          </>
                        ) : (
                          <span>ارسال کد بازیابی</span>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-xs font-medium text-ink">
                        کد تأیید پیامک‌شده
                      </span>
                      <input
                        type="text"
                        inputMode="numeric"
                        dir="ltr"
                        required
                        value={resetOtp}
                        onChange={(e) => setResetOtp(e.target.value)}
                        placeholder="123456"
                        className="w-full rounded-2xl border border-line bg-paper/60 px-4 py-3 text-left font-heading text-sm text-ink placeholder:text-muted/55 focus:border-brand-600 focus:bg-card"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-xs font-medium text-ink">
                        رمز عبور جدید (حداقل ۶ نویسه)
                      </span>
                      <div className="relative">
                        <input
                          type={showResetPwd ? 'text' : 'password'}
                          dir="ltr"
                          required
                          minLength={6}
                          value={resetNewPwd}
                          onChange={(e) => setResetNewPwd(e.target.value)}
                          placeholder="••••••••"
                          className="w-full rounded-2xl border border-line bg-paper/60 ps-11 pe-4 py-3 text-left text-sm text-ink placeholder:text-muted/55 focus:border-brand-600 focus:bg-card"
                        />
                        <button
                          type="button"
                          aria-label={showResetPwd ? 'پنهان کردن رمز' : 'نمایش رمز'}
                          onClick={() => setShowResetPwd((v) => !v)}
                          className="absolute inset-y-0 start-3 flex items-center text-muted hover:text-ink cursor-pointer"
                        >
                          {showResetPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                    </label>

                    <div className="flex gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setResetStep('request');
                          setError('');
                        }}
                        className="rounded-2xl border border-line px-4 py-3 font-heading text-xs font-bold text-muted hover:text-ink cursor-pointer"
                      >
                        تغییر شماره
                      </button>
                      <button
                        type="submit"
                        disabled={busy}
                        className="btn-primary flex-1 rounded-2xl py-3.5 font-heading text-sm font-bold"
                      >
                        {busy ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>در حال ثبت…</span>
                          </>
                        ) : (
                          <span>تغییر رمز عبور</span>
                        )}
                      </button>
                    </div>
                  </form>
                )
              ) : activeTab === 'password' ? (
                /* PASSWORD LOGIN FORM */
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <label className="block">
                    <span className="mb-2 flex items-center justify-between text-xs sm:text-sm font-medium text-ink">
                      <span>شماره موبایل مدیر</span>
                      {validPwdPhone && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-moss-800">
                          <Check size={12} />
                          شماره معتبر
                        </span>
                      )}
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      autoComplete="username"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912 345 6789"
                      className="w-full rounded-2xl border border-line bg-paper/60 px-4 py-3.5 text-left text-sm sm:text-base text-ink placeholder:text-muted/55 transition-colors focus:border-brand-600 focus:bg-card"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center justify-between text-xs sm:text-sm font-medium text-ink">
                      <span>رمز عبور</span>
                      <button
                        type="button"
                        onClick={() => {
                          setResetMode(true);
                          setResetStep('request');
                          setResetPhone(phone);
                          setError('');
                          setNotice('');
                        }}
                        className="text-xs font-normal text-brand-700 hover:underline cursor-pointer"
                      >
                        فراموشی رمز عبور؟
                      </button>
                    </span>
                    <div className="relative">
                      <input
                        type={showPwd ? 'text' : 'password'}
                        required
                        dir="ltr"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-2xl border border-line bg-paper/60 ps-11 pe-4 py-3.5 text-left text-sm text-ink placeholder:text-muted/55 transition-colors focus:border-brand-600 focus:bg-card"
                      />
                      <button
                        type="button"
                        aria-label={showPwd ? 'پنهان کردن رمز' : 'نمایش رمز'}
                        onClick={() => setShowPwd((v) => !v)}
                        className="absolute inset-y-0 start-3 flex items-center text-muted hover:text-ink cursor-pointer"
                      >
                        {showPwd ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </label>

                  <button
                    type="submit"
                    disabled={busy}
                    className="btn-primary mt-2 w-full rounded-2xl py-3.5 font-heading font-bold text-sm sm:text-base"
                  >
                    {busy ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        <span>در حال احراز هویت…</span>
                      </>
                    ) : (
                      <>
                        <span>ورود به پنل مدیریت</span>
                        <ArrowLeft size={16} strokeWidth={2} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* STAFF OTP LOGIN FLOW */
                <div>
                  {otpStep === 'request' ? (
                    <form onSubmit={handleRequestOtp} className="space-y-4">
                      <label className="block">
                        <span className="mb-2 flex items-center justify-between text-xs sm:text-sm font-medium text-ink">
                          <span>شماره موبایل مدیر</span>
                          {validOtpPhone && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-moss-800">
                              <Check size={12} />
                              شماره معتبر
                            </span>
                          )}
                        </span>
                        <input
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          required
                          value={otpPhone}
                          onChange={(e) => setOtpPhone(e.target.value)}
                          placeholder="0912 345 6789"
                          className="w-full rounded-2xl border border-line bg-paper/60 px-4 py-3.5 text-left text-sm sm:text-base text-ink placeholder:text-muted/55 transition-colors focus:border-brand-600 focus:bg-card"
                        />
                        <span className="mt-1.5 block text-[11px] text-muted">
                          کد تأیید تنها برای شماره‌های دارای دسترسی مدیریت ارسال می‌شود.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={busy}
                        className="btn-primary mt-2 w-full rounded-2xl py-3.5 font-heading font-bold text-sm sm:text-base"
                      >
                        {busy ? (
                          <>
                            <Loader2 size={17} className="animate-spin" />
                            <span>در حال ارسال کد تأیید…</span>
                          </>
                        ) : (
                          <>
                            <span>دریافت کد تأیید پیامکی</span>
                            <ArrowLeft size={16} strokeWidth={2} />
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        void submitOtpCode(otpDigits.join(''));
                      }}
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between rounded-2xl border border-line/80 bg-sand/45 px-4 py-3 text-xs sm:text-sm">
                        <div>
                          <span className="text-muted">کد ۶ رقمی ارسال شد به: </span>
                          <strong className="font-heading text-ink" dir="ltr">
                            {formatIranianMobile(otpMeta?.phone || otpPhone)}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setOtpStep('request');
                            setError('');
                          }}
                          className="font-heading text-xs font-bold text-brand-700 hover:text-brand-800 cursor-pointer"
                        >
                          ویرایش شماره
                        </button>
                      </div>

                      {otpMeta?.previewCode && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-saffron/40 bg-saffron-mist px-4 py-3 text-xs text-ink">
                          <div>
                            <span className="font-semibold text-brand-800">کد آزمایشی سرور: </span>
                            <strong className="mx-1 rounded-lg bg-card px-2 py-0.5 font-heading text-sm text-espresso border border-line">
                              {formatNumber(otpMeta.previewCode)}
                            </strong>
                          </div>
                          <button
                            type="button"
                            onClick={autofillPreviewCode}
                            className="rounded-xl bg-espresso px-3 py-1.5 font-heading text-[11px] font-bold text-cream transition-colors hover:bg-brand-600 cursor-pointer"
                          >
                            درج و ورود
                          </button>
                        </div>
                      )}

                      <div>
                        <span className="mb-2.5 block text-xs sm:text-sm font-medium text-ink">
                          کد تأیید ۶ رقمی
                        </span>
                        <div className="flex items-center justify-center gap-2 sm:gap-2.5" dir="ltr">
                          {otpDigits.map((digit, idx) => (
                            <input
                              key={idx}
                              ref={(el) => {
                                otpRefs.current[idx] = el;
                              }}
                              type="text"
                              inputMode="numeric"
                              maxLength={6}
                              aria-label={`رقم ${idx + 1} کد تأیید`}
                              value={digit ? formatNumber(digit) : ''}
                              onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                              onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                              className="size-11 sm:size-13 rounded-2xl border border-line bg-paper/70 text-center font-heading text-lg sm:text-xl font-bold text-ink transition-colors focus:border-brand-600 focus:bg-card"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted">
                        {countdown > 0 ? (
                          <span>مانده تا ارسال مجدد: {formatTimer(countdown)}</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleRequestOtp()}
                            className="inline-flex items-center gap-1.5 font-heading font-bold text-brand-700 hover:text-brand-800 cursor-pointer"
                          >
                            <RefreshCw size={13} />
                            <span>ارسال مجدد کد تأیید</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={busy || otpDigits.join('').length < 6}
                        className="btn-primary w-full rounded-2xl py-3.5 font-heading font-bold text-sm sm:text-base"
                      >
                        {busy ? (
                          <>
                            <Loader2 size={17} className="animate-spin" />
                            <span>در حال بررسی…</span>
                          </>
                        ) : (
                          <>
                            <span>تأیید و ورود به پنل</span>
                            <ArrowLeft size={16} strokeWidth={2} />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            <div className="mt-7 border-t border-line/70 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span>ورود مشتریان عادی از صفحه</span>
              <Link
                to={ROUTES.login}
                className="font-heading font-bold text-brand-700 hover:underline"
              >
                ورود و عضویت باشگاه مشتریان
              </Link>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
