/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Sparkles, ArrowRight, Star, HeartHandshake } from 'lucide-react';
import { PageType } from '../App';
const heroImg = '/src/assets/images/kids_drawing_glass_1780895067539.png';

export default function Hero({ navigateTo }: { navigateTo: (page: PageType, targetId?: string) => void }) {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-orange-50/40 pb-16 pt-8 md:pt-16 lg:pb-24">
      {/* Playful Floating Shapes Background Decoration */}
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-emerald-200/20 blur-xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-amber-200/30 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content Block */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-6 shadow-sm">
              <Sparkles size={12} className="text-amber-500 fill-amber-500" />
              <span>Est. 2004 — Glasgow's Loved Local Nurseries</span>
            </div>

            {/* Headline */}
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-emerald-990 tracking-tight leading-[1.08] mb-6">
              A warm, reassuring <br />
              <span className="text-emerald-700 underline decoration-amber-400 decoration-wavy decoration-3 underline-offset-4">start</span> for your child
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-emerald-900/70 max-w-xl mb-8 leading-relaxed font-sans font-medium">
              We provide clean, secure, and beautiful nurseries in four Glasgow neighborhoods. Our experienced educators support early milestones with lots of active outdoor learning, daily sensory play, and meals prepared fresh by our onsite chefs.
            </p>

            {/* High-Converting CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
              <button
                onClick={() => handleScrollTo('book-tour')}
                className="group flex items-center justify-center gap-2 px-8 py-4 font-extrabold text-base text-amber-50 bg-emerald-800 hover:bg-emerald-700 active:scale-95 rounded-full shadow-lg hover:shadow-emerald-900/10 transition-all cursor-pointer"
              >
                <span>Book a Private Tour</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigateTo('calculator')}
                className="flex items-center justify-center gap-2 px-8 py-4 font-bold text-base text-emerald-900 hover:text-emerald-955 bg-white hover:bg-amber-50 border border-emerald-900/10 hover:border-emerald-900/20 rounded-full shadow-md transition-all cursor-pointer"
              >
                <span>Calculate Childcare Fees</span>
              </button>
            </div>

            {/* Social Proof & Trust Bullets */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4 border-t border-emerald-900/10 w-full">
              {/* Stars parent count */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-amber-400" />
                  ))}
                </div>
                <div className="text-xs text-emerald-900/80">
                  <span className="font-extrabold font-sans text-emerald-900">4.9/5 stars</span> (240+ reviews from real parents)
                </div>
              </div>

              {/* Ratios and funding */}
              <div className="flex flex-wrap gap-y-2 gap-x-4">
                <div className="flex items-center gap-1.5 text-xs text-emerald-900/80 font-medium">
                  <Shield size={14} className="text-emerald-700" />
                  <span>Fully PVG Checked</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-900/80 font-medium">
                  <HeartHandshake size={14} className="text-emerald-700" />
                  <span>1,140 Hours Funding Approved</span>
                </div>
              </div>
            </div>

          </div>

          {/* Special Visual Integration: Attached Image Section */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            {/* Colorful frame decor */}
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-200/30 via-emerald-100/30 to-rose-200/30 rounded-3xl rotate-3 scale-[1.02] -z-10 shadow-lg blur-[2px]" />
            <div className="absolute inset-0 bg-white rounded-3xl -rotate-1 -z-15 shadow-sm" />

            <div className="relative w-full rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-[4/5] shadow-2xl border-4 border-white group/banner">
              <img
                src={heroImg}
                alt="Happy diverse children drawing creative suns and rainbow symbols on sensory glass panels in a warm nursery environment"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/banner:scale-105"
              />
              
              {/* Glass Frame Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-80 pointer-events-none" />

              {/* Float Badge on Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-amber-100 shadow-md">
                <p className="text-[10px] font-mono tracking-wider text-emerald-800 font-extrabold uppercase mb-0.5">West End Branch Studio</p>
                <p className="text-sm font-bold text-emerald-950 font-sans leading-tight">
                  Children drawing on our custom glass play windows.
                </p>
              </div>
            </div>

            {/* Little decorative organic badge */}
            <div className="absolute -top-4 -right-4 bg-amber-400 text-amber-950 px-4 py-2 text-xs font-black rounded-full rotate-12 shadow-md hidden sm:block">
              Highly Rated!
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
