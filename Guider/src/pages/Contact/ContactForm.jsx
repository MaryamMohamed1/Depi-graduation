import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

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

export function ContactForm() {
  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const handlePrefill = () => {
    // TODO: Replace with actual logged-in user data when available
    setName('Nadia El-Masry');
    setEmail('nadia.elmasry@example.com');
    setErrors((prev) => ({ ...prev, name: '', email: '' }));
  };

  const handleReview = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!subject) nextErrors.subject = 'Please select a subject.';
    if (!message.trim()) nextErrors.message = 'Please enter your message before continuing.';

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

  const inputClass = (hasError) =>
    `w-full px-3.5 py-2.5 rounded-[8px] border bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-outline dark:placeholder:text-dark-outline focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? 'border-error dark:border-dark-error focus:border-error dark:focus:border-dark-error focus:ring-error/20 dark:focus:ring-dark-error/20'
        : 'border-outline-variant dark:border-dark-outline-variant focus:border-secondary dark:focus:border-dark-secondary focus:ring-secondary/20 dark:focus:ring-dark-secondary/20'
    }`;

  if (step === 'review') {
    return (
      <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-[16px] p-5 md:p-8 shadow-sm flex flex-col gap-6">
        <div>
          <h2 className="font-headline text-[20px] md:text-[24px] font-semibold text-on-surface dark:text-dark-on-surface">
            Review Your Message
          </h2>
          <p className="font-body text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Confirm your details below before sending to the Guider team.
          </p>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-y border-outline-variant dark:border-dark-outline-variant">
          <div>
            <dt className="font-label text-[12px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant">Full Name</dt>
            <dd className="font-body text-[14px] text-on-surface dark:text-dark-on-surface mt-0.5">{name.trim()}</dd>
          </div>
          <div>
            <dt className="font-label text-[12px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant">Email Address</dt>
            <dd className="font-body text-[14px] text-on-surface dark:text-dark-on-surface mt-0.5">{email.trim()}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="font-label text-[12px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant">Subject</dt>
            <dd className="font-body text-[14px] text-on-surface dark:text-dark-on-surface mt-0.5">{subject}</dd>
          </div>
          <div className="md:col-span-2">
            <dt className="font-label text-[12px] font-semibold text-on-surface-variant dark:text-dark-on-surface-variant">Message</dt>
            <dd className="font-body text-[14px] text-on-surface dark:text-dark-on-surface mt-0.5 whitespace-pre-wrap break-words">
              {message.trim()}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep('form')}
            className="px-6 py-2.5 rounded-[8px] border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer"
          >
            Edit Information
          </button>
          <button
            type="button"
            onClick={() => setStep('success')}
            className="px-8 py-2.5 rounded-[8px] bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container dark:hover:bg-brand-azure cursor-pointer"
          >
            Submit Message
          </button>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-[16px] px-6 py-12 text-center flex flex-col items-center gap-6 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="max-w-md flex flex-col gap-1.5">
          <h2 className="font-headline text-[24px] md:text-[32px] font-bold text-on-surface dark:text-dark-on-surface">
            Your Message Has Been Sent!
          </h2>
          <p className="font-body text-[15px] md:text-[16px] text-on-surface-variant dark:text-dark-on-surface-variant">
            Thank you for contacting Guider. We&apos;ve received your message and our team will get back to you as soon as possible.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <NavLink
            className="px-6 py-2.5 rounded-[8px] bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container dark:hover:bg-brand-azure cursor-pointer"
            to="/"
          >
            Back to Home
          </NavLink>
          <NavLink
            className="px-6 py-2.5 rounded-[8px] border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer"
            to="/faqs"
          >
            Browse FAQs
          </NavLink>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleReview}
      className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-[16px] p-4 md:p-8 shadow-sm flex flex-col gap-4 md:gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 md:pb-4 border-b border-outline-variant dark:border-dark-outline-variant">
        <div>
          <h2 className="font-headline text-[16px] md:text-[24px] font-semibold text-on-surface dark:text-dark-on-surface">
            Send Us a Message
          </h2>
          <p className="hidden md:block font-body text-[14px] text-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            No account required. Fields marked with * are required.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrefill}
          className="font-label text-[12px] font-semibold text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-brand-sky cursor-pointer whitespace-nowrap"
        >
          Prefill as Logged-in User
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cu-name" className="font-label text-[12px] font-semibold text-on-surface dark:text-dark-on-surface">
            Full Name <span className="text-error dark:text-dark-error">*</span>
          </label>
          <input
            id="cu-name"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: '' }));
            }}
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p className="flex items-center gap-1 text-[12px] text-error dark:text-dark-error">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="cu-email" className="font-label text-[12px] font-semibold text-on-surface dark:text-dark-on-surface">
            Email Address <span className="text-error dark:text-dark-error">*</span>
          </label>
          <input
            id="cu-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
            }}
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p className="flex items-center gap-1 text-[12px] text-error dark:text-dark-error">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cu-subject" className="font-label text-[12px] font-semibold text-on-surface dark:text-dark-on-surface">
          Subject <span className="text-error dark:text-dark-error">*</span>
        </label>
        <select
          id="cu-subject"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((p) => ({ ...p, subject: '' }));
          }}
          className={inputClass(errors.subject)}
        >
          <option value="">Select a topic...</option>
          {SUBJECTS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p className="flex items-center gap-1 text-[12px] text-error dark:text-dark-error">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.subject}</span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="cu-message" className="font-label text-[12px] font-semibold text-on-surface dark:text-dark-on-surface">
          Message <span className="text-error dark:text-dark-error">*</span>
        </label>
        <textarea
          id="cu-message"
          rows={5}
          placeholder="Tell us how we can help..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: '' }));
          }}
          className={`${inputClass(errors.message)} resize-y`}
        />
        {errors.message && (
          <p className="flex items-center gap-1 text-[12px] text-error dark:text-dark-error">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          className="w-full md:w-auto px-8 py-3 rounded-[8px] bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container dark:hover:bg-brand-azure transition-colors cursor-pointer"
        >
          <span className="hidden md:inline">Review Message</span>
          <span className="md:hidden">Review &amp; Submit</span>
        </button>
      </div>
    </form>
  );
}