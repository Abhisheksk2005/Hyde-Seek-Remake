/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, HeartPulse, TreePine, Apple, Smartphone, Compass, FlameKindling, ShieldAlert } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: ShieldCheck,
      color: 'text-emerald-700 bg-emerald-100',
      title: 'Safety First',
      description: 'With secure door entry locks, fully PVG-checked staff, pediatric first aid certifications, and secure grounds, safety is our core everyday commitment.'
    },
    {
      icon: HeartPulse,
      color: 'text-rose-700 bg-rose-100',
      title: 'The Key Person System',
      description: 'Each child has a dedicated primary carer to build a trusted, consistent bond and support routines that mirror home schedules perfectly.'
    },
    {
      icon: TreePine,
      color: 'text-amber-700 bg-amber-100',
      title: 'Daily Outdoor Play',
      description: 'We believe children thrive in fresh air. Our safe, secure nursery gardens have mud kitchens, sensory trails, and climbing play built for healthy adventure.'
    },
    {
      icon: Apple,
      color: 'text-red-700 bg-red-100',
      title: 'Fresh Onsite Cooked Meals',
      description: 'Our onsite cooks prepare hot, balanced meals from fresh ingredients daily, easily catering to all vegetarian, halal, or severe dietary allergy needs.'
    },
    {
      icon: Compass,
      color: 'text-indigo-700 bg-indigo-100',
      title: 'Active Early Learning',
      description: "Blending Scotland's Curriculum for Excellence with sensory crafts, storytelling, musical playtime, and gentle school readiness steps."
    },
    {
      icon: Smartphone,
      color: 'text-purple-700 bg-purple-100',
      title: 'Easy App Updates',
      description: 'Stay connected throughout your day with the Famly app. View real-time logs for meals, diaper changes, peaceful naps, and sweet development photos.'
    }
  ];

  return (
    <section id="philosophy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100 inline-block mb-4">
            Our Core Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-955 font-sans tracking-tight mb-4">
            Why families choose Hyde & Seek
          </h2>
          <p className="text-base sm:text-lg text-emerald-900/70 leading-relaxed font-sans font-medium">
            A nursery should feel like a warm, supportive extension of home. We focus on physical safety, authentic care, and small everyday moments of joy.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div 
                key={idx}
                className="group p-8 rounded-2xl bg-amber-50/20 hover:bg-amber-100/30 border border-emerald-900/5 hover:border-emerald-900/10 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${pillar.color}`}>
                  <IconComponent size={24} />
                </div>
                <h3 className="text-lg font-extrabold text-emerald-955 mb-2 font-sans">
                  {pillar.title}
                </h3>
                <p className="text-sm text-emerald-900/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Highlight Quote Block */}
        <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-emerald-800 to-emerald-900 text-amber-50 relative overflow-hidden shadow-lg">
          {/* Faded Background Pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="absolute right-0 top-0 translate-x-20 -translate-y-10 w-96 h-96 rounded-full bg-emerald-700/30 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-tight mb-3">
                Seeking standard-setting childcare?
              </h3>
              <p className="text-sm sm:text-base text-emerald-100 max-w-2xl">
                Hyde & Seek represents a network of nurseries striving to maintain the highest "Excellent" and "Very Good" Care Inspectorate grades in Scotland. We are dedicated to providing the best early starts in life.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end gap-3">
              <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-100/10 text-center flex-1 lg:flex-none lg:w-40 sm:min-w-[150px]">
                <p className="text-3xl font-black text-amber-400 font-sans tracking-tight mb-1">1:3</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">Baby to Staff Ratio</p>
              </div>
              <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-100/10 text-center flex-1 lg:flex-none lg:w-40 sm:min-w-[150px]">
                <p className="text-3xl font-black text-amber-400 font-sans tracking-tight mb-1">100%</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-200">PVG Vetted Team</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
