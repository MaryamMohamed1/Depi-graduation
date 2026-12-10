import { CATEGORIES } from '../../data/guiderData';
import { CategoryChip } from '../../components/ui/Chip';

export function ExploreCategoriesSection({ category, onCategoryChange }) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
          <h2
            id="categories-heading"
            className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface"
          >
            Explore by Categories
          </h2>
          <button
            id="reset-category-btn"
            type="button"
            onClick={() => onCategoryChange('All')}
            className="font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            View All Categories
          </button>
        </div>

        <div
          id="category-strip"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md"
        >
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.name;
            return (
              <CategoryChip
                key={cat.name}
                icon={cat.icon}
                label={cat.name}
                active={isActive}
                accent={Boolean(cat.isAccent)}
                onClick={() => onCategoryChange(isActive ? 'All' : cat.name)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
