import { useState } from 'react';
import { CATEGORIES, CITIES } from '../../data/guiderData';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { ShareHiddenGemConfirmation } from './ShareHiddenGemConfirmation';
import { friendlyUserError } from '../../lib/friendlyMessages';

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'nutn4hei';
const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'guider_gems';
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

const initialForm = {
  name: '',
  city: '',
  category: 'Hidden Gems',
  desc: '',
  tip: '',
  bestTime: '',
};

const INPUT_CLASS =
  'w-full rounded border border-outline-variant bg-surface px-3 py-2.5 font-body text-body-md text-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface';

export function ShareHiddenGemFormSection({
  onSubmitGem,
  onCancel,
  onViewContributions,
}) {
  const [form, setForm] = useState(initialForm);
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setFieldErrors((current) => ({ ...current, [field]: false }));
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setUploadError('Please choose a JPG, PNG, or WebP image.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setUploadError('Image size must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      const data = new FormData();
      data.append('file', file);
      data.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: data }
      );

      let upload;
      try {
        upload = await response.json();
      } catch {
        throw new Error('Cloudinary returned an unreadable response. Please try again.');
      }

      if (!response.ok || typeof upload?.secure_url !== 'string') {
        throw new Error(upload?.error?.message || 'Image upload failed. Please try again.');
      }

      setImageUrl(upload.secure_url);
    } catch (error) {
      setUploadError(
        friendlyUserError(
          error instanceof Error ? error.message : '',
          'We could not upload that image. Please choose another image and try again.'
        )
      );
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (uploading || submitting) return;

    const errors = {
      name: !form.name.trim(),
      city: !form.city,
      desc: !form.desc.trim(),
    };
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) return;

    setSubmitting(true);
    const saved = await onSubmitGem({
      name: form.name.trim(),
      city: form.city,
      category: form.category,
      desc: form.desc.trim(),
      tip: form.tip.trim(),
      bestTime: form.bestTime.trim(),
      image: imageUrl || undefined,
    });
    setSubmitting(false);

    if (saved) setSubmitted(true);
  };

  const shareAnother = () => {
    setForm(initialForm);
    setImageUrl('');
    setUploadError('');
    setFieldErrors({});
    setSubmitted(false);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-section-sm sm:px-6 lg:px-gutter-xl">
      {submitted ? (
        <ShareHiddenGemConfirmation
          name={form.name.trim()}
          imageUrl={imageUrl}
          onViewContributions={onViewContributions}
          onShareAnother={shareAnother}
        />
      ) : (
        <Card variant="elevated" className="flex flex-col gap-gutter-lg p-gutter-lg shadow-sm md:p-gutter-xl">
          <header className="border-b border-outline-variant pb-gutter-md dark:border-dark-outline-variant">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accent-container px-3 py-1 font-label text-label-md text-on-accent-container dark:bg-dark-accent-container dark:text-dark-on-accent-container">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                auto_awesome
              </span>
              My Contributions
            </span>
            <h1 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
              Share a Hidden Gem
            </h1>
            <p className="mt-1 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Recommend a lesser-known place worth exploring. Submissions are reviewed before publishing.
            </p>
          </header>

          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label htmlFor="gem-name" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                Place Name <span className="text-error">*</span>
              </label>
              <input
                id="gem-name"
                type="text"
                value={form.name}
                onChange={updateForm('name')}
                placeholder="e.g. Heissa Island Sunset Point"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'gem-name-error' : undefined}
                className={INPUT_CLASS}
              />
              {fieldErrors.name && (
                <p id="gem-name-error" className="font-body text-body-sm text-error dark:text-dark-error">
                  Please enter the place name.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="gem-city" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                  Location / City <span className="text-error">*</span>
                </label>
                <select
                  id="gem-city"
                  value={form.city}
                  onChange={updateForm('city')}
                  aria-invalid={Boolean(fieldErrors.city)}
                  aria-describedby={fieldErrors.city ? 'gem-city-error' : undefined}
                  className={INPUT_CLASS}
                >
                  <option value="">Select a city</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {fieldErrors.city && (
                  <p id="gem-city-error" className="font-body text-body-sm text-error dark:text-dark-error">
                    Please choose a city.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="gem-category" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                  Category <span className="text-error">*</span>
                </label>
                <select
                  id="gem-category"
                  value={form.category}
                  onChange={updateForm('category')}
                  className={INPUT_CLASS}
                >
                  {CATEGORIES.map(({ name }) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="gem-description" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                Why Travelers Will Love It <span className="text-error">*</span>
              </label>
              <textarea
                id="gem-description"
                rows={4}
                value={form.desc}
                onChange={updateForm('desc')}
                placeholder="What makes this place special for travelers?"
                aria-invalid={Boolean(fieldErrors.desc)}
                aria-describedby={fieldErrors.desc ? 'gem-description-error' : undefined}
                className={INPUT_CLASS}
              />
              {fieldErrors.desc && (
                <p id="gem-description-error" className="font-body text-body-sm text-error dark:text-dark-error">
                  Please add a short description.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <label htmlFor="gem-tip" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                  Local Tip (Optional)
                </label>
                <input
                  id="gem-tip"
                  type="text"
                  value={form.tip}
                  onChange={updateForm('tip')}
                  placeholder="A tip from someone who knows the area"
                  className={INPUT_CLASS}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="gem-best-time" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                  Best Time to Visit (Optional)
                </label>
                <input
                  id="gem-best-time"
                  type="text"
                  value={form.bestTime}
                  onChange={updateForm('bestTime')}
                  placeholder="e.g. Late afternoon before sunset"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="gem-photo" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                Place Photo (Optional)
              </label>
              {imageUrl ? (
                <div className="flex flex-col gap-gutter-sm">
                  <div className="relative aspect-video max-h-64 w-full overflow-hidden rounded-lg border border-outline-variant bg-surface-container dark:border-dark-outline-variant dark:bg-dark-surface-container">
                    <ImageWithFallback
                      src={imageUrl}
                      alt={form.name || 'Uploaded hidden gem'}
                      fallbackTitle={form.name || 'Uploaded photo'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <label
                      htmlFor="gem-photo"
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded border border-outline px-3 py-1.5 font-label text-label-md text-primary transition-colors hover:bg-primary-container/40 dark:border-dark-outline dark:text-brand-sky dark:hover:bg-dark-primary-container/40 ${
                        uploading ? 'cursor-wait opacity-75' : ''
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        swap_horiz
                      </span>
                      {uploading ? 'Uploading...' : 'Replace Photo'}
                    </label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={uploading}
                      onClick={() => {
                        setImageUrl('');
                        setUploadError('');
                      }}
                    >
                      Remove Photo
                    </Button>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="gem-photo"
                  className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-outline bg-surface-container-low px-gutter-lg py-gutter-xl text-center transition-colors dark:border-dark-outline dark:bg-dark-surface-container ${
                    uploading ? 'cursor-wait opacity-75' : 'hover:border-primary dark:hover:border-brand-sky'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary ${
                      uploading ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {uploading ? 'progress_activity' : 'add_photo_alternate'}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {uploading
                      ? 'Uploading photo...'
                      : 'Click to upload a photo (JPG, PNG, or WebP up to 5 MB)'}
                  </span>
                </label>
              )}
              <input
                id="gem-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileUpload}
                disabled={uploading}
                className="sr-only"
              />
              {uploadError && (
                <p role="alert" className="font-body text-body-sm text-error dark:text-dark-error">
                  {uploadError}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse justify-between gap-gutter-sm pt-gutter-sm sm:flex-row">
              <Button type="button" variant="outline" size="lg" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="lg" disabled={uploading || submitting}>
                {uploading ? 'Uploading Photo...' : submitting ? 'Submitting...' : 'Submit Hidden Gem'}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}
