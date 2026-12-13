import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ContactForm } from './ContactForm';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

const SUPPORT_EMAIL = 'contact@ahmedhamid.tech';

const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const CHANNEL =
  'p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm';
const CHANNEL_ICON =
  'w-10 h-10 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center shrink-0';

export default function Contact({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const navigate = useNavigate();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <Navbar
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="bg-primary dark:bg-dark-surface-container-lowest text-on-primary dark:text-dark-on-surface">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-section-sm lg:py-section-lg flex flex-col items-center text-center gap-gutter-sm">
            <span className="hidden md:inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-secondary dark:bg-dark-secondary text-on-secondary dark:text-dark-on-secondary font-label text-label-md">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                support_agent
              </span>
              Guider Support
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-balance">
              How Can We Help You?
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-on-primary/90 dark:text-dark-on-surface-variant text-pretty">
              Have a question or need assistance? Send us a message and our team will get back to you.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-4 order-2 lg:order-1 flex flex-col gap-gutter-lg">
            <Card as="div" className="hidden md:flex p-gutter-lg flex-col gap-gutter-md">
              <div>
                <h2 className={`${HEADING} text-headline-sm`}>Contact Channels</h2>
                <p className={`font-body text-body-md ${MUTED} mt-1`}>
                  Reach our support team directly or connect through our official channels.
                </p>
              </div>

              <div className={`${CHANNEL} justify-between`}>
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className={CHANNEL_ICON}>
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      mail
                    </span>
                  </span>
                  <div className="min-w-0">
                    <span className={`block font-label text-label-md ${MUTED}`}>Official Email</span>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="block font-body text-body-md text-on-surface dark:text-dark-on-surface hover:text-secondary dark:hover:text-dark-secondary truncate"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  aria-label={copiedEmail ? 'Email copied' : 'Copy email'}
                >
                  <span
                    className={`material-symbols-outlined text-body-lg ${copiedEmail ? 'text-success dark:text-dark-success' : ''}`}
                    aria-hidden="true"
                  >
                    {copiedEmail ? 'check' : 'content_copy'}
                  </span>
                </Button>
              </div>

              <a
                href="#footer"
                className={`${CHANNEL} hover:border-secondary dark:hover:border-dark-secondary transition-colors duration-state-change`}
              >
                <span className={CHANNEL_ICON}>
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    public
                  </span>
                </span>
                <div>
                  <span className={`block font-label text-label-md ${MUTED}`}>Social Channels</span>
                  <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
                    Available via footer links
                  </p>
                </div>
              </a>
            </Card>

            <Card as="div" className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className={`${HEADING} text-title-md`}>Looking for quick answers?</h2>
              <p className={`hidden md:block font-body text-body-md ${MUTED}`}>
                Browse our Frequently Asked Questions about booking requests, AI trip planning, and tour guides.
              </p>
              <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/faqs')}>
                Browse FAQs
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </Button>
            </Card>
          </aside>

          {/* Form */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} onNotify={onNotify} />
    </>
  );
}
