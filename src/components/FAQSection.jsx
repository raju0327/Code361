import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, MessageSquare, PhoneCall } from 'lucide-react';

export default function FAQSection({ faqList = [], onOpenConsultModal, darkMode }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Placement & Outcomes', 'Admissions & Eligibility', 'Campus & Formats', 'Curriculum & Tech', 'Fees & Financing'];

  const filteredFaqs = faqList.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section id="faq" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Common Inquiries
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Frequently Asked Questions
          </h2>
          <p className={`mt-3 text-sm sm:text-base font-normal ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Everything you need to know about our guaranteed placement terms, TIDEL Park campus, No-Cost EMI options, and prerequisites.
          </p>

          {/* Search Box */}
          <div className="relative max-w-md mx-auto mt-6">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (EMI, non-IT, placement, TIDEL park)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-11 pr-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium outline-none border transition-all ${
                darkMode 
                  ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500 focus:border-rose-500' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-rose-500'
              }`}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-rose-600 text-white shadow-md'
                    : darkMode
                      ? 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                      : 'bg-slate-100 text-slate-600 border border-slate-200 hover:text-slate-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? darkMode
                      ? 'bg-slate-900/90 border-rose-500/30'
                      : 'bg-white border-rose-200 shadow-md'
                    : darkMode
                      ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded">
                      {faq.category}
                    </span>
                    <h3 className={`text-sm sm:text-base font-bold ${
                      isOpen ? 'text-rose-500' : darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 text-slate-400 ${
                    isOpen ? 'rotate-180 text-rose-500' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className={`px-5 pb-5 pt-1 text-xs sm:text-sm leading-relaxed border-t border-slate-800/20 ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Banner */}
        <div className={`mt-12 p-6 rounded-3xl border text-center flex flex-col sm:flex-row items-center justify-between gap-4 ${
          darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="text-left">
            <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Have questions specific to your background or experience?
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Our career mentors are available 7 days a week to review your resume.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+919361706152"
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-xs font-bold hover:bg-slate-800 text-white flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
              <span>+91 93617 06152</span>
            </a>
            <button
              onClick={onOpenConsultModal}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/30 whitespace-nowrap"
            >
              Ask an Expert
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
