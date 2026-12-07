import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  APP_ID,
  listEntities,
  createEntity,
  updateEntity,
  uploadAsset,
  listAssets,
  resolveApiUrl,
} from '@/api/joorchin';
import { homeContent } from '@/pages/home.content';

export const HOME_SECTIONS_QUERY_KEY = ['home', 'sections'];

function normalizeUrl(url) {
  return typeof url === 'string' && url.trim() ? resolveApiUrl(url.trim()) : url;
}

function mergeSection(base, record) {
  if (!record) return base;
  const merged = { ...base };

  if (record.eyebrow !== undefined && record.eyebrow !== '') merged.eyebrow = record.eyebrow;
  if (record.title !== undefined && record.title !== '') merged.title = record.title;
  if (record.subtitle !== undefined && record.subtitle !== '') merged.subtitle = record.subtitle;
  if (record.description !== undefined && record.description !== '') {
    merged.description = record.description;
  }
  if (record.quote !== undefined && record.quote !== '') merged.quote = record.quote;
  if (record.image !== undefined && record.image !== '') merged.image = normalizeUrl(record.image);
  if (record.secondaryCtaLabel !== undefined && record.secondaryCtaLabel !== '') {
    merged.secondaryCtaLabel = record.secondaryCtaLabel;
  }

  if (record.ctaLabel || record.ctaLink) {
    merged.cta = {
      ...(base.cta || {}),
      ...(record.ctaLabel ? { label: record.ctaLabel } : {}),
      ...(record.ctaLink ? { to: record.ctaLink } : {}),
    };
  }

  if (Array.isArray(record.items) && record.items.length > 0) {
    merged.items = record.items.map((item, idx) => {
      const fallback = Array.isArray(base.items) ? base.items[idx] || {} : {};
      return {
        ...fallback,
        ...item,
        ...(item.image ? { image: normalizeUrl(item.image) } : {}),
      };
    });
  }

  return merged;
}

/**
 * Fetches `homeSection` records from Joorchin Studio and merges them over
 * `homeContent` defaults so every section works out-of-the-box and updates
 * live whenever edited from Admin or Joorchin Studio.
 */
export function useHomeSections() {
  const query = useQuery({
    queryKey: HOME_SECTIONS_QUERY_KEY,
    queryFn: async () => {
      try {
        const rows = await listEntities('homeSection', { limit: 20 });
        return Array.isArray(rows) ? rows : rows?.items ?? [];
      } catch {
        return [];
      }
    },
    staleTime: 60 * 1000,
  });

  const recordsByKey = {};
  for (const row of query.data || []) {
    if (row?.sectionKey) {
      recordsByKey[row.sectionKey] = row;
    }
  }

  const sections = {
    ...homeContent,
    hero: mergeSection(homeContent.hero, recordsByKey.hero),
    giftEdit: mergeSection(homeContent.giftEdit, recordsByKey.giftEdit),
    pairings: mergeSection(homeContent.pairings, recordsByKey.pairings),
    brandStory: mergeSection(homeContent.brandStory, recordsByKey.brandStory),
    seasonBanner: mergeSection(homeContent.seasonBanner, recordsByKey.seasonBanner),
    testimonials: mergeSection(homeContent.testimonials, recordsByKey.testimonials),
  };

  return {
    ...query,
    sections,
    recordsByKey,
  };
}

/**
 * Creates or updates a `homeSection` record in Joorchin Studio.
 */
export async function saveHomeSection(sectionKey, payload, existingId) {
  const body = { sectionKey, ...payload };
  if (existingId) {
    return updateEntity('homeSection', existingId, body);
  }
  return createEntity('homeSection', body);
}

/**
 * Uploads an image file to Joorchin Studio and returns its resolved asset URL.
 */
export async function uploadStudioImage(file, alt) {
  const res = await uploadAsset(file, alt || file.name);
  const rawUrl =
    res?.url ||
    (res?.permalink
      ? APP_ID
        ? `/api/v1/apps/${APP_ID}/assets/${encodeURIComponent(res.permalink)}`
        : `/assets/${encodeURIComponent(res.permalink)}`
      : '');
  const resolved = resolveApiUrl(rawUrl);
  if (!resolved) {
    throw new Error('پاسخ معتبری از سرور برای تصویر آپلودشده دریافت نشد.');
  }
  return resolved;
}

/**
 * Lists previously uploaded studio assets for quick reuse in section editors.
 */
export async function listStudioAssets(limit = 24) {
  const res = await listAssets({ limit });
  const rows = Array.isArray(res) ? res : res?.items || res?.assets || res?.data || [];
  return rows
    .map((item) => {
      const rawUrl =
        item?.url ||
        (item?.permalink
          ? APP_ID
            ? `/api/v1/apps/${APP_ID}/assets/${encodeURIComponent(item.permalink)}`
            : `/assets/${encodeURIComponent(item.permalink)}`
          : '');
      const url = resolveApiUrl(rawUrl);
      return url
        ? {
            id: item._id || item.id || item.permalink || url,
            url,
            label: item.alt || item.originalName || item.hostedName || 'تصویر استودیو',
          }
        : null;
    })
    .filter(Boolean);
}

export function useInvalidateHomeSections() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: HOME_SECTIONS_QUERY_KEY });
}
