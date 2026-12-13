import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export function FAQsNoResults({ onClear }) {
  const navigate = useNavigate();
  return (
    <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-section-sm text-center flex flex-col items-center gap-gutter-md">
      <span className="material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary" aria-hidden="true">help_outline</span>
      <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">No Results Found</h2>
      <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
        We couldn&apos;t find an answer matching your search. Try different keywords or contact our team.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
        <Button size="lg" onClick={onClear}>Clear Search</Button>
        <Button variant="outline" size="lg" onClick={() => navigate('/contact-support')}>Contact Us</Button>
      </div>
    </div>
  );
}

export default FAQsNoResults;
