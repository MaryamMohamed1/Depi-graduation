import { CATEGORIES, CITIES } from '../../data/guiderData';
import { Card } from '../../components/ui/Card';
import { Search } from '../../components/ui/Search';

export function ExploreFiltersSidebar({
  search,
  city,
  category,
  onSearchChange,
  onCityChange,
  onCategoryChange,
  onClearAll,
}) {
  return (
    <Card
      as="aside"
      variant="default"
      aria-label="Filter destinations"
      className="lg:col-span-3 p-gutter-lg flex flex-col gap-gutter-lg"
    >
      <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
        <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
          Filters
        </h2>
        <button
          id="clear-all-filters-btn"
          type="button"
          onClick={onClearAll}
          className="font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <Search
        variant="sidebar"
        inputId="sidebar-search"
        label="Search by name"
        value={search}
        onChange={onSearchChange}
        placeholder="e.g. Karnak, Siwa..."
      />

      <div className="flex flex-col gap-gutter-xs">
        <label
          htmlFor="city-filter"
          className="font-label text-label-md text-on-surface dark:text-dark-on-surface"
        >
          Location / City
        </label>
        <select
          id="city-filter"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          className="w-full py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
        >
          <option value="All">All Cities in Egypt</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="flex flex-col gap-gutter-sm">
        <legend className="font-label text-label-md text-on-surface dark:text-dark-on-surface mb-gutter-xs">
          Category
        </legend>
        <label className="flex items-center gap-gutter-sm cursor-pointer">
          <input
            type="radio"
            name="category-radio"
            value="All"
            checked={category === 'All'}
            onChange={() => onCategoryChange('All')}
            className="accent-primary dark:accent-dark-primary border-outline dark:border-dark-outline w-4 h-4"
          />
          <span className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
            All Categories
          </span>
        </label>
        {CATEGORIES.map((cat) => (
          <label key={cat.name} className="flex items-center gap-gutter-sm cursor-pointer">
            <input
              type="radio"
              name="category-radio"
              value={cat.name}
              checked={category === cat.name}
              onChange={() => onCategoryChange(cat.name)}
              className="accent-primary dark:accent-dark-primary border-outline dark:border-dark-outline w-4 h-4"
            />
            <span className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
              {cat.name}
            </span>
          </label>
        ))}
      </fieldset>
    </Card>
  );
}
