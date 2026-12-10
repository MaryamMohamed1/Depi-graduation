const VARIANT_CLASSES = {
  primary:
    'bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary hover:bg-on-primary-container dark:hover:bg-brand-azure border border-transparent',
  secondary:
    'border border-primary dark:border-dark-primary bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-primary dark:text-dark-primary hover:bg-primary dark:hover:bg-dark-primary hover:text-on-primary dark:hover:text-dark-on-primary',
  outline:
    'border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low',
  ghost:
    'border border-transparent bg-transparent text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-dark-primary hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low',
  danger:
    'border border-error/40 dark:border-dark-error/40 bg-error-container/40 dark:bg-dark-error-container/60 text-error dark:text-dark-on-error-container hover:bg-error-container/70 dark:hover:bg-dark-error-container',
  accent:
    'border border-transparent bg-accent dark:bg-dark-accent text-on-accent dark:text-dark-on-accent hover:opacity-95',
};

const SIZE_CLASSES = {
  sm: 'px-3 py-1.5 text-label-md rounded',
  md: 'px-gutter-md py-2 text-label-lg rounded',
  lg: 'px-gutter-lg py-2.5 text-label-lg rounded',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled = false,
  children,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-gutter-xs font-label whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary ${
        disabled
          ? 'bg-surface-container-low dark:bg-dark-surface-container text-on-surface-variant dark:text-dark-on-surface-variant border border-outline-variant dark:border-dark-outline-variant cursor-not-allowed opacity-75'
          : `${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} cursor-pointer`
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
