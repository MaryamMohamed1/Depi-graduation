
const guiderLogo = new URL(
  '../../assets/brand/Guider-logo.png',
  import.meta.url
).href;

function Logo({ color, className = '' }) {
  const logoColor =
    color === 'dark'
      ? 'text-primary dark:text-brand-sky'
      : 'text-on-primary dark:text-brand-sky';

  return (
    <div
      className={`inline-flex items-center gap-gutter-sm ${logoColor} ${className}`}
    >
      {/* Guider Logo */}
      <span
        role="img"
        aria-label="Guider Logo"
        className="block w-10 h-10 shrink-0 bg-current"
        style={{
          maskImage: `url("${guiderLogo}")`,
          WebkitMaskImage: `url("${guiderLogo}")`,
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
        }}
      />

      {/* Brand Name */}
      <span className="font-headline text-headline-sm text-current whitespace-nowrap">
        Guider
      </span>
    </div>
  );
}

export default Logo;

