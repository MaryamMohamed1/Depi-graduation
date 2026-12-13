import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ITEM =
  'group bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const LINK =
  'font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-brand-sky underline underline-offset-2 cursor-pointer';
const BTN =
  'px-3 py-1 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low font-label text-label-md text-on-surface dark:text-dark-on-surface hover:bg-surface-container-low dark:hover:bg-dark-surface-container cursor-pointer';

function FAQItem({ faq, defaultOpen }) {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState(null); // 'yes' | 'no' | null

  return (
    <details open={defaultOpen || undefined} className={ITEM}>
      <summary className="flex items-center justify-between gap-gutter-md px-gutter-md lg:px-gutter-lg py-gutter-md cursor-pointer list-none font-headline text-title-md text-on-surface dark:text-dark-on-surface">
        <span>{faq.question}</span>
        <span className="material-symbols-outlined text-on-surface-variant dark:text-dark-on-surface-variant transition-transform group-open:rotate-180 shrink-0" aria-hidden="true">
          expand_more
        </span>
      </summary>

      <div className="px-gutter-md lg:px-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">{faq.answer}</p>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
          <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Was this answer helpful?</span>
          <button type="button" onClick={() => setFeedback('yes')} className={BTN}>Yes</button>
          <button type="button" onClick={() => setFeedback('no')} className={BTN}>No</button>
          {feedback === 'yes' && (
            <span role="status" className="font-label text-label-md text-success dark:text-dark-success">Thanks for your feedback!</span>
          )}
          {feedback === 'no' && (
            <button type="button" onClick={() => navigate('/contact-support')} className={LINK}>Contact Support</button>
          )}
        </div>
      </div>
    </details>
  );
}

export function FAQsAccordion({ faqs }) {
  return (
    <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
      {faqs.map((faq, idx) => (
        <FAQItem key={faq.id} faq={faq} defaultOpen={idx === 0} />
      ))}
    </div>
  );
}

export default FAQsAccordion;
