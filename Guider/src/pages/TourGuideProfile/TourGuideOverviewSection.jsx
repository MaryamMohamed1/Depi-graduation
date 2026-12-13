const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const DT = `font-label text-label-md ${MUTED}`;
const DD = 'font-body text-body-md text-on-surface dark:text-dark-on-surface mt-1';
const CHIP = 'px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-on-surface dark:text-dark-on-surface';
const CHIP_ACCENT = 'px-3 py-1.5 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md';

// Everything above the contact section. Optional fields are hidden when a guide doesn't have them.
export function TourGuideOverviewSection({ guide }) {
  const languageLabels = guide.fluentLanguages ?? guide.languages;

  return (
    <>
      <section className={`${PANEL} p-gutter-md lg:p-gutter-lg`}>
        <h2 className={`${HEADING} text-headline-sm mb-gutter-md`}>Guide Overview</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <div><dt className={DT}>Full Name</dt><dd className={DD}>{guide.name}</dd></div>
          <div><dt className={DT}>Location</dt><dd className={DD}>{guide.city}, Egypt</dd></div>
          {guide.yearsExperience && (
            <div><dt className={DT}>Experience</dt><dd className={`${DD} tabular-nums`}>{guide.yearsExperience} Years</dd></div>
          )}
        </dl>
      </section>

      <section className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
        <h2 className={`${HEADING} text-title-md lg:text-headline-md`}>About Your Guide</h2>
        <p className={`font-body text-body-md lg:text-body-lg ${MUTED} text-pretty`}>{guide.longBio ?? guide.bio}</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
        <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
          <h2 className={`${HEADING} text-headline-sm`}>Languages Spoken</h2>
          <div className="flex flex-wrap gap-gutter-xs">
            {languageLabels.map((lang) => <span key={lang} className={CHIP_ACCENT}>{lang}</span>)}
          </div>
        </div>
        <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
          <h2 className={`${HEADING} text-headline-sm`}>Specializations</h2>
          <div className="flex flex-wrap gap-gutter-xs">
            {guide.specializations.map((s) => <span key={s} className={CHIP}>{s}</span>)}
          </div>
        </div>
      </section>

      {guide.timeline?.length > 0 && (
        <section className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md`}>
          <h2 className={`${HEADING} text-headline-sm`}>Professional Experience</h2>
          <div className="flex flex-col gap-gutter-md">
            {guide.timeline.map((job) => (
              <div key={job.period + job.role} className="pb-gutter-sm border-b last:border-b-0 border-outline-variant dark:border-dark-outline-variant">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{job.period}</span>
                <h3 className={`${HEADING} text-title-md`}>{job.role}</h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default TourGuideOverviewSection;
