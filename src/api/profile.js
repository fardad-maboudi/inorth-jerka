import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getAuthHeaders, normalizeIranianMobile } from '@/api/auth';
import { queryKeys } from '@/api/hooks';
import { APP_ID, appUrl, joorchinClient } from '@/api/joorchin';
import { signOut, syncServerUser } from '@/lib/atelier-store';
import { ROUTES } from '@/lib/routes';

export const PROFILE_QUERY_KEY = ['customer', APP_ID, 'me'];

export function hasCustomerToken() {
  if (!APP_ID) return false;
  const sessionToken = joorchinClient.auth.getSession()?.access_token;
  if (sessionToken) return true;
  const auth = getAuthHeaders().Authorization;
  return typeof auth === 'string' && auth.startsWith('Bearer ') && auth.length > 7;
}

function syncCustomerToken() {
  const sessionToken = joorchinClient.auth.getSession()?.access_token;
  if (sessionToken) {
    joorchinClient.setToken(sessionToken, false);
    return sessionToken;
  }
  const auth = getAuthHeaders().Authorization;
  const bearer = typeof auth === 'string' && auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (bearer) {
    joorchinClient.setToken(bearer, false);
    return bearer;
  }
  return '';
}

export function useCustomerProfile() {
  const hasToken = hasCustomerToken();
  return useQuery({
    queryKey: [...PROFILE_QUERY_KEY, hasToken],
    queryFn: async () => {
      const token = syncCustomerToken();
      if (!token) return null;
      try {
        const res = await joorchinClient.auth.me();
        const serverUser = res?.user ?? res ?? null;
        if (!serverUser) return null;
        const isAdmin = Boolean(
          serverUser.isSiteOwner ||
            serverUser.isJoorchinAdmin ||
            String(serverUser.role || '').toLowerCase() === 'admin',
        );
        return syncServerUser(serverUser, { isAdmin });
      } catch {
        return null;
      }
    },
    staleTime: 60_000,
    enabled: Boolean(APP_ID) && hasToken,
  });
}

export async function updateCustomerProfileApi(patch) {
  const token = syncCustomerToken();
  if (!token) {
    throw new Error('برای ذخیره تغییرات در سرور، ابتدا وارد حساب کاربری خود شوید.');
  }

  const payload = {
    ...(patch.name ? { fullName: String(patch.name).trim() } : {}),
    ...(patch.email !== undefined ? { email: String(patch.email || '').trim() } : {}),
    ...(patch.phone ? { phoneNumber: normalizeIranianMobile(patch.phone) || patch.phone } : {}),
    ...(patch.city !== undefined ? { city: String(patch.city || '').trim() } : {}),
    ...(patch.nationalCode !== undefined ? { nationalCode: String(patch.nationalCode || '').trim() } : {}),
    ...(patch.iban !== undefined ? { iban: String(patch.iban || '').trim() } : {}),
    ...(patch.bio !== undefined ? { bio: String(patch.bio || '').trim() } : {}),
    ...(patch.newsletter !== undefined ? { newsletter: Boolean(patch.newsletter) } : {}),
    ...(patch.smsAlerts !== undefined ? { smsAlerts: Boolean(patch.smsAlerts) } : {}),
    ...(patch.vipOffers !== undefined ? { vipOffers: Boolean(patch.vipOffers) } : {}),
  };

  const res = await joorchinClient.auth.updateMe(payload);
  const serverUser = res?.user ?? res ?? null;
  if (serverUser) {
    const isAdmin = Boolean(
      serverUser.isSiteOwner ||
        serverUser.isJoorchinAdmin ||
        String(serverUser.role || '').toLowerCase() === 'admin',
    );
    syncServerUser(serverUser, { isAdmin });
  }
  return serverUser;
}

export async function logoutCustomerApi(redirectPath = ROUTES.login) {
  signOut();
  try {
    await joorchinClient.auth.logout(appUrl(redirectPath));
  } catch {
    if (typeof window !== 'undefined') {
      window.location.assign(appUrl(redirectPath));
    }
  }
}

export function useInvalidateProfileData() {
  const qc = useQueryClient();
  return {
    invalidateProfile: () => qc.invalidateQueries({ queryKey: PROFILE_QUERY_KEY }),
    invalidateAddresses: () =>
      qc.invalidateQueries({ queryKey: [...queryKeys.plugin('ecommerce'), 'addresses'] }),
    invalidateOrders: () =>
      qc.invalidateQueries({ queryKey: [...queryKeys.plugin('ecommerce'), 'orders'] }),
  };
}
