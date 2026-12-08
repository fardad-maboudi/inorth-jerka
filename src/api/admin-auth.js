import { JoorchinError } from '@joorchin/client-sdk';
import { getAuthHeaders, normalizeIranianMobile, toLatinDigits } from '@/api/auth';
import {
  APP_ID,
  appUrl,
  createJoorchinError,
  createJoorchinNetworkError,
  joorchinClient,
} from '@/api/joorchin';
import { signOut, syncServerUser } from '@/lib/atelier-store';
import { ROUTES } from '@/lib/routes';

const STAFF_ROLES = new Set(['admin', 'owner', 'staff', 'manager', 'site_admin', 'operator']);

function unwrapSdkError(err) {
  if (err?.name === 'AbortError') return err;
  if (err instanceof JoorchinError && err.status) {
    const text =
      typeof err.data === 'string'
        ? err.data
        : err.data
          ? JSON.stringify(err.data)
          : err.message || '';
    return createJoorchinError(err.status, text);
  }
  const axiosStatus = err?.response?.status ?? err?.status;
  if (typeof axiosStatus === 'number' && axiosStatus > 0) {
    const data = err?.response?.data ?? err?.data;
    const text =
      typeof data === 'string'
        ? data
        : data
          ? JSON.stringify(data)
          : err?.message || '';
    return createJoorchinError(axiosStatus, text);
  }
  if (err instanceof Error && err.name !== 'Error') return err;
  return createJoorchinNetworkError(err);
}

function assertValidMobile(rawPhone) {
  const canonical = normalizeIranianMobile(rawPhone);
  if (!canonical) {
    throw new Error('شماره موبایل معتبر وارد کنید (نمونه: ۰۹۱۲۳۴۵۶۷۸۹).');
  }
  return canonical;
}

function assertAppConfigured() {
  if (!APP_ID) {
    throw new Error('شناسه اپلیکیشن (VITE_APP_ID) پیکربندی نشده است.');
  }
}

function decodeTokenClaims(token) {
  try {
    const part = String(token || '').split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

function hasAdminPrivilege(user, membership, claims) {
  if (claims) {
    const tokenKind = String(claims.tokenKind || '').toLowerCase();
    const claimRole = String(claims.role || '').toLowerCase();
    if (
      tokenKind === 'site_admin' ||
      claims.isSiteOwner ||
      claims.isJoorchinAdmin ||
      STAFF_ROLES.has(claimRole) ||
      (Array.isArray(claims.roleIds) && claims.roleIds.length > 0)
    ) {
      return true;
    }
  }
  if (user) {
    if (user.isSiteOwner || user.isJoorchinAdmin) return true;
    const role = String(user.role || '').toLowerCase();
    if (STAFF_ROLES.has(role)) return true;
  }
  if (membership && typeof membership === 'object') {
    if (membership.active === false || membership.status === 'inactive' || membership.status === 'revoked') {
      return false;
    }
    return true;
  }
  return false;
}

function syncSessionTokenToSdk() {
  const sessionToken = joorchinClient.auth.getSession()?.access_token;
  if (sessionToken) {
    joorchinClient.setToken(sessionToken, false);
    return sessionToken;
  }
  const header = getAuthHeaders().Authorization;
  const bearer = typeof header === 'string' && header.startsWith('Bearer ') ? header.slice(7) : '';
  if (bearer) {
    joorchinClient.setToken(bearer, false);
    return bearer;
  }
  return '';
}

/**
 * Sign in to the admin panel with staff phone number + password.
 */
export async function loginAdminWithPassword({ phone, password }) {
  assertAppConfigured();
  const canonicalPhone = assertValidMobile(phone);
  const pwd = String(password || '');
  if (!pwd) {
    throw new Error('لطفاً رمز عبور خود را وارد کنید.');
  }

  try {
    const res = await joorchinClient.auth.loginStaffWithPassword(canonicalPhone, pwd);
    let user = res?.user ?? null;
    if (!user) {
      try {
        const meRes = await joorchinClient.auth.me();
        user = meRes?.user ?? meRes ?? null;
      } catch {
        // Login succeeded; fallback to minimal user info if /me fails
      }
    }
    const syncedUser = syncServerUser(
      user || { phoneNumber: canonicalPhone, role: 'admin' },
      { isAdmin: true },
    );
    return {
      user: syncedUser,
      serverUser: user,
      accessToken: res?.access_token,
    };
  } catch (err) {
    throw unwrapSdkError(err);
  }
}

/**
 * Request a 6-digit staff OTP code for admin login.
 */
export async function requestAdminOtp(rawPhone) {
  assertAppConfigured();
  const canonicalPhone = assertValidMobile(rawPhone);

  try {
    const res = await joorchinClient.auth.requestStaffOtp(canonicalPhone);
    return {
      phone: canonicalPhone,
      expiresInSeconds: Number(res?.expiresInSeconds || res?.expiresIn || 120),
      previewCode: res?.otp || res?.code || null,
      message: res?.message || 'کد تأیید برای شماره مدیر ارسال شد.',
    };
  } catch (err) {
    throw unwrapSdkError(err);
  }
}

/**
 * Verify staff OTP code and establish an admin session.
 */
export async function verifyAdminOtp({ phone, otpCode }) {
  assertAppConfigured();
  const canonicalPhone = assertValidMobile(phone);
  const cleanCode = toLatinDigits(String(otpCode || '')).replace(/\D/g, '');
  if (cleanCode.length < 4) {
    throw new Error('لطفاً کد تأیید پیامکی را کامل وارد کنید.');
  }

  try {
    const res = await joorchinClient.auth.loginStaffViaPhoneOtp(canonicalPhone, cleanCode);
    let user = res?.user ?? null;
    if (!user) {
      try {
        const meRes = await joorchinClient.auth.me();
        user = meRes?.user ?? meRes ?? null;
      } catch {
        // Fallback if /me is unavailable
      }
    }
    const syncedUser = syncServerUser(
      user || { phoneNumber: canonicalPhone, role: 'admin' },
      { isAdmin: true },
    );
    return {
      user: syncedUser,
      serverUser: user,
      accessToken: res?.access_token,
    };
  } catch (err) {
    throw unwrapSdkError(err);
  }
}

/**
 * Initiate staff password recovery via OTP.
 */
export async function forgotAdminPassword(rawPhone) {
  assertAppConfigured();
  const canonicalPhone = assertValidMobile(rawPhone);

  try {
    const res = await joorchinClient.auth.forgotStaffPassword(canonicalPhone);
    return {
      phone: canonicalPhone,
      expiresInSeconds: Number(res?.expiresInSeconds || res?.expiresIn || 120),
      previewCode: res?.otp || res?.code || null,
      message: res?.message || 'کد بازیابی رمز عبور ارسال شد.',
    };
  } catch (err) {
    throw unwrapSdkError(err);
  }
}

/**
 * Complete staff password reset with OTP and new password.
 */
export async function resetAdminPassword({ phone, otpCode, newPassword }) {
  assertAppConfigured();
  const canonicalPhone = assertValidMobile(phone);
  const cleanCode = toLatinDigits(String(otpCode || '')).replace(/\D/g, '');
  const pwd = String(newPassword || '');

  if (cleanCode.length < 4) {
    throw new Error('لطفاً کد تأیید را کامل وارد کنید.');
  }
  if (pwd.length < 6) {
    throw new Error('رمز عبور جدید باید دست‌کم ۶ نویسه داشته باشد.');
  }

  try {
    return await joorchinClient.auth.resetStaffPassword(canonicalPhone, cleanCode, pwd);
  } catch (err) {
    throw unwrapSdkError(err);
  }
}

/**
 * Verify the active backend session and confirm staff/admin authorization.
 */
export async function fetchAdminSession() {
  if (!APP_ID) {
    return { authenticated: false, user: null, membership: null };
  }

  const token = syncSessionTokenToSdk();
  if (!token) {
    return { authenticated: false, user: null, membership: null };
  }

  const claims = decodeTokenClaims(token);
  if (claims?.exp && claims.exp * 1000 <= Date.now()) {
    joorchinClient.setToken('');
    signOut();
    return { authenticated: false, user: null, membership: null };
  }

  try {
    const meRaw = await joorchinClient.auth.me();
    const serverUser = meRaw?.user ?? meRaw?.data ?? meRaw ?? null;

    let membership = null;
    try {
      membership = await joorchinClient.backoffice.team.myMembership();
    } catch {
      // Membership endpoint may return 403/404 for non-staff or owner tokens; handled below
    }

    if (!hasAdminPrivilege(serverUser, membership, claims)) {
      return {
        authenticated: false,
        forbidden: true,
        user: null,
        membership: null,
      };
    }

    const syncedUser = syncServerUser(serverUser || claims, { isAdmin: true });
    return {
      authenticated: true,
      user: syncedUser,
      serverUser,
      membership,
    };
  } catch (err) {
    const mapped = unwrapSdkError(err);
    if (mapped?.status === 401) {
      joorchinClient.setToken('');
      signOut();
      return {
        authenticated: false,
        forbidden: false,
        user: null,
        membership: null,
      };
    }
    if (hasAdminPrivilege(null, null, claims)) {
      const syncedUser = syncServerUser(claims, { isAdmin: true });
      return {
        authenticated: true,
        user: syncedUser,
        serverUser: claims,
        membership: null,
      };
    }
    return {
      authenticated: false,
      forbidden: mapped?.status === 403,
      user: null,
      membership: null,
    };
  }
}

/**
 * Sign out from the backend session and redirect to `/admin/login`.
 */
export async function logoutAdmin() {
  signOut();
  try {
    await joorchinClient.auth.logout(appUrl(ROUTES.adminLogin));
  } catch {
    if (typeof window !== 'undefined') {
      window.location.assign(appUrl(ROUTES.adminLogin));
    }
  }
}
