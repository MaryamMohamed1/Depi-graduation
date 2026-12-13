const STYLES = {
  Pending: 'bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container',
  'Pending Review': 'bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container',
  Accepted: 'bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container',
  Published: 'bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container',
  Rejected: 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container',
};

export function AccountStatusPill({ status, label }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full font-label text-label-md ${STYLES[status] ?? 'bg-surface-container-low text-on-surface'}`}>
      {label ?? status}
    </span>
  );
}

export default AccountStatusPill;
