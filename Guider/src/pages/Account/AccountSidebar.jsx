const ITEMS = [
  { id: 'overview', label: 'Overview', icon: 'dashboard' },
  { id: 'trips', label: 'My Trips', icon: 'luggage' },
  { id: 'ai-trips', label: 'Saved AI Trips', icon: 'bookmark' },
  { id: 'wishlist', label: 'Wishlist', icon: 'favorite' },
  { id: 'requests', label: 'My Booking Requests', icon: 'event_note' },
  { id: 'contributions', label: 'My Contributions', icon: 'auto_awesome' },
  { id: 'profile', label: 'My Profile', icon: 'person' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export function AccountSidebar({ user, active, onSelect, onLogout }) {
  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return (
    <aside aria-label="Account navigation" className="lg:w-72 lg:shrink-0 flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md">
        <div className="w-12 h-12 rounded-full bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary flex items-center justify-center font-headline text-title-md shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface truncate">{user.name}</h2>
          <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant truncate">{user.email}</p>
        </div>
      </div>

      {/* Grid on mobile, stacked list on desktop */}
      <nav className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-gutter-xs bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-xs">
        {ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
              className={`min-w-0 w-full flex items-center gap-gutter-sm px-gutter-sm sm:px-gutter-md py-2.5 rounded-md font-label text-label-lg text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary'
                  : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">{item.icon}</span>
              <span className="min-w-0 whitespace-normal wrap-break-words">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className="flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md font-label text-label-lg text-error dark:text-dark-error hover:bg-error-container/40 dark:hover:bg-dark-error-container/40 cursor-pointer self-start lg:self-auto"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>
        <span>Logout</span>
      </button>
    </aside>
  );
}

export default AccountSidebar;
