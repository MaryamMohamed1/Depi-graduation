import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export function AboutContributeSection({ onNotify }) {
  const navigate = useNavigate();
  return (
    <section aria-labelledby="about-contribute-heading" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl pb-gutter-lg lg:pb-section-sm">
      <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
        <div>
          <h2 id="about-contribute-heading" className="font-headline text-headline-sm lg:text-headline-md text-on-surface dark:text-dark-on-surface">
            Have questions or want to contribute?
          </h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Browse common answers, message our team, or recommend an authentic Egyptian gem.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-gutter-sm">
          <Button variant="outline" size="lg" onClick={() => navigate('/faqs')}>Read FAQs</Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => onNotify?.('Hidden gem submissions are coming soon')}
          >
            Share a Hidden Gem
          </Button>
          <Button size="lg" onClick={() => navigate('/contact-support')}>Contact Us</Button>
        </div>
      </div>
    </section>
  );
}

export default AboutContributeSection;
