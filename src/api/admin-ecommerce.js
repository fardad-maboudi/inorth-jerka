import { useQuery, useQueryClient } from '@tanstack/react-query';
import { JoorchinError } from '@joorchin/client-sdk';
import { getAuthHeaders } from '@/api/auth';
import {
  APP_ID,
  asRowList,
  createJoorchinError,
  createJoorchinNetworkError,
  createPluginRecord,
  deletePluginRecord,
  joorchinClient,
  listPluginRecords,
  updatePluginRecord,
} from '@/api/joorchin';
import { listCategories } from '@/api/plugins/ecommerce';

const ADMIN_STALE_MS = 30_000;

export const adminQueryKeys = {
  all: ['admin', APP_ID],
  products: () => ['admin', APP_ID, 'products'],
  categories: () => ['admin', APP_ID, 'categories'],
  orders: () => ['admin', APP_ID, 'orders'],
  customers: () => ['admin', APP_ID, 'customers'],
  stats: () => ['admin', APP_ID, 'stats'],
  coupons: () => ['admin', APP_ID, 'coupons'],
  storeSettings: () => ['admin', APP_ID, 'store-settings'],
};

function syncAuthToken() {
  const auth = getAuthHeaders().Authorization;
  const token =
    typeof auth === 'string' && auth.startsWith('Bearer ') ? auth.slice(7) : '';
  joorchinClient.setToken(token);
}

async function runBackofficeCall(fn) {
  syncAuthToken();
  try {
    return await fn();
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    if (err instanceof JoorchinError && err.status) {
      const text =
        typeof err.data === 'string'
          ? err.data
          : err.data
            ? JSON.stringify(err.data)
            : err.message || '';
      throw createJoorchinError(err.status, text);
    }
    const status = err?.response?.status ?? err?.status;
    if (typeof status === 'number' && status > 0) {
      const data = err?.response?.data ?? err?.data;
      const text =
        typeof data === 'string'
          ? data
          : data
            ? JSON.stringify(data)
            : err?.message || '';
      throw createJoorchinError(status, text);
    }
    throw createJoorchinNetworkError(err);
  }
}

export function useAdminProducts(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.products(),
    queryFn: async () =>
      asRowList(
        await runBackofficeCall(() =>
          joorchinClient.backoffice.ecommerce.listCatalogProducts({ limit: 200 }),
        ),
      ),
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminCategories(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.categories(),
    queryFn: async () => asRowList(await listCategories({ limit: 200 })),
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminOrders(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.orders(),
    queryFn: async () =>
      asRowList(
        await runBackofficeCall(() =>
          joorchinClient.backoffice.ecommerce.listShopOrders({ limit: 200 }),
        ),
      ),
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminCustomers(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.customers(),
    queryFn: async () =>
      asRowList(
        await runBackofficeCall(() =>
          joorchinClient.backoffice.ecommerce.listCustomers({ limit: 200 }),
        ),
      ),
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminShopStats(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.stats(),
    queryFn: async () =>
      runBackofficeCall(() => joorchinClient.backoffice.ecommerce.getShopStats()),
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminCoupons(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.coupons(),
    queryFn: async () => {
      try {
        return asRowList(await listPluginRecords('ecommerce', 'coupon', { limit: 100 }));
      } catch {
        return asRowList([]);
      }
    },
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useAdminStoreSettings(options = {}) {
  return useQuery({
    queryKey: adminQueryKeys.storeSettings(),
    queryFn: async () => {
      try {
        return asRowList(
          await runBackofficeCall(() =>
            joorchinClient.backoffice.ecommerce.listStoreSettings(),
          ),
        );
      } catch {
        return asRowList([]);
      }
    },
    staleTime: ADMIN_STALE_MS,
    enabled: Boolean(APP_ID) && (options.enabled ?? true),
  });
}

export function useInvalidateAdminData() {
  const qc = useQueryClient();
  return {
    invalidateProducts: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: adminQueryKeys.products() }),
        qc.invalidateQueries({ queryKey: adminQueryKeys.stats() }),
        qc.invalidateQueries({ queryKey: ['shop'] }),
      ]),
    invalidateCategories: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: adminQueryKeys.categories() }),
        qc.invalidateQueries({ queryKey: ['categories'] }),
        qc.invalidateQueries({ queryKey: ['shop'] }),
      ]),
    invalidateOrders: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: adminQueryKeys.orders() }),
        qc.invalidateQueries({ queryKey: adminQueryKeys.stats() }),
      ]),
    invalidateCustomers: () =>
      qc.invalidateQueries({ queryKey: adminQueryKeys.customers() }),
    invalidateCoupons: () =>
      qc.invalidateQueries({ queryKey: adminQueryKeys.coupons() }),
    invalidateStoreSettings: () =>
      qc.invalidateQueries({ queryKey: adminQueryKeys.storeSettings() }),
  };
}

export async function saveAdminProductApi(payload) {
  return runBackofficeCall(() =>
    joorchinClient.backoffice.ecommerce.saveProduct(payload),
  );
}

export async function deleteAdminProductApi(id) {
  return runBackofficeCall(() =>
    joorchinClient.backoffice.ecommerce.deleteProduct(id),
  );
}

export async function updateAdminOrderApi(id, { status, trackingNumber, eta }) {
  if (status === 'cancelled') {
    await runBackofficeCall(() =>
      joorchinClient.backoffice.ecommerce.cancelShopOrder(id),
    );
  } else if (status) {
    await runBackofficeCall(() =>
      joorchinClient.backoffice.ecommerce.setFulfillmentStatus(id, status),
    );
  }
  if (trackingNumber !== undefined || eta !== undefined) {
    try {
      await updatePluginRecord('ecommerce', 'order', id, {
        ...(trackingNumber !== undefined ? { trackingNumber } : {}),
        ...(eta !== undefined ? { eta } : {}),
      });
    } catch {
      // Order fulfillment status already updated; tracking metadata may be read-only on some backends
    }
  }
}

export async function saveAdminCouponApi(payload) {
  return createPluginRecord('ecommerce', 'coupon', payload);
}

export async function toggleAdminCouponApi(id, active) {
  return updatePluginRecord('ecommerce', 'coupon', id, { active });
}

export async function deleteAdminCouponApi(id) {
  return deletePluginRecord('ecommerce', 'coupon', id);
}

export async function saveAdminStoreSettingsApi(existingId, payload) {
  if (existingId) {
    return updatePluginRecord('ecommerce', 'storesetting', existingId, payload);
  }
  return createPluginRecord('ecommerce', 'storesetting', payload);
}
