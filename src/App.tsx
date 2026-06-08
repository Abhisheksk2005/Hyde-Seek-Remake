/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BranchesSection from './components/BranchesSection';
import WhyChooseUs from './components/WhyChooseUs';
import RoomsSection from './components/RoomsSection';
import DayInLife from './components/DayInLife';
import FeeCalculator from './components/FeeCalculator';
import TourBookingWizard from './components/TourBookingWizard';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import { Sparkles, Star, Award, Heart, ArrowRight, Calendar, Compass } from 'lucide-react';

export type PageType = 'home' | 'philosophy' | 'rooms' | 'day-in-life' | 'calculator';

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('home');

  // Listen for navigation request from dispatchers or other components
  useEffect(() => {
    const handleSetPage = (e: Event) => {
      const customEvent = e as CustomEvent<{ page: PageType; targetId?: string }>;
      if (customEvent.detail && customEvent.detail.page) {
        navigateTo(customEvent.detail.page, customEvent.detail.targetId);
      }
    };
    window.addEventListener('navigate-to-page', handleSetPage);
    return () => window.removeEventListener('navigate-to-page', handleSetPage);
  }, []);

  const navigateTo = (page: PageType, targetSectionId?: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (targetSectionId) {
      setTimeout(() => {
        const element = document.getElementById(targetSectionId);
        if (element) {
          const offset = 90; // height of the sticky navbar
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 150);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-emerald-950 font-sans selection:bg-emerald-800 selection:text-white flex flex-col justify-between">
      <div>
        {/* Top Header Navigation, sharing our navigation callback */}
        <Navbar activePage={activePage} navigateTo={navigateTo} />

        {/* Dynamic Route Rendering */}
        <main className="animate-fadeIn">
          {activePage === 'home' && (
            <>
              {/* Home main presentation */}
              <Hero navigateTo={navigateTo} />

              {/* Trust Badges Ribbon Row */}
              <div className="bg-emerald-800 text-amber-50 uppercase tracking-widest text-[10px] font-mono py-4 px-4 border-y border-emerald-900 overflow-hidden relative">
                <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-y-3 gap-x-6">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Heart size={14} className="text-amber-300 fill-amber-300" />
                    <span>EXCELLENT CARE INSPECTORATE SCHEMES</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold">
                    <Sparkles size={14} className="text-amber-300 fill-amber-300" />
                    <span>1140 SCOTLAND FREE HOURS REIMBURSED</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold">
                    <Award size={14} className="text-amber-300 fill-amber-350" />
                    <span>ONSITE PRIVATE PROFESSIONAL CHEF MENUS</span>
                  </div>
                </div>
              </div>

              {/* 1. Our Nursery Branches */}
              <BranchesSection />

              {/* 2. Schedule your visit booking wizard flow */}
              <TourBookingWizard />

              {/* 3. Expandable FAQs directories */}
              <FAQSection />
            </>
          )}

          {activePage === 'philosophy' && (
            <div>
              {/* Category Page Hero Header segment */}
              <div className="bg-emerald-900 text-white py-16 sm:py-20 relative overflow-hidden px-4">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ecfdf5_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-emerald-950/40 px-4 py-1.5 rounded-full border border-emerald-800 inline-block mb-4">
                    Our Core Pedagogy
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                    Our Caring Philosophy & Pedagogy
                  </h1>
                  <p className="text-emerald-100 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                    Nurturing curious, confident, and mindful lifelong learners in Glasgow for over two decades. Discover the core values that anchor our curriculum.
                  </p>
                </div>
              </div>

              {/* Why Choose Us & Curriculum */}
              <WhyChooseUs />

              {/* Parent Testimonials reviews */}
              <Testimonials />

              {/* Sub-page Conversion Call-to-Action segment */}
              <ConversionBanner navigateTo={navigateTo} />
            </div>
          )}

          {activePage === 'rooms' && (
            <div>
              {/* Category Page Hero Header segment */}
              <div className="bg-emerald-900 text-white py-16 sm:py-20 relative overflow-hidden px-4">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ecfdf5_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-emerald-950/40 px-4 py-1.5 rounded-full border border-emerald-800 inline-block mb-4">
                    Designed Environments
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                    Our Beautiful Classrooms & Ratios
                  </h1>
                  <p className="text-emerald-100 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                    Purpose-built early learning environments tailored perfectly to each developmental stage, backed by excellent educator ratios.
                  </p>
                </div>
              </div>

              {/* Rooms detail section */}
              <RoomsSection />

              {/* Sub-page Conversion Call-to-Action segment */}
              <ConversionBanner navigateTo={navigateTo} />
            </div>
          )}

          {activePage === 'day-in-life' && (
            <div>
              {/* Category Page Hero Header segment */}
              <div className="bg-emerald-900 text-white py-16 sm:py-20 relative overflow-hidden px-4">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ecfdf5_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-emerald-950/40 px-4 py-1.5 rounded-full border border-emerald-800 inline-block mb-4">
                    Daily Timetable & Stepper
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                    A Day in the Life of a Child
                  </h1>
                  <p className="text-emerald-100 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                    A rich mix of sensory learning, outdoor adventures, mindfulness, and professional chef-prepared meals. Explore a standard curriculum day.
                  </p>
                </div>
              </div>

              {/* Life Day timetable step timeline */}
              <DayInLife />

              {/* Sub-page Conversion Call-to-Action segment */}
              <ConversionBanner navigateTo={navigateTo} />
            </div>
          )}

          {activePage === 'calculator' && (
            <div>
              {/* Category Page Hero Header segment */}
              <div className="bg-emerald-900 text-white py-16 sm:py-20 relative overflow-hidden px-4">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ecfdf5_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-emerald-950/40 px-4 py-1.5 rounded-full border border-emerald-800 inline-block mb-4">
                    Net Fees estimator
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                    Interactive Fee & Funding Estimator
                  </h1>
                  <p className="text-emerald-100 font-sans text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                    Instantly estimate your real net costs with standard 1,140 Hours government funding and Tax-Free Childcare discounts automatically processed.
                  </p>
                </div>
              </div>

              {/* Calculator module */}
              <FeeCalculator />

              {/* Sub-page Conversion Call-to-Action segment */}
              <ConversionBanner navigateTo={navigateTo} />
            </div>
          )}
        </main>
      </div>

      {/* Footer is global across pages */}
      <Footer navigateTo={navigateTo} />
    </div>
  );
}

// Reusable Subpage Conversion Action Block
function ConversionBanner({ navigateTo }: { navigateTo: (page: PageType, target?: string) => void }) {
  return (
    <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white py-16 px-4 border-t border-emerald-850">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
          Experience the Hyde & Seek Difference Firsthand
        </h3>
        <p className="text-emerald-100/80 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
          The best way to choose a nursery is to feel the warmth and meet our educators yourself. Select your Glasgow branch of choice and schedule your priority walkthrough.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto sm:max-w-none">
          <button
            onClick={() => navigateTo('home', 'book-tour')}
            className="w-full sm:w-auto px-8 py-4 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer text-xs uppercase tracking-wider"
          >
            Schedule a Private Tour
          </button>
          <button
            onClick={() => navigateTo('home', 'locations')}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-emerald-700 hover:border-emerald-500 text-white font-extrabold rounded-full transition-colors cursor-pointer text-xs uppercase tracking-wider"
          >
            Explore Our 4 Glasgow Branches
          </button>
        </div>
      </div>
    </div>
  );
}
