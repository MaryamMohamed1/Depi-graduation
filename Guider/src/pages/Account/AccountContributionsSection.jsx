import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { AccountStatusPill } from './AccountStatusPill';
import { AccountHeader } from './AccountHeader';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

export function AccountContributionsSection({ contributions, onShareGem, onViewPlace }) {
  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader
        title="My Contributions"
        subtitle="Track your submitted Hidden Gems recommendations."
        action={<Button size="lg" onClick={onShareGem}>Share a Hidden Gem</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {contributions.length === 0 && <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">You haven&apos;t shared any Hidden Gems yet.</p>}
        {contributions.map((c) => (
          <article key={c.id} className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{c.city}</span>
              <AccountStatusPill status={c.status} />
            </div>
            <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{c.name}</h2>
            {c.image && (
              <div className="aspect-video overflow-hidden rounded-md">
                <ImageWithFallback
                  src={c.image}
                  alt={c.name}
                  fallbackTitle={c.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            {c.desc && (
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                {c.desc}
              </p>
            )}
            {c.status === 'Published' ? (
              <div className="pt-gutter-sm"><Button variant="outline" size="md" onClick={() => onViewPlace(c)}>View Place</Button></div>
            ) : (
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                {c.status === 'Rejected'
                  ? 'This recommendation was not approved for publishing.'
                  : 'Your recommendation has been submitted and is currently under review.'}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default AccountContributionsSection;
