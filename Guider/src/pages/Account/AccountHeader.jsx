export function AccountHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-md lg:text-headline-lg text-on-surface dark:text-dark-on-surface">{title}</h1>
        {subtitle && <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export default AccountHeader;
