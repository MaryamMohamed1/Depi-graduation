const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

// Anchor target for the header's "Contact Guide" button. Kept separate from the booking request.
export function TourGuideContactSection({ guide }) {
  const phoneHref = `tel:${guide.phone.replace(/[^\d+]/g, '')}`;
  const emailHref = `mailto:${guide.email}?subject=${encodeURIComponent(`Tour inquiry for ${guide.name}`)}&body=${encodeURIComponent(`Hello ${guide.name},\n\nI would like to ask about a private tour.\n\nThank you.`)}`;

  return (
    <section id="contact-guide-section" className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md scroll-mt-24`}>
      <div>
        <h2 className={`${HEADING} text-headline-sm`}>Contact Guide</h2>
        <p className={`font-body text-body-md ${MUTED}`}>Have a quick question before requesting a booking? Reach {guide.name.split(' ')[0]} directly.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <a
          href={emailHref}
          aria-label={`Email ${guide.name}`}
          className="p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm min-w-0 hover:border-secondary dark:hover:border-dark-secondary transition-colors"
        >
          <span className="material-symbols-outlined text-headline-sm text-secondary dark:text-dark-secondary" aria-hidden="true">mail</span>
          <div className="min-w-0">
            <span className={`font-label text-label-md ${MUTED}`}>Email</span>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface break-all">{guide.email}</p>
          </div>
        </a>
        <a
          href={phoneHref}
          aria-label={`Call ${guide.name}`}
          className="p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm hover:border-secondary dark:hover:border-dark-secondary transition-colors"
        >
          <span className="material-symbols-outlined text-headline-sm text-secondary dark:text-dark-secondary" aria-hidden="true">call</span>
          <div>
            <span className={`font-label text-label-md ${MUTED}`}>Phone</span>
            <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">{guide.phone}</p>
          </div>
        </a>
      </div>
    </section>
  );
}

export default TourGuideContactSection;
