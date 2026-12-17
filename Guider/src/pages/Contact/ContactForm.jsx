import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const SUBJECTS = [
  'General Inquiry',
  'Technical Support',
  'Booking Inquiry',
  'Tour Guides',
  'AI Trip Planner',
  'Hidden Gems & Contributions',
  'Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const LABEL = 'font-label text-label-md text-on-surface dark:text-dark-on-surface';
const DIVIDER = 'border-outline-variant dark:border-dark-outline-variant';

const inputClass = (hasError) =>
  `w-full py-2.5 px-3 rounded border bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-1 transition-colors duration-state-change ${
    hasError
      ? 'border-error dark:border-dark-error focus:ring-error dark:focus:ring-dark-error'
      : 'border-outline-variant dark:border-dark-outline-variant focus:border-secondary dark:focus:border-dark-secondary focus:ring-secondary dark:focus:ring-dark-secondary'
  }`;

function Field({ id, label, error, className = '', children }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className={LABEL}>
        {label} <span className="text-error dark:text-dark-error">*</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-gutter-xs font-body text-body-sm text-error dark:text-dark-error">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            error
          </span>
          {error}
        </p>
      )}
    </div>
  );
}

function ReviewItem({ label, children, wide = false }) {
  return (
    <div className={wide ? 'md:col-span-2' : ''}>
      <dt className={`font-label text-label-md ${MUTED}`}>{label}</dt>
      <dd className="font-body text-body-md text-on-surface dark:text-dark-on-surface mt-0.5 whitespace-pre-wrap wrap-break-words">
        {children}
      </dd>
    </div>
  );
}

export function ContactForm({ user }) {
  const navigate = useNavigate();
  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const clearError = (key) => {
    if (errors[key]) setErrors((p) => ({ ...p, [key]: '' }));
  };

  const errorProps = (key) => ({
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `cu-${key}-error` : undefined,
  });

  const handlePrefill = () => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
    setErrors((prev) => ({ ...prev, name: '', email: '' }));
  };

  const handleReview = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please add your name so we know how to address you.';
    if (!EMAIL_REGEX.test(email.trim())) nextErrors.email = 'Please enter a valid email, such as name@example.com.';
    if (!subject) nextErrors.subject = 'Please choose the topic that best matches your message.';
    if (!message.trim()) nextErrors.message = 'Tell us a little about how we can help.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStep('review');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setStep('form');
  };

  if (step === 'review') {
    return (
      <Card as="div" className="p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
        <div>
          <h2 className={`${HEADING} text-headline-sm lg:text-headline-md`}>Review Your Message</h2>
          <p className={`font-body text-body-md ${MUTED} mt-1`}>
            Confirm your details below before sending to the Guider team.
          </p>
        </div>

        <dl className={`grid grid-cols-1 md:grid-cols-2 gap-gutter-md py-gutter-md border-y ${DIVIDER}`}>
          <ReviewItem label="Full Name">{name.trim()}</ReviewItem>
          <ReviewItem label="Email Address">{email.trim()}</ReviewItem>
          <ReviewItem label="Subject" wide>{subject}</ReviewItem>
          <ReviewItem label="Message" wide>{message.trim()}</ReviewItem>
        </dl>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <Button variant="outline" size="lg" onClick={() => setStep('form')}>
            Edit Information
          </Button>
          <Button size="lg" onClick={() => setStep('success')}>
            Submit Message
          </Button>
        </div>
      </Card>
    );
  }

  if (step === 'success') {
    return (
      <Card as="div" className="px-gutter-lg py-section-sm shadow-sm text-center flex flex-col items-center gap-gutter-lg">
        <div className="w-16 h-16 rounded-full bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
            check_circle
          </span>
        </div>
        <div className="max-w-md flex flex-col gap-gutter-xs">
          <h2 className={`${HEADING} text-headline-md lg:text-headline-lg`}>Your Message Has Been Sent!</h2>
          <p className={`font-body text-body-md lg:text-body-lg ${MUTED}`}>
            Thank you for contacting Guider. We&apos;ve received your message and our team will get back to you as soon as possible.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <Button size="lg" onClick={() => navigate('/home')}>
            Back to Home
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate('/faqs')}>
            Browse FAQs
          </Button>
          <Button variant="ghost" size="lg" onClick={handleReset}>
            Send Another Message
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card
      as="form"
      noValidate
      onSubmit={handleReview}
      className="p-gutter-md md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md md:gap-gutter-lg"
    >
      <div className={`flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b ${DIVIDER}`}>
        <div>
          <h2 className={`${HEADING} text-title-md md:text-headline-md`}>Send Us a Message</h2>
          <p className={`hidden md:block font-body text-body-md ${MUTED} mt-0.5`}>
            No account required. Fields marked with * are required.
          </p>
        </div>
        {user && (
          <Button variant="ghost" size="sm" onClick={handlePrefill}>
            Use my account details
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <Field id="cu-name" label="Full Name" error={errors.name}>
          <input
            id="cu-name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError('name');
            }}
            {...errorProps('name')}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field id="cu-email" label="Email Address" error={errors.email}>
          <input
            id="cu-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            {...errorProps('email')}
            className={inputClass(errors.email)}
          />
        </Field>
      </div>

      <Field id="cu-subject" label="Subject" error={errors.subject}>
        <select
          id="cu-subject"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            clearError('subject');
          }}
          {...errorProps('subject')}
          className={inputClass(errors.subject)}
        >
          <option value="">Select a topic...</option>
          {SUBJECTS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </Field>

      <Field id="cu-message" label="Message" error={errors.message}>
        <textarea
          id="cu-message"
          rows={5}
          placeholder="Tell us how we can help..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError('message');
          }}
          {...errorProps('message')}
          className={`${inputClass(errors.message)} resize-y`}
        />
      </Field>

      <div className="flex justify-end pt-gutter-xs">
        <Button type="submit" size="lg" className="w-full md:w-auto">
          <span className="hidden md:inline">Review Message</span>
          <span className="md:hidden">Review &amp; Submit</span>
        </Button>
      </div>
    </Card>
  );
}
