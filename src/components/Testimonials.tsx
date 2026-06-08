/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, MessageSquareQuote, Quote, Users } from 'lucide-react';

export default function Testimonials() {
  const [filterLocation, setFilterLocation] = useState<string>('all');

  const branches = ['all', 'West End', 'Shawlands', 'Giffnock', 'Bearsden'];

  const filteredReviews = filterLocation === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.location.toLowerCase() === filterLocation.toLowerCase());

  return (
    <section className="py-20 bg-amber-50/10 border-t border-amber-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#065f46] bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-emerald-250">
            Parent Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-4">
            What Glasgow Parents Say
          </h2>
          <p className="text-base text-emerald-955/70 leading-relaxed font-sans font-medium">
            Hearing directly from other families is the best way to understand the warm atmosphere and support our educators provide every day.
          </p>
        </div>

        {/* Categories filters filter buttons */}
        <div className="flex overflow-x-auto sm:flex-wrap justify-start sm:justify-center items-center gap-1.5 mb-10 pb-3 sm:pb-0 scrollbar-none snap-x w-full">
          {branches.map((branch) => (
            <button
              key={branch}
              onClick={() => setFilterLocation(branch)}
              className={`flex-shrink-0 snap-start py-2 px-5 text-xs font-extrabold rounded-full transition-all cursor-pointer border ${
                filterLocation.toLowerCase() === branch.toLowerCase()
                  ? 'bg-emerald-800 text-amber-50 border-emerald-800 shadow-sm'
                  : 'bg-white text-emerald-900/70 border-emerald-990/5 hover:bg-emerald-50 hover:text-emerald-950'
              }`}
            >
              {branch === 'all' ? 'All Glasgow Reviews' : `${branch} Branch`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((test) => (
              <div 
                key={test.id}
                className="bg-white p-8 rounded-3xl border border-emerald-900/5 shadow-lg flex flex-col justify-between hover:shadow-xl transition-shadow relative overflow-hidden"
              >
                {/* Decorative absolute quotes visual */}
                <div className="absolute right-6 top-6 text-emerald-900/5 pointer-events-none">
                  <Quote size={80} className="stroke-[1.5]" />
                </div>

                <div className="relative z-10 space-y-4">
                  {/* Star count and review date */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex text-amber-400">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} size={15} className="fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-900/40 uppercase font-black">
                      {test.date}
                    </span>
                  </div>

                  {/* Testimonial body */}
                  <p className="text-sm text-emerald-900/75 leading-relaxed italic font-sans">
                    "{test.text}"
                  </p>
                </div>

                {/* Footer parent avatar information */}
                <div className="relative z-10 flex items-center gap-4.5 pt-6 mt-6 border-t border-gray-100">
                  {/* Styled avatar profile */}
                  <div className="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center font-black text-emerald-855 text-sm uppercase shadow-inner text-emerald-800">
                    {test.parentName.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-emerald-950 leading-none mb-1">
                      {test.parentName}
                    </h4>
                    <p className="text-xs text-emerald-900/50 flex items-center gap-1.5 font-medium leading-none">
                      <span>{test.relation}</span>
                      <span>•</span>
                      <span className="text-amber-700 font-extrabold font-mono uppercase tracking-wider">{test.location} Branch</span>
                    </p>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-emerald-900/5 p-8">
              <Users size={32} className="text-emerald-900/30 mx-auto mb-3" />
              <p className="text-sm text-emerald-910 font-bold">No reviews found matching this branch selection.</p>
              <button 
                onClick={() => setFilterLocation('all')}
                className="text-xs text-emerald-805 hover:underline font-extrabold mt-1.5"
              >
                Clear filter parameter
              </button>
            </div>
          )}
        </div>

        {/* Micro Care inspectorate seal citation */}
        <div className="mt-14 p-5 rounded-2xl bg-[#eff6ff]/35 border border-[#eff6ff] flex flex-col sm:flex-row justify-between items-center gap-4 max-w-4xl mx-auto text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-105 bg-emerald-105 text-emerald-800 bg-emerald-100 flex items-center justify-center font-bold text-xs flex-shrink-0">
              CI
            </div>
            <div>
              <p className="text-xs font-extrabold text-emerald-950">Inspected by Scotland Care Inspectorate</p>
              <p className="text-[10px] text-emerald-900/50 mt-0.5 leading-snug">Hyde & Seek nurseries hold full official accreditations, reviewed regularly for sanitary standards, educational guidelines, and caregiver ratios.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('book-tour');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-black text-amber-755 hover:text-amber-800 bg-amber-400 font-sans px-4 py-2 border border-transparent rounded-full shadow-sm cursor-pointer whitespace-nowrap"
          >
            Request Inspectorate PDF Report
          </button>
        </div>

      </div>
    </section>
  );
}
