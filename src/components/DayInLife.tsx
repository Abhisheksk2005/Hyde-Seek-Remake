/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DAILY_ACTIVITIES } from '../data';
import { Smile, BookOpen, Apple, TreePine, Moon, Sunrise, Clock, ChevronRight, MessageCircle } from 'lucide-react';

const categoryColors = {
  welcome: { bg: 'bg-emerald-100 text-emerald-800', border: 'border-emerald-200' },
  study: { bg: 'bg-indigo-100 text-indigo-800', border: 'border-indigo-200' },
  play: { bg: 'bg-amber-100 text-amber-800', border: 'border-amber-200' },
  food: { bg: 'bg-rose-100 text-rose-800', border: 'border-rose-200' },
  rest: { bg: 'bg-violet-100 text-violet-800', border: 'border-violet-200' },
};

const categoryIcons = {
  welcome: Sunrise,
  study: BookOpen,
  play: TreePine,
  food: Apple,
  rest: Moon,
};

export default function DayInLife() {
  const [activeIndex, setActiveIndex] = useState(3); // Default index: 'Nature Explorers (Outdoor Play)'

  const activeActivity = DAILY_ACTIVITIES[activeIndex];
  const ActiveIcon = categoryIcons[activeActivity.category] || Smile;

  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] px-3.5 py-1.5 rounded-full inline-block mb-3 border border-amber-250">
            Daily Routine
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-4">
            A Day in the Life
          </h2>
          <p className="text-base text-emerald-900/70 leading-relaxed font-sans font-medium">
            Every day is structured to balance curious play, sensory games, and fresh hot meals with outdoor learning and quiet rest.
          </p>
        </div>

        {/* Timeline Dynamic Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Timeline Milestones Side Wheel (5 cols / 12) */}
          <div className="lg:col-span-12 xl:col-span-5 bg-amber-50/20 p-4 sm:p-6 rounded-2xl border border-emerald-900/5 flex flex-col gap-4 lg:col-span-5">
            <p className="text-xs font-extrabold text-[#064e3b] font-sans uppercase tracking-wider px-2 flex items-center gap-2">
              <Clock size={13} className="text-emerald-700" />
              <span>Select Hour of the Day</span>
            </p>
            
            <div className="flex flex-row overflow-x-auto lg:flex-col gap-2 pb-3 lg:pb-0 lg:overflow-y-auto lg:h-[410px] scrollbar-thin scrollbar-thumb-emerald-800/10 hover:scrollbar-thumb-emerald-850/20 snap-x">
              {DAILY_ACTIVITIES.map((act, index) => {
                const Icon = categoryIcons[act.category] || Smile;
                const isSelected = activeIndex === index;
                const colors = categoryColors[act.category];

                return (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer flex-shrink-0 w-[240px] sm:w-[280px] lg:w-full snap-start ${
                      isSelected
                        ? 'bg-white border-emerald-800 shadow-md translate-x-0 lg:translate-x-1.5'
                        : 'bg-white/40 border-transparent hover:bg-white/70 hover:border-emerald-900/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Interactive visual icon bubble */}
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isSelected ? colors.bg : 'bg-gray-100/80 text-gray-500'
                      }`}>
                        <Icon size={14} />
                      </span>
                      <div>
                        <span className="block text-[11px] font-mono font-semibold text-emerald-800">
                          {act.time}
                        </span>
                        <span className={`block text-xs font-extrabold font-sans transition-colors ${
                          isSelected ? 'text-emerald-950 font-black' : 'text-emerald-900/80 hover:text-emerald-990'
                        }`}>
                          {act.title}
                        </span>
                      </div>
                    </div>
                    <ChevronRight size={14} className={`text-emerald-800 transition-transform ${isSelected ? 'translate-x-0.5' : 'opacity-30'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expanded Dynamic Details Card Display (7 cols / 12) */}
          <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-12 rounded-3xl bg-gradient-to-tr from-emerald-800 to-emerald-950 text-white relative overflow-hidden shadow-2xl">
            {/* Top right watermarked icon */}
            <div className="absolute right-0 top-0 translate-x-6 -translate-y-6 w-44 h-44 flex items-center justify-center text-white/5 pointer-events-none">
              <ActiveIcon size={200} />
            </div>

            <div className="relative z-10 flex flex-col items-start">
              {/* Category Pill Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wide mb-8">
                <ActiveIcon size={13} className="fill-amber-300 text-amber-300" />
                <span className="font-sans font-black">{activeActivity.category} Routine</span>
              </div>

              {/* Time Indicator */}
              <div className="flex items-center gap-2 mb-2">
                <Clock size={16} className="text-emerald-300" />
                <span className="font-mono text-emerald-300 font-extrabold text-sm sm:text-base tracking-wider">
                  SCHEDULED AT {activeActivity.time}
                </span>
              </div>

              {/* Headline */}
              <h3 className="text-2xl sm:text-3xl font-black font-sans leading-tight text-white mb-6">
                {activeActivity.title}
              </h3>

              {/* Comprehensive Description text */}
              <p className="text-base text-emerald-100/90 leading-relaxed max-w-xl font-sans mb-8">
                {activeActivity.description}
              </p>
            </div>

            {/* Live parent updates panel teaser */}
            <div className="relative z-10 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm self-stretch flex items-start gap-4 mt-6">
              <div className="w-9 h-9 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center flex-shrink-0 font-bold font-sans text-xs">
                UP
              </div>
              <div>
                <p className="text-xs font-extrabold text-amber-300 font-sans mb-1">Famly Portal Logging</p>
                <p className="text-xs text-emerald-100/85 leading-normal">
                  Our educators record this moment instantly on your dashboard app. Parents receive nutritional logs, nap length timers, and professional early years milestone photos automatically.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
