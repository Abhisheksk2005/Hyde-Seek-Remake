/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, Search, XCircle } from 'lucide-react';

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>('f1'); // Keep first open by default

  const categories = ['all', 'general', 'fees', 'daily', 'safety'];

  const filteredFaqs = FAQS.filter((faq) => {
    // 1. Category check
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    // 2. Keyword check
    const matchesKeyword = searchQuery.trim() === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesKeyword;
  });

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Desk */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#065f46] bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-emerald-200">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-3">
            Common Questions
          </h2>
          <p className="text-xs sm:text-sm text-emerald-900/70 leading-relaxed font-sans font-medium">
            Have questions about 1,140 Hours funding, settling-in sessions, or local safety protocols? Browse our topics below or call us directly.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative max-w-lg mx-auto mb-8">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-emerald-700/50">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Search FAQs (e.g. food, funding, safety, apps)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-amber-50/15 border border-gray-250 border-gray-200 hover:border-gray-300 focus:border-emerald-700 rounded-2xl pl-11 pr-10 py-3.5 text-xs font-semibold text-emerald-900 placeholder-emerald-900/40 focus:outline-none transition-all shadow-sm"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center text-emerald-800/40 hover:text-emerald-900 cursor-pointer"
            >
              <XCircle size={15} />
            </button>
          )}
        </div>

        {/* Category segment selectors */}
        <div className="flex overflow-x-auto sm:flex-wrap justify-start sm:justify-center items-center gap-1.5 mb-10 border-b border-gray-100 pb-6 scrollbar-none snap-x w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedId(null); // Close active if context shifts
              }}
              className={`flex-shrink-0 snap-start py-2 px-4.5 text-xs font-bold rounded-full transition-all cursor-pointer capitalize ${
                activeCategory === cat
                  ? 'bg-emerald-800 text-amber-50 shadow-sm'
                  : 'text-emerald-900/70 hover:text-emerald-950 hover:bg-emerald-50'
              }`}
            >
              {cat === 'all' ? 'View All FAQs' : `${cat} info`}
            </button>
          ))}
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = expandedId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-300 ${
                    isOpen 
                      ? 'bg-amber-50/25 border-emerald-900/10 shadow-md' 
                      : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'
                  }`}
                >
                  {/* Trigger head button */}
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full flex justify-between items-center text-left p-5 text-emerald-950 font-bold font-sans text-sm sm:text-base cursor-pointer hover:text-emerald-800 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <span className={`text-emerald-700 flex-shrink-0 ml-4 p-1 rounded-full bg-emerald-50 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown size={14} className="stroke-[2.5]" />
                    </span>
                  </button>

                  {/* Body expandable content panel */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-emerald-900/70 leading-relaxed border-t border-dashed border-emerald-980/5 border-gray-100 animate-slideDown">
                      {faq.answer}
                    </div>
                  )}

                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-amber-50/5 rounded-2xl border border-dashed border-gray-200 p-6">
              <p className="text-sm font-semibold text-emerald-900/60 mb-2">
                No matching questions found matching "{searchQuery}"
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
              >
                Reset search input & filters
              </button>
            </div>
          )}
        </div>

        {/* Final call block prompt */}
        <div className="mt-14 text-center">
          <p className="text-xs text-emerald-900/50 font-medium">Still have questions? We are always here to chat.</p>
          <div className="mt-3 flex flex-wrap justify-center items-center gap-4">
            <a href="tel:01413341121" className="text-xs font-black text-[#047857] hover:underline">Call West End admissions • 0141 334 1121</a>
            <span className="text-emerald-900/20">•</span>
            <a href="mailto:info@hydenseeknurseries.co.uk" className="text-xs font-black text-[#047857] hover:underline">Email registrar info@hydenseeknurseries.co.uk</a>
          </div>
        </div>

      </div>
    </section>
  );
}
