import { Button } from '../../components/ui/Button';
import { AccountStatusPill } from './AccountStatusPill';
import { AccountHeader } from './AccountHeader';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const LABEL = { Pending: 'Pending', Accepted: 'Accepted', Rejected: 'Rejected' };

export function AccountRequestsSection({ requests, onViewDetails }) {
  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader title="My Booking Requests" subtitle="Track Pending, Accepted, and Rejected trip and guide requests." />
      <div className="flex flex-col gap-gutter-md">
        {requests.length === 0 && <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">You have no booking requests yet.</p>}
        {requests.map((r) => (
          <article key={r.id} className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md`}>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <div className="flex items-center gap-gutter-sm">
                <AccountStatusPill status={r.status} label={LABEL[r.status] ?? r.status} />
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{r.type === 'guide' ? 'Guide' : 'Trip'}</span>
              </div>
              <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{r.title}</h2>
              <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                Ref: {r.id} • {r.date} • {r.travelers} Traveler{r.travelers === 1 ? '' : 's'}
              </p>
            </div>
            <Button variant="outline" size="md" onClick={() => onViewDetails(r)}>View Details</Button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AccountRequestsSection;
