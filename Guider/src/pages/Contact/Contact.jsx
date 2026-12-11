import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Headset,
  Mail,
} from "lucide-react";
import { ContactForm } from "./ContactForm";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const FAQS = [
  {
    q: "How soon do local tour guides respond to a booking request?",
    a: "Most certified guides confirm availability within 12 hours. For trips starting within 48 hours, our support desk can suggest an equally rated local guide.",
  },
  {
    q: "How does the AI Trip Planner personalize itineraries?",
    a: "It combines walking times, venue opening hours, and curated local recommendations to build balanced day-by-day plans.",
  },
  {
    q: "Do I need a Guider account to contact support?",
    a: "No account is required. You can send an inquiry as a guest or use your logged-in profile to prefill your contact details.",
  },
];

export default function Contact() {
  const [activeView, setActiveView] = useState("contact");
  const [loggedIn, setLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("contact@ahmedhamid.tech");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        {/* Hero */}
        <section className="bg-primary text-on-primary">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 flex flex-col items-center text-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-on-secondary font-label text-[12px] font-semibold">
              <Headset className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {activeView === "faqs" ? "Help Center" : "Guider Support"}
              </span>
            </span>
            <h1 className="font-headline text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.015em] text-balance">
              {activeView === "faqs"
                ? "Frequently Asked Questions"
                : "How Can We Help You?"}
            </h1>
            <p className="hidden md:block font-body text-[16px] text-on-primary/90 max-w-2xl">
              {activeView === "faqs"
                ? "Quick answers about booking requests, AI trip planning, and local tour guides."
                : "Have a question or need assistance? We're here to help. Send us a message and our team will get back to you."}
            </p>
            <p className="md:hidden font-body text-[14px] text-on-primary/90">
              {activeView === "faqs"
                ? "Quick answers about bookings and guides."
                : "Send us a message and our team will get back to you."}
            </p>
          </div>
        </section>

        {activeView === "contact" ? (
          <section className="max-w-7xl mx-auto w-full px-4 md:px-8 py-6 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Sidebar */}
            <aside className="lg:col-span-4 order-2 lg:order-1 flex flex-col gap-6">
              <div className="hidden md:flex bg-surface-container-lowest border border-outline-variant rounded-[16px] p-6 flex-col gap-4">
                <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                  Contact Channels
                </h2>
                <p className="font-body text-[14px] text-on-surface-variant">
                  Reach our support team directly or connect through our
                  official channels.
                </p>

                <div className="p-4 rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-label text-[12px] font-semibold text-on-surface-variant">
                        Official Email
                      </span>
                      <a
                        href="mailto:contact@ahmedhamid.tech"
                        className="block font-body text-[14px] text-on-surface hover:text-secondary truncate"
                      >
                        contact@ahmedhamid.tech
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    className="p-1.5 rounded-[6px] border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check
                        className="w-4 h-4 text-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <a
                  href="#footer"
                  className="p-4 rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center gap-3 hover:border-secondary/60 transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-label text-[12px] font-semibold text-on-surface-variant">
                      Social Channels
                    </span>
                    <p className="font-body text-[14px] text-on-surface">
                      Available via footer links
                    </p>
                  </div>
                </a>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant rounded-[16px] p-4 md:p-6 flex flex-col gap-2">
                <h2 className="font-headline text-[16px] font-semibold text-on-surface">
                  Looking for quick answers?
                </h2>
                <p className="hidden md:block font-body text-[14px] text-on-surface-variant">
                  Browse our Frequently Asked Questions about booking requests,
                  AI trip planning, and tour guides.
                </p>
                <button
                  type="button"
                  onClick={() => handleNavClick("FAQs")}
                  className="mt-1 md:mt-2 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[8px] border border-primary bg-surface-container-lowest text-primary font-label text-[14px] font-semibold hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                >
                  <span>Browse FAQs</span>
                  <ArrowRight
                    className="hidden md:inline w-4 h-4"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              <ContactForm />
            </div>
          </section>
        ) : (
          <section className="max-w-3xl mx-auto w-full px-4 md:px-8 py-8 md:py-12 flex flex-col gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-[16px] divide-y divide-outline-variant">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="p-5 md:p-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-headline text-[16px] font-semibold text-on-surface">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 font-body text-[14px] leading-[22px] text-on-surface-variant">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handleNavClick("Contact Us")}
                className="px-6 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-on-primary-container cursor-pointer"
              >
                Back to Contact Us
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
