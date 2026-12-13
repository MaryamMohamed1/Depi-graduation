import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { AccountHeader } from './AccountHeader';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

export function AccountWishlistSection({ destinations, guides, onViewDestination, onRemoveDestination, onViewGuide, onBrowseGuides }) {
  const [tab, setTab] = useState('dest');
  const tabs = [
    { id: 'dest', label: `Saved Destinations (${destinations.length})` },
    { id: 'guides', label: `Saved Guides (${guides.length})` },
  ];

  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader title="Wishlist" subtitle="Your saved destinations and favorite local tour guides." />
      <div className="flex gap-gutter-lg border-b border-outline-variant dark:border-dark-outline-variant overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`pb-2 font-label text-label-lg whitespace-nowrap cursor-pointer ${
              tab === t.id ? 'text-primary dark:text-brand-sky border-b-2 border-primary dark:border-brand-sky' : 'text-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'dest' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {destinations.length === 0 && (
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              No saved destinations yet. Tap the heart on any destination in Explore to save it here.
            </p>
          )}
          {destinations.map((d) => (
            <article key={d.id} className={`${PANEL} overflow-hidden flex`}>
              <ImageWithFallback src={d.image} alt={d.name} fallbackTitle={d.name} className="w-32 sm:w-40 object-cover shrink-0" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1 min-w-0">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{d.city} • {d.category}</span>
                <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{d.name}</h3>
                <div className="flex gap-gutter-sm pt-gutter-sm mt-auto flex-wrap">
                  <Button size="md" onClick={() => onViewDestination(d)}>View Destination</Button>
                  <Button variant="outline" size="md" onClick={() => onRemoveDestination(d)}>Remove</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'guides' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {guides.length === 0 && (
            <div className={`${PANEL} p-gutter-lg flex flex-col items-center text-center gap-gutter-md md:col-span-2`}>
              <span className="material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary" aria-hidden="true">person_search</span>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">You haven&apos;t saved any tour guides yet.</p>
              <Button variant="outline" size="md" onClick={onBrowseGuides}>Browse Tour Guides</Button>
            </div>
          )}
          {guides.map((g) => (
            <article key={g.id} className={`${PANEL} overflow-hidden flex`}>
              <ImageWithFallback src={g.image} alt={g.name} fallbackTitle={g.name} fallbackIcon="person" className="w-32 sm:w-40 object-cover object-top shrink-0" />
              <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1 min-w-0">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{g.city} • {g.yearsExperience} Years Exp.</span>
                <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{g.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{g.languages.join(', ')}</p>
                <div className="flex gap-gutter-sm pt-gutter-sm mt-auto flex-wrap">
                  <Button size="md" onClick={() => onViewGuide(g)}>View Profile</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AccountWishlistSection;
