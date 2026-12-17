import { useMemo, useState } from 'react';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { FAQS, FAQ_CATEGORIES } from '../../data/guiderData';
import { FAQsHeroSection } from './FAQsHeroSection';
import { FAQsCategoryChips } from './FAQsCategoryChips';
import { FAQsAccordion } from './FAQsAccordion';
import { FAQsNoResults } from './FAQsNoResults';
import { FAQsSupportCallout } from './FAQsSupportCallout';

export function AllFAQs({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter(
      (f) =>
        (category === 'All' || f.category === category) &&
        (!q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
    );
  }, [search, category]);

  const clearAll = () => {
    setSearch('');
    setCategory('All');
  };

  return (
    <>
      <Navbar
        activePage="faqs"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1">
        <FAQsHeroSection search={search} onSearchChange={setSearch} onClear={() => setSearch('')} />

        <section id="faq-results" className="max-w-3xl mx-auto w-full px-4 sm:px-6 py-gutter-lg lg:py-section-sm flex flex-col gap-gutter-lg">
          <FAQsCategoryChips categories={FAQ_CATEGORIES} selected={category} onSelect={setCategory} />

          {results.length > 0 ? (
            <FAQsAccordion faqs={results} />
          ) : (
            <FAQsNoResults onClear={clearAll} />
          )}

          <FAQsSupportCallout />
        </section>
      </main>

      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
    </>
  );
}

export default AllFAQs;
