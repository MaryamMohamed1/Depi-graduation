const VARIANT_CLASSES = {
  default:
    'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg transition-colors duration-state-change',
  action:
    'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-surface-enter',
  elevated:
    'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-md shadow-sm transition-colors duration-state-change',
  accent:
    'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-accent/60 dark:border-dark-accent/60 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-surface-enter',
};

export function Card({
  variant = 'default',
  as: Component = 'article',
  className = '',
  children,
  ...rest
}) {
  return (
    <Component
      className={`${VARIANT_CLASSES[variant] || VARIANT_CLASSES.default} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
