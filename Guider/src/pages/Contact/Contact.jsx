import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Copy, Globe, Headset, Mail } from "lucide-react";
import { ContactForm } from "./ContactForm";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const SUPPORT_EMAIL = "contact@ahmedhamid.tech";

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
        activePage="contact"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="bg-primary dark:bg-dark-surface-container-lowest text-on-primary dark:text-dark-on-surface transition-colors duration-state-change">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-section-sm md:py-section-lg flex flex-col items-center text-center gap-gutter-sm">
            <span className="hidden md:inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-secondary dark:bg-dark-secondary text-on-secondary dark:text-dark-on-secondary font-label text-label-md">
              <Headset className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Guider Support</span>
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-balance">
              How Can We Help You?
            </h1>
            <p className="hidden md:block font-body text-body-lg text-on-primary/90 dark:text-dark-on-surface-variant max-w-2xl">
              Have a question or need assistance? We're here to help. Send us a message and our team will get back to you.
            </p>
            <p className="md:hidden font-body text-body-md text-on-primary/90 dark:text-dark-on-surface-variant">
              Send us a message and our team will get back to you.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-6 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-4 order-2 lg:order-1 flex flex-col gap-6">
            <div className="hidden md:flex bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex-col gap-gutter-md transition-colors duration-state-change">
              <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Contact Channels</h2>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                Reach our support team directly or connect through our official channels.
              </p>

              <div className="p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="w-10 h-10 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Official Email</span>
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="block font-body text-body-md text-on-surface dark:text-dark-on-surface hover:text-secondary dark:hover:text-dark-secondary truncate">
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email"
                  className="p-1.5 rounded-sm border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary transition-colors duration-state-change cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Social Channels</span>
                  <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">Available via footer links</p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-sm transition-colors duration-state-change">
              <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">Looking for quick answers?</h2>
              <p className="hidden md:block font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                Browse our Frequently Asked Questions about booking requests, AI trip planning, and tour guides.
              </p>
              <button
                type="button"
                onClick={() => navigate("/faqs")}
                className="mt-1 md:mt-2 w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-primary dark:border-dark-primary bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-primary dark:text-dark-primary font-label text-label-lg hover:bg-primary dark:hover:bg-dark-primary hover:text-on-primary dark:hover:text-dark-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary transition-colors duration-state-change cursor-pointer"
              >
                <span>Browse FAQs</span>
                <ArrowRight className="hidden md:inline w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <ContactForm user={user} />
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate("explore")} onNotify={onNotify} />
    </>
  );
}
