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
