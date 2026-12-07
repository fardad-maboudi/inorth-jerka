import { useEffect, useRef, useState } from 'react';
import {
  FolderOpen,
  Image as ImageIcon,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { listStudioAssets, uploadStudioImage } from '@/api/home-sections';
import { resolveApiUrl } from '@/api/joorchin';
import UploadProgressButton from '@/components/ui/UploadProgressButton';
import { STUDIO_MEDIA_PRESETS } from '@/lib/atelier-store';

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

export default function SectionImageUploader({
  value,
  alt = '',
  label = 'تصویر بخش',
  compact = false,
  disabled = false,
  onChange,
  onNotify,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);
  const [previewObjectUrl, setPreviewObjectUrl] = useState('');
  const [uploadError, setUploadError] = useState('');

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [galleryItems, setGalleryItems] = useState([]);

  useEffect(() => {
    return () => {
      if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
    };
  }, [previewObjectUrl]);

  const displayUrl = previewObjectUrl || (value ? resolveApiUrl(value) : '');

  async function processFile(file) {
    if (!file || uploading || disabled) return;
    setUploadError('');

    if (!file.type || !file.type.startsWith('image/')) {
      const msg = 'فقط فایل‌های تصویری (JPG، PNG، WebP و AVIF) مجاز هستند.';
      setUploadError(msg);
      onNotify?.(msg);
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      const msg = 'حجم تصویر نباید بیشتر از ۱۰ مگابایت باشد.';
      setUploadError(msg);
      onNotify?.(msg);
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreviewObjectUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return localPreview;
    });

    setUploading(true);
    setUploadDone(false);
    try {
      const uploadedUrl = await uploadStudioImage(file, alt || file.name);
      onChange?.(uploadedUrl);
      setUploadDone(true);
      setTimeout(() => setUploadDone(false), 1800);
      onNotify?.('تصویر در استودیو جیرچین آپلود شد. برای ثبت نهایی، ذخیره را بزنید.');
    } catch (err) {
      const msg = err?.message || 'آپلود تصویر انجام نشد. لطفاً دوباره تلاش کنید.';
      setUploadError(msg);
      onNotify?.(msg);
    } finally {
      setUploading(false);
      setPreviewObjectUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return '';
      });
    }
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (e.target) e.target.value = '';
    if (file) void processFile(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) void processFile(file);
  }

  async function toggleGallery() {
    const nextOpen = !galleryOpen;
    setGalleryOpen(nextOpen);
    if (!nextOpen) return;

    setGalleryLoading(true);
    try {
      const assets = await listStudioAssets(24);
      setGalleryItems(assets.length > 0 ? assets : STUDIO_MEDIA_PRESETS);
    } catch {
      setGalleryItems(STUDIO_MEDIA_PRESETS);
    } finally {
      setGalleryLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading || disabled}
        className="sr-only"
      />

      {/* Header & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">{label}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={uploading || disabled}
            onClick={() => void toggleGallery()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card px-2.5 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:border-brand-600 hover:text-brand-700 cursor-pointer"
          >
            <FolderOpen size={13} />
            <span>{galleryOpen ? 'بستن گالری' : 'گالری استودیو'}</span>
          </button>

          <UploadProgressButton
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => fileInputRef.current?.click()}
            pending={uploading}
            progress={uploading ? 72 : null}
            complete={uploadDone}
            idleLabel="آپلود تصویر"
            idleIcon={<Upload size={13} />}
            uploadLabel="در حال آپلود…"
            completeLabel="آپلود شد"
            locale="fa-IR"
            className="h-8 rounded-xl text-[11px]"
          />

          {value && (
            <button
              type="button"
              disabled={uploading || disabled}
              onClick={() => {
                setUploadError('');
                onChange?.('');
              }}
              title="حذف تصویر"
              aria-label="حذف تصویر"
              className="inline-flex items-center justify-center rounded-xl border border-line bg-card p-1.5 text-muted transition-colors hover:border-clay hover:text-clay cursor-pointer"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Drag & Drop Preview Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled && !uploading) setDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragging(false);
        }}
        onDrop={handleDrop}
        onClick={() => {
          if (!uploading && !disabled) fileInputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !uploading && !disabled) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`group relative overflow-hidden rounded-2xl border-2 border-dashed transition-colors cursor-pointer ${
          dragging
            ? 'border-brand-600 bg-brand-50/50'
            : 'border-line bg-card hover:border-brand-400'
        } ${compact ? 'h-32' : 'h-44 max-w-md'}`}
      >
        {displayUrl ? (
          <>
            <img
              src={displayUrl}
              alt={alt || label}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-espresso/45 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3.5 py-1.5 font-heading text-[11px] font-bold text-ink shadow-sm">
                <Upload size={13} />
                <span>تغییر تصویر (کلیک یا رها کردن فایل)</span>
              </span>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
            <span className="grid size-10 place-items-center rounded-xl bg-sand text-muted">
              <ImageIcon size={18} />
            </span>
            <p className="text-xs font-medium text-ink">
              تصویر را اینجا بکشید و رها کنید یا کلیک کنید
            </p>
            <p className="text-[11px] text-muted">JPG، PNG، WebP یا AVIF · حداکثر ۱۰ مگابایت</p>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-espresso/60 text-xs font-heading font-bold text-cream backdrop-blur-[1px]">
            <Loader2 size={16} className="animate-spin text-saffron" />
            <span>در حال ارسال به استودیو…</span>
          </div>
        )}
      </div>

      {/* Inline Upload Error */}
      {uploadError && (
        <p role="alert" className="text-[11px] font-medium text-state-error-ink">
          {uploadError}
        </p>
      )}

      {/* Studio Asset Library Picker */}
      {galleryOpen && (
        <div className="rounded-2xl border border-line bg-card p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-heading font-bold text-ink">
              انتخاب از تصاویر استودیو
            </span>
            <button
              type="button"
              onClick={() => setGalleryOpen(false)}
              aria-label="بستن گالری"
              className="rounded-lg p-1 text-muted hover:text-ink cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {galleryLoading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-xs text-muted">
              <Loader2 size={15} className="animate-spin text-brand-600" />
              <span>در حال دریافت تصاویر…</span>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto">
              {galleryItems.map((asset) => {
                const selected = value === asset.url;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => {
                      onChange?.(asset.url);
                      setGalleryOpen(false);
                      onNotify?.('تصویر از گالری استودیو انتخاب شد.');
                    }}
                    title={asset.label}
                    className={`group relative aspect-square overflow-hidden rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'border-brand-600 ring-2 ring-brand-600/30'
                        : 'border-line hover:border-brand-400'
                    }`}
                  >
                    <img
                      src={asset.url}
                      alt={asset.label}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Direct URL Field */}
      <input
        type="url"
        dir="ltr"
        value={value || ''}
        onChange={(e) => {
          setUploadError('');
          onChange?.(e.target.value);
        }}
        placeholder="https://api.joorchin.ai/assets/..."
        className="w-full rounded-xl border border-line bg-card px-3.5 py-2 text-xs text-ink text-start"
      />
    </div>
  );
}
