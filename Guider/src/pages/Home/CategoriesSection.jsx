import { CATEGORIES } from '../../data/guiderData';
import { CategoryChip } from '../../components/ui/Chip';

export function CategoriesSection({ onExploreCategory }) {
  return (
    <section className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">
              Explore by Categories
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Jump directly into the landscapes, history, and hidden quarters that inspire you.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onExploreCategory('All')}
            className="font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-brand-sky whitespace-nowrap cursor-pointer"
          >
            View All Destinations →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
          {CATEGORIES.map((cat) => (
            <CategoryChip
              key={cat.name}
              icon={cat.icon}
              label={cat.name}
              accent={Boolean(cat.isAccent)}
              onClick={() => onExploreCategory(cat.name)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
