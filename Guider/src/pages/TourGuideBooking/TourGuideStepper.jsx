const STEPS = [
  { n: 1, label: 'Guide Request Details' },
  { n: 2, label: 'Review Summary' },
  { n: 3, label: 'Request Submitted' },
];

export function TourGuideStepper({ current, canGoTo, onGoTo }) {
  return (
    <ol className="flex items-center justify-center gap-gutter-sm sm:gap-gutter-lg">
      {STEPS.map((s, i) => {
        const active = current === s.n;
        const enabled = canGoTo(s.n);
        return (
          <li key={s.n} className="flex items-center gap-gutter-sm sm:gap-gutter-lg">
            <button
              type="button"
              disabled={!enabled}
              aria-current={active ? 'step' : undefined}
              onClick={() => onGoTo(s.n)}
              className={`flex items-center gap-2 font-label text-label-lg disabled:cursor-not-allowed ${
                active || (enabled && s.n < current)
                  ? 'text-primary dark:text-brand-sky'
                  : 'text-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-label-md ${
                  active
                    ? 'bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary'
                    : 'bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {s.n}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < STEPS.length - 1 && (
              <span className="w-8 sm:w-12 h-px bg-outline-variant dark:bg-dark-outline-variant" aria-hidden="true" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default TourGuideStepper;
