import { Button } from './Button';

export function Search({
  variant = 'hero',
  id,
  inputId,
  label,
  value,
  onChange,
  onSubmit,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  submitLabel = 'Search',
  className = '',
}) {
  if (variant === 'sidebar') {
    return (
      <div className={`flex flex-col gap-gutter-xs ${className}`}>
        {label && (
          <label
            htmlFor={inputId || id}
            className="font-label text-label-md text-on-surface dark:text-dark-on-surface"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <span
            className="material-symbols-outlined text-title-md text-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            search
          </span>
          <input
            id={inputId || id}
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={ariaLabel || label}
            className="w-full pl-9 pr-3 py-2 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
          />
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      role="search"
      onSubmit={onSubmit}
      className={`w-full max-w-2xl flex items-center gap-gutter-sm bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xs shadow-lg focus-within:ring-2 focus-within:ring-accent dark:focus-within:ring-dark-accent ${className}`}
    >
      <span
        className="material-symbols-outlined text-on-surface-variant dark:text-dark-on-surface-variant pl-gutter-md text-headline-sm"
        aria-hidden="true"
      >
        search
      </span>
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent border-0 text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-lg focus:outline-none py-2.5 px-gutter-sm"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="p-2 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>
      )}
      <Button type="submit" variant="primary" size="lg" aria-label="Submit search">
        {submitLabel}
      </Button>
    </form>
  );
}
