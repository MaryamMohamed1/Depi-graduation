import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export function FAQsSupportCallout() {
  const navigate = useNavigate();
  return (
    <section className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
      <div>
        <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Still need help?</h2>
        <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">Our support team is ready to assist with any question.</p>
      </div>
      <Button size="lg" onClick={() => navigate('/contact-support')}>Contact Us</Button>
    </section>
  );
}

export default FAQsSupportCallout;
