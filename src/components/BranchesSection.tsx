/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LOCATIONS } from '../data';
import { MapPin, Phone, Mail, Clock, Award, ArrowRight, HeartPulse } from 'lucide-react';

export default function BranchesSection() {
  const handleSelectBranch = (branchId: string) => {
    // Smooth scroll to the form
    const el = document.getElementById('book-tour');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    // Dispatch custom event to select the corresponding branch in TourBookingWizard
    const selectEvent = new CustomEvent('select-nursery-branch', {
      detail: { branchId }
    });
    window.dispatchEvent(selectEvent);
  };

  return (
    <section id="locations" className="py-20 bg-amber-50/15 border-b border-emerald-900/5 relative overflow-hidden">
      {/* Visual background decorations */}
      <div className="absolute top-1/4 right-0 translate-x-20 w-80 h-80 rounded-full bg-emerald-100/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 -translate-x-20 w-80 h-80 rounded-full bg-orange-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with precise craft layout */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100/50 px-4 py-1.5 rounded-full border border-emerald-200/50 inline-block mb-4">
            Glasgow Locations
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-4">
            Our Glasgow Nursery Branches
          </h2>
          <p className="text-base sm:text-lg text-emerald-950/70 leading-relaxed font-sans font-medium">
            Every location is fully secure, peaceful, and staffed by a loving learning team. Select your nearest branch to schedule a private walkthrough.
          </p>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {LOCATIONS.map((loc) => {
            const isExcellent = loc.careInspectorateRating.includes('Excellent');
            
            return (
              <div 
                key={loc.id}
                onClick={() => handleSelectBranch(loc.id)}
                className="group relative flex flex-col justify-between bg-white rounded-3xl border border-emerald-900/5 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer p-6"
              >
                <div>
                  {/* Top Header Segment */}
                  <div className="flex flex-col gap-3 mb-5">
                    <div className="flex items-center justify-between gap-2.5">
                      <h3 className="text-lg font-extrabold text-emerald-950 group-hover:text-emerald-700 transition-colors leading-tight">
                        {loc.name}
                      </h3>
                      <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-750 flex-shrink-0 group-hover:bg-emerald-100 transition-colors">
                        <ArrowRight size={14} className="text-emerald-805 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>

                    {/* Rating Badge */}
                    <div className="flex items-center">
                      {isExcellent ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800">
                          <Award size={12} className="text-amber-500 fill-amber-500" />
                          <span>Care Inspectorate: Excellent</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-800">
                          <HeartPulse size={12} className="text-emerald-600" />
                          <span>Care Inspectorate: Very Good</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Coordinates */}
                  <div className="space-y-3 text-xs text-emerald-950/70 mb-6">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={14} className="text-emerald-700 mt-0.5 flex-shrink-0" />
                      <span className="leading-normal">{loc.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone size={14} className="text-emerald-700 flex-shrink-0" />
                      <a href={`tel:${loc.phone.replace(/ /g, '')}`} onClick={(e) => e.stopPropagation()} className="hover:text-emerald-800 hover:underline">
                        {loc.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5 truncate">
                      <Mail size={14} className="text-emerald-700 flex-shrink-0" />
                      <a href={`mailto:${loc.email}`} onClick={(e) => e.stopPropagation()} className="hover:text-emerald-850 hover:underline truncate">
                        {loc.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock size={14} className="text-emerald-700 flex-shrink-0" />
                      <span>{loc.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Footer specs & On-Click Action Indicator */}
                <div className="mt-4 pt-4 border-t border-emerald-900/5">
                  <div className="flex items-center justify-between text-[11px] text-emerald-950/50 uppercase tracking-wider font-mono">
                    <span>Ages: {loc.ages}</span>
                  </div>
                  
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectBranch(loc.id);
                    }}
                    className="w-full mt-4 py-2.5 px-4 bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Schedule Tour</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick highlight bar */}
        <div className="mt-14 p-5 bg-white border border-emerald-900/5 rounded-2xl flex flex-wrap justify-between items-center gap-4 text-xs font-sans text-emerald-900/80">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span><strong>Scotland 1,140 Hours Scheme Compliant:</strong> Eligible funding offsets processed directly on all invoice payments.</span>
          </div>
          <button 
            type="button" 
            onClick={() => {
              window.dispatchEvent(new CustomEvent('navigate-to-page', { detail: { page: 'calculator' } }));
            }}
            className="font-extrabold text-emerald-800 hover:text-emerald-950 hover:underline cursor-pointer"
          >
            Go to Net Fee Estimator &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
