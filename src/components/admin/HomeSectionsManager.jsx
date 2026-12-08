import { useState } from 'react';
import {
  Sparkles,
  Loader2,
  Save,
} from 'lucide-react';
import {
  useHomeSections,
  saveHomeSection,
  useInvalidateHomeSections,
} from '@/api/home-sections';
import SectionImageUploader from '@/components/admin/SectionImageUploader';

const SECTION_TABS = [
  { key: 'giftEdit', label: 'پیشنهادهای هدیه' },
  { key: 'pairings', label: 'ست‌های هماهنگ' },
  { key: 'brandStory', label: 'داستان و فلسفه برند' },
  { key: 'seasonBanner', label: 'بنر فصلی' },
  { key: 'testimonials', label: 'دیدگاه مشتریان' },
  { key: 'hero', label: 'بنر اصلی (Hero)' },
];

export default function HomeSectionsManager({ notify }) {
  const { sections, recordsByKey, isLoading } = useHomeSections();
  const invalidateSections = useInvalidateHomeSections();

  const [activeKey, setActiveKey] = useState('giftEdit');
  const [draftsByKey, setDraftsByKey] = useState({});
  const [saving, setSaving] = useState(false);

  const draft = draftsByKey[activeKey] ?? sections[activeKey] ?? {};

  function setDraft(updater) {
    setDraftsByKey((prev) => {
      const current = prev[activeKey] ?? structuredClone(sections[activeKey] || {});
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [activeKey]: next };
    });
  }

  function updateItem(idx, field, value) {
    setDraft((prev) => ({
      ...prev,
      items: (prev.items || []).map((item, i) =>
        i === idx ? { ...item, [field]: value } : item,
      ),
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const existing = recordsByKey[activeKey];
      const existingId = existing?._id || existing?.id;

      const payload = {
        eyebrow: draft.eyebrow || '',
        title: draft.title || '',
        subtitle: draft.subtitle || '',
        description: draft.description || '',
        quote: draft.quote || '',
        image: draft.image || '',
        ctaLabel: draft.cta?.label || '',
        ctaLink: draft.cta?.to || '',
        secondaryCtaLabel: draft.secondaryCtaLabel || '',
        ...(Array.isArray(draft.items) ? { items: draft.items } : {}),
      };

      await saveHomeSection(activeKey, payload, existingId);
      await invalidateSections();
      setDraftsByKey((prev) => {
        const next = { ...prev };
        delete next[activeKey];
        return next;
      });
      notify('تغییرات بخش با موفقیت در استودیو جیرچین ذخیره شد.');
    } catch (err) {
      notify(err?.message || 'ذخیره تغییرات با خطا مواجه شد.');
    } finally {
      setSaving(false);
    }
  }

  const hasSingleImage =
    activeKey === 'hero' || activeKey === 'brandStory' || activeKey === 'seasonBanner';
  const hasItems = Array.isArray(draft?.items) && draft.items.length > 0;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-line bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-ink flex items-center gap-2">
              <Sparkles size={18} className="text-brand-600" />
              <span>مدیریت بخش‌های صفحه اصلی</span>
            </h2>
            <p className="mt-1 text-xs text-muted">
              تصاویر و متون بخش‌های ویترین (پیشنهادهای هدیه، ست‌های هماهنگ، بنر فصلی و داستان برند) مستقیماً با مدل{' '}
              <code dir="ltr" className="text-ink font-mono">homeSection</code> در استودیو جیرچین همگام می‌شوند.
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {SECTION_TABS.map((tab) => {
            const active = tab.key === activeKey;
            const synced = Boolean(recordsByKey[tab.key]);
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-espresso text-on-espresso'
                    : 'bg-sand text-ink hover:bg-sand-deep'
                }`}
              >
                <span>{tab.label}</span>
                {synced && (
                  <span
                    className={`size-1.5 rounded-full ${
                      active ? 'bg-saffron' : 'bg-state-success'
                    }`}
                    title="همگام با استودیو"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {isLoading ? (
        <div className="h-72 animate-pulse rounded-3xl border border-line bg-sand/60" />
      ) : (
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-3xl border border-line bg-card p-6"
        >
          {/* Header fields */}
          <div className="grid gap-4 sm:grid-cols-2">
            {draft.eyebrow !== undefined && (
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  عنوان کوتاه بالایی (Eyebrow)
                </label>
                <input
                  type="text"
                  value={draft.eyebrow || ''}
                  onChange={(e) => setDraft((d) => ({ ...d, eyebrow: e.target.value }))}
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
            )}
            {draft.title !== undefined && (
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  عنوان اصلی بخش
                </label>
                <input
                  type="text"
                  value={draft.title || ''}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
            )}
            {draft.subtitle !== undefined && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  زیرعنوان
                </label>
                <input
                  type="text"
                  value={draft.subtitle || ''}
                  onChange={(e) => setDraft((d) => ({ ...d, subtitle: e.target.value }))}
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
            )}
            {draft.quote !== undefined && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  نقل‌قول برجسته
                </label>
                <input
                  type="text"
                  value={draft.quote || ''}
                  onChange={(e) => setDraft((d) => ({ ...d, quote: e.target.value }))}
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
            )}
            {draft.description !== undefined && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  توضیحات بخش
                </label>
                <textarea
                  rows={3}
                  value={draft.description || ''}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, description: e.target.value }))
                  }
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
            )}
          </div>

          {/* Single Section Image (Hero / BrandStory / SeasonBanner) */}
          {hasSingleImage && (
            <div className="rounded-2xl border border-line bg-paper p-4">
              <SectionImageUploader
                value={draft.image || ''}
                alt={draft.title || activeKey}
                label={activeKey === 'hero' ? 'تصویر پس‌زمینه بنر اصلی (Hero)' : 'تصویر بخش'}
                disabled={saving}
                onChange={(url) => setDraft((d) => ({ ...d, image: url }))}
                onNotify={notify}
              />
            </div>
          )}

          {/* Items Grid (GiftEdit, Pairings, Testimonials) */}
          {hasItems && (
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-bold text-ink">
                کارت‌ها و آیتم‌های این بخش
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {draft.items.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="rounded-2xl border border-line bg-paper p-4 space-y-3"
                  >
                    {activeKey === 'testimonials' ? (
                      <>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            type="text"
                            value={item.author || ''}
                            onChange={(e) => updateItem(idx, 'author', e.target.value)}
                            placeholder="نام مشتری"
                            className="rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink"
                          />
                          <input
                            type="text"
                            value={item.city || ''}
                            onChange={(e) => updateItem(idx, 'city', e.target.value)}
                            placeholder="شهر"
                            className="rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink"
                          />
                        </div>
                        <textarea
                          rows={3}
                          value={item.quote || ''}
                          onChange={(e) => updateItem(idx, 'quote', e.target.value)}
                          placeholder="متن دیدگاه"
                          className="w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink"
                        />
                      </>
                    ) : (
                      <>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={item.title || ''}
                            onChange={(e) => updateItem(idx, 'title', e.target.value)}
                            placeholder="عنوان کارت"
                            className="w-full rounded-xl border border-line bg-card px-3 py-2 text-sm font-semibold text-ink"
                          />
                          <input
                            type="text"
                            value={item.descriptor || ''}
                            onChange={(e) =>
                              updateItem(idx, 'descriptor', e.target.value)
                            }
                            placeholder="توضیح کوتاه"
                            className="w-full rounded-xl border border-line bg-card px-3 py-2 text-xs text-ink"
                          />
                        </div>

                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            type="text"
                            dir="ltr"
                            value={item.link || ''}
                            onChange={(e) => updateItem(idx, 'link', e.target.value)}
                            placeholder="/shop"
                            className="rounded-xl border border-line bg-card px-3 py-2 text-xs text-ink text-start"
                          />
                          {item.cta !== undefined && (
                            <input
                              type="text"
                              value={item.cta || ''}
                              onChange={(e) => updateItem(idx, 'cta', e.target.value)}
                              placeholder="متن دکمه"
                              className="rounded-xl border border-line bg-card px-3 py-2 text-xs text-ink"
                            />
                          )}
                        </div>

                        <SectionImageUploader
                          compact
                          value={item.image || ''}
                          alt={item.title || ''}
                          label="تصویر کارت"
                          disabled={saving}
                          onChange={(url) => updateItem(idx, 'image', url)}
                          onNotify={notify}
                        />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-line pt-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2.5 text-xs font-semibold text-on-espresso transition-colors hover:bg-brand-600 disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              <span>ذخیره و همگام‌سازی با استودیو</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
