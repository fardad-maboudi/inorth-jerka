import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  FolderTree,
  Plus,
  Pencil,
  Trash2,
  Upload,
  Loader2,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { adminQueryKeys } from '@/api/admin-ecommerce';
import { listCategories } from '@/api/plugins/ecommerce';
import {
  createPluginRecord,
  updatePluginRecord,
  deletePluginRecord,
  resolveApiUrl,
} from '@/api/joorchin';
import { uploadStudioImage } from '@/api/home-sections';
import { formatNumber } from '@/lib/money';

const EMPTY_CATEGORY = {
  _id: null,
  name: '',
  slug: '',
  order: 0,
  image: '',
};

export default function CategoriesSection({ notify }) {
  const queryClient = useQueryClient();
  const { data: categories = [], isLoading } = useQuery({
    queryKey: adminQueryKeys.categories(),
    queryFn: () => listCategories({ limit: 200 }),
    staleTime: 30 * 1000,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState(EMPTY_CATEGORY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  function openCreate() {
    setDraft({ ...EMPTY_CATEGORY, order: categories.length });
    setModalOpen(true);
  }

  function openEdit(cat) {
    setDraft({
      _id: cat._id || cat.id,
      name: cat.name || cat.title || '',
      slug: cat.slug || '',
      order: Number(cat.order ?? 0),
      image: cat.image || cat.thumbnail || cat.cover || '',
    });
    setModalOpen(true);
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadStudioImage(file, draft.name || file.name);
      if (url) {
        setDraft((d) => ({ ...d, image: url }));
        notify('تصویر دسته‌بندی در استودیو جیرچین آپلود شد.');
      }
    } catch (err) {
      notify(err?.message || 'آپلود تصویر انجام نشد.');
    } finally {
      setUploading(false);
      if (e.target) e.target.value = '';
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        name: draft.name.trim(),
        slug:
          draft.slug.trim() ||
          draft.name
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '-'),
        order: Number(draft.order || 0),
        image: draft.image.trim(),
      };
      if (draft._id) {
        await updatePluginRecord('ecommerce', 'category', draft._id, payload);
        notify(`دسته‌بندی «${payload.name}» به‌روزرسانی شد.`);
      } else {
        await createPluginRecord('ecommerce', 'category', payload);
        notify(`دسته‌بندی «${payload.name}» ایجاد شد.`);
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminQueryKeys.categories() }),
        queryClient.invalidateQueries({ queryKey: ['categories'] }),
        queryClient.invalidateQueries({ queryKey: ['shop'] }),
      ]);
      setModalOpen(false);
    } catch (err) {
      notify(err?.message || 'ذخیره دسته‌بندی با خطا مواجه شد.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cat) {
    const id = cat._id || cat.id;
    if (!id) return;
    try {
      await deletePluginRecord('ecommerce', 'category', id);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminQueryKeys.categories() }),
        queryClient.invalidateQueries({ queryKey: ['categories'] }),
        queryClient.invalidateQueries({ queryKey: ['shop'] }),
      ]);
      notify(`دسته‌بندی «${cat.name || cat.title}» حذف شد.`);
    } catch (err) {
      notify(err?.message || 'حذف دسته‌بندی با خطا مواجه شد.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-card p-6">
        <div>
          <h2 className="font-heading text-lg font-bold text-ink flex items-center gap-2">
            <FolderTree size={18} className="text-brand-600" />
            <span>مدیریت دسته‌بندی‌های فروشگاه</span>
          </h2>
          <p className="mt-1 text-xs text-muted">
            تصاویر و ترتیب دسته‌بندی‌های صفحه اصلی و فروشگاه مستقیماً از پلاگین فروشگاهی استودیو جیرچین همگام می‌شوند.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-semibold text-on-espresso transition-colors hover:bg-brand-600 cursor-pointer"
        >
          <Plus size={15} />
          <span>افزودن دسته‌بندی</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-60 animate-pulse rounded-2xl border border-line bg-sand/60" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-3xl border border-line bg-card p-10 text-center text-sm text-muted">
          هنوز دسته‌بندی فعالی در استودیو ثبت نشده است.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const id = cat._id || cat.id;
            const imgUrl = cat.image ? resolveApiUrl(cat.image) : '';
            return (
              <div
                key={id}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card"
              >
                <div className="relative aspect-square w-full bg-sand/60 overflow-hidden">
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={cat.name || cat.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted">
                      <ImageIcon size={28} strokeWidth={1.4} />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-sm font-bold text-ink">
                        {cat.name || cat.title}
                      </h3>
                      <span className="text-[11px] text-muted tabular-nums">
                        ترتیب: {formatNumber(cat.order ?? 0)}
                      </span>
                    </div>
                    <p dir="ltr" className="mt-1 text-[11px] text-muted truncate text-start">
                      /{cat.slug}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand-600 hover:text-brand-700 cursor-pointer"
                    >
                      <Pencil size={13} />
                      <span>ویرایش</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(cat)}
                      aria-label={`حذف ${cat.name || cat.title}`}
                      className="inline-flex items-center justify-center rounded-xl border border-line p-1.5 text-muted transition-colors hover:border-state-error hover:text-state-error cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-line bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <h3 className="font-heading text-base font-bold text-ink">
                {draft._id ? 'ویرایش دسته‌بندی' : 'دسته‌بندی جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-muted hover:bg-sand hover:text-ink cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5">
                    نام دسته‌بندی
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.name}
                    onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                    placeholder="مثلاً: نورپردازی"
                    className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1.5">
                    شناسه انگلیسی (Slug)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={draft.slug}
                    onChange={(e) => setDraft((d) => ({ ...d, slug: e.target.value }))}
                    placeholder="lighting"
                    className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink text-start"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">
                  ترتیب نمایش
                </label>
                <input
                  type="number"
                  value={draft.order}
                  onChange={(e) => setDraft((d) => ({ ...d, order: e.target.value }))}
                  className="w-32 rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-ink">
                    تصویر دسته‌بندی
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-[11px] font-semibold text-ink hover:bg-sand-deep cursor-pointer">
                    {uploading ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Upload size={12} />
                    )}
                    <span>{uploading ? 'در حال آپلود...' : 'آپلود در استودیو'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="sr-only"
                    />
                  </label>
                </div>
                <input
                  type="url"
                  dir="ltr"
                  value={draft.image}
                  onChange={(e) => setDraft((d) => ({ ...d, image: e.target.value }))}
                  placeholder="https://api.joorchin.ai/assets/..."
                  className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-xs text-ink text-start"
                />
                {draft.image && (
                  <div className="mt-3 h-28 w-28 overflow-hidden rounded-xl border border-line bg-sand">
                    <img
                      src={resolveApiUrl(draft.image)}
                      alt="پیش‌نمایش"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-line px-5 py-2 text-xs font-semibold text-ink hover:bg-sand cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2 text-xs font-semibold text-on-espresso hover:bg-brand-600 disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  <span>ذخیره در استودیو</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
