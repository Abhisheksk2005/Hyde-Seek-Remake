/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Mail, Calendar, Menu, X, Heart } from 'lucide-react';
import { PageType } from '../App';

interface NavbarProps {
  activePage: PageType;
  navigateTo: (page: PageType, targetId?: string) => void;
}

export default function Navbar({ activePage, navigateTo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageType, targetId?: string) => {
    setIsMobileMenuOpen(false);
    navigateTo(page, targetId);
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-emerald-900 text-emerald-50 text-xs py-2 px-4 shadow-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:01413341121" className="flex items-center gap-1.5 hover:text-amber-200 transition-colors">
              <Phone size={13} className="text-amber-400" />
              <span>0141 334 1121</span>
            </a>
            <a href="mailto:info@hydenseeknurseries.co.uk" className="flex items-center gap-1.5 hover:text-amber-200 transition-colors">
              <Mail size={13} className="text-amber-400" />
              <span>info@hydenseeknurseries.co.uk</span>
            </a>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <span className="flex items-center gap-1 text-amber-300 animate-pulse">
              <Heart size={12} className="fill-amber-300" />
              <span>Care Inspectorate Accredited Nurseries</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#faf8f5]/95 backdrop-blur-md shadow-md border-b border-amber-100 py-3'
            : 'bg-[#faf8f5]/85 backdrop-blur-sm border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 cursor-pointer group text-left"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center text-amber-100 group-hover:bg-emerald-600 transition-all shadow-md group-hover:scale-105">
              <Heart size={20} className="fill-amber-200 text-amber-200" />
            </div>
            <div>
              <span className="block font-sans font-bold text-lg tracking-tight text-emerald-900 group-hover:text-emerald-700 transition-colors">
                Hyde & Seek
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-600 font-semibold leading-none">
                Nurseries
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <button
              onClick={() => handleLinkClick('home')}
              className={`text-sm font-bold cursor-pointer transition-colors ${
                activePage === 'home' ? 'text-emerald-800' : 'text-emerald-950/70 hover:text-emerald-800'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleLinkClick('philosophy')}
              className={`text-sm font-bold cursor-pointer transition-colors ${
                activePage === 'philosophy' ? 'text-emerald-800 font-extrabold' : 'text-emerald-950/70 hover:text-emerald-800'
              }`}
            >
              Our Philosophy
            </button>
            <button
              onClick={() => handleLinkClick('rooms')}
              className={`text-sm font-bold cursor-pointer transition-colors ${
                activePage === 'rooms' ? 'text-emerald-800 font-extrabold' : 'text-emerald-950/70 hover:text-emerald-800'
              }`}
            >
              Rooms & Ratios
            </button>
            <button
              onClick={() => handleLinkClick('day-in-life')}
              className={`text-sm font-bold cursor-pointer transition-colors ${
                activePage === 'day-in-life' ? 'text-emerald-800 font-extrabold' : 'text-emerald-950/70 hover:text-emerald-800'
              }`}
            >
              A Day in the Life
            </button>
            <button
              onClick={() => handleLinkClick('calculator')}
              className={`text-sm font-bold cursor-pointer transition-colors ${
                activePage === 'calculator' ? 'text-emerald-800 font-extrabold' : 'text-emerald-950/70 hover:text-emerald-800'
              }`}
            >
              Fee Estimator
            </button>
            <button
              onClick={() => handleLinkClick('home', 'faqs')}
              className="text-sm font-bold text-emerald-950/70 hover:text-emerald-800 cursor-pointer transition-colors"
            >
              FAQs
            </button>
          </nav>

          {/* Call to Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleLinkClick('home', 'locations')}
              className="px-4 py-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 bg-emerald-100 hover:bg-emerald-200/70 rounded-full transition-all cursor-pointer"
            >
              Our Branches
            </button>
            <button
              onClick={() => handleLinkClick('home', 'book-tour')}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-amber-50 bg-emerald-800 hover:bg-emerald-900 hover:scale-[1.02] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Calendar size={15} />
              <span>Book a Tour</span>
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleLinkClick('home', 'book-tour')}
              className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-50 bg-emerald-800 hover:bg-emerald-700 rounded-full shadow-sm cursor-pointer"
            >
              <Calendar size={12} />
              <span>Book Tour</span>
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full text-emerald-900 bg-emerald-50 hover:bg-emerald-105 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#faf8f5] border-b border-amber-100 shadow-xl py-6 px-4 animate-fadeIn transition-all duration-300">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => handleLinkClick('home')}
                className={`text-left py-2 font-bold border-b border-emerald-900/5 ${activePage === 'home' ? 'text-emerald-800' : 'text-emerald-900'}`}
              >
                Home / Main Section
              </button>
              <button
                onClick={() => handleLinkClick('philosophy')}
                className={`text-left py-2 font-bold border-b border-emerald-900/5 ${activePage === 'philosophy' ? 'text-emerald-800' : 'text-emerald-900'}`}
              >
                Our Philosophy
              </button>
              <button
                onClick={() => handleLinkClick('rooms')}
                className={`text-left py-2 font-bold border-b border-emerald-900/5 ${activePage === 'rooms' ? 'text-emerald-800' : 'text-emerald-900'}`}
              >
                Classrooms & Ratios
              </button>
              <button
                onClick={() => handleLinkClick('day-in-life')}
                className={`text-left py-2 font-bold border-b border-emerald-900/5 ${activePage === 'day-in-life' ? 'text-emerald-800' : 'text-emerald-900'}`}
              >
                A Day in the Life
              </button>
              <button
                onClick={() => handleLinkClick('calculator')}
                className={`text-left py-2 font-bold border-b border-emerald-900/5 ${activePage === 'calculator' ? 'text-emerald-800' : 'text-emerald-900'}`}
              >
                Fee & Savings Estimator
              </button>
              <button
                onClick={() => handleLinkClick('home', 'faqs')}
                className="text-left py-2 font-bold text-emerald-900 hover:text-emerald-700 border-b border-emerald-900/5"
              >
                Parents FAQ
              </button>
              <button
                onClick={() => handleLinkClick('home', 'locations')}
                className="text-left py-2 font-bold text-emerald-900 hover:text-emerald-700 border-b border-emerald-900/5"
              >
                Our 4 Glasgow Branches
              </button>
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => handleLinkClick('home', 'book-tour')}
                  className="flex items-center justify-center gap-2 w-full py-3 font-bold text-amber-50 bg-emerald-800 hover:bg-emerald-700 rounded-full shadow-md text-sm transition-all"
                >
                  <Calendar size={16} />
                  <span>Book a Private Tour</span>
                </button>
                <div className="flex justify-center items-center gap-4 pt-4 text-xs text-emerald-800 font-semibold">
                  <a href="tel:01413341121" className="flex items-center gap-1">
                    <Phone size={12} />
                    <span>Call Us</span>
                  </a>
                  <span>•</span>
                  <a href="mailto:info@hydenseeknurseries.co.uk" className="flex items-center gap-1">
                    <Mail size={12} />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
