export function FilterChip({ label, onRemove, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-gutter-xs pl-gutter-md pr-gutter-sm py-1.5 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md whitespace-nowrap ${className}`}
    >
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-surface-container-lowest dark:hover:bg-dark-surface-container-lowest transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary"
      >
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          close
        </span>
      </button>
    </span>
  );
}

export function CategoryChip({
  icon,
  label,
  active = false,
  accent = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md border transition-colors duration-state-change text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary ${
        accent
          ? 'border-accent dark:border-dark-accent bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container hover:opacity-90'
          : 'border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface hover:border-secondary dark:hover:border-dark-secondary hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low'
      } ${active
        ? accent
          ? 'ring-2 ring-accent dark:ring-dark-accent'
          : 'border-primary dark:border-dark-primary bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container ring-1 ring-primary/30 dark:ring-dark-primary/30'
        : ''} ${className}`}
    >
      {icon && (
        <span
          className={`material-symbols-outlined text-headline-sm shrink-0 ${
            accent
              ? 'text-on-accent-container dark:text-dark-on-accent-container'
              : 'text-secondary dark:text-dark-secondary'
          }`}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <span className="font-label text-label-lg whitespace-nowrap truncate">{label}</span>
    </button>
  );
}

export function Chip({
  variant = 'filter',
  label,
  icon,
  active = false,
  accent = false,
  onClick,
  onRemove,
  className = '',
}) {
  if (variant === 'category') {
    return (
      <CategoryChip
        icon={icon}
        label={label}
        active={active}
        accent={accent}
        onClick={onClick}
        className={className}
      />
    );
  }
  return <FilterChip label={label} onRemove={onRemove} className={className} />;
}

