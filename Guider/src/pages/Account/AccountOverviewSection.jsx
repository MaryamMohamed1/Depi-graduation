import { AccountStatusPill } from './AccountStatusPill';
import { Button } from '../../components/ui/Button';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

const STATUS_LABEL = { Pending: 'Pending Review' };

export function AccountOverviewSection({ firstName, counts, recent, onJump, onViewRequest }) {
  const stats = [
    { key: 'trips', icon: 'luggage', value: counts.trips, label: 'My Trips' },
    { key: 'wishlist', icon: 'favorite', value: counts.wishlist, label: 'Wishlist Items' },
    { key: 'requests', icon: 'event_note', value: counts.pending, label: 'Pending Requests' },
    { key: 'contributions', icon: 'auto_awesome', value: counts.contributions, label: 'Contributions' },
  ];

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div>
        <h1 className="font-headline text-headline-md lg:text-headline-lg text-on-surface dark:text-dark-on-surface">Welcome Back, {firstName}</h1>
        <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
          Manage your trips, saved destinations, booking requests, and contributions all in one place.
        </p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-gutter-md">
        {stats.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => onJump(s.key)}
            className={`${PANEL} p-gutter-md text-left flex flex-col gap-gutter-sm hover:shadow-md transition-shadow cursor-pointer`}
          >
            <span className="w-10 h-10 rounded-md bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">{s.icon}</span>
            </span>
            <span className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface tabular-nums">{s.value}</span>
            <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">{s.label}</span>
          </button>
        ))}
      </div>

      <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md`}>
        <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Recent Activity</h2>
        {recent.length === 0 && (
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">No booking activity yet.</p>
        )}
        {recent.map((b) => (
          <div key={b.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm py-gutter-sm border-b last:border-b-0 border-outline-variant dark:border-dark-outline-variant">
            <div className="flex flex-col gap-1 min-w-0">
              <AccountStatusPill status={b.status} label={STATUS_LABEL[b.status] ?? b.status} />
              <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
                {b.type === 'guide' ? 'Guide Booking Request' : 'Trip Booking'}: {b.title} ({b.date})
              </p>
            </div>
            <Button variant="outline" size="md" onClick={() => onViewRequest(b)}>View Details</Button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AccountOverviewSection;
