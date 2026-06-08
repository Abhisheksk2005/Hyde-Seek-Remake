/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ROOMS } from '../data';
import { Smile, Sparkles, Moon, Palette, TreePine, BookOpen, GraduationCap, Compass, Laptop, Check, HelpCircle } from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
  Smile: Smile,
  Sparkles: Sparkles,
  Moon: Moon,
  Palette: Palette,
  TreePine: TreePine,
  BookOpen: BookOpen,
  GraduationCap: GraduationCap,
  Compass: Compass,
  Laptop: Laptop,
};

export default function RoomsSection() {
  const [activeRoomId, setActiveRoomId] = useState(ROOMS[0].id);

  const activeRoom = ROOMS.find((room) => room.id === activeRoomId) || ROOMS[0];

  return (
    <section id="rooms" className="py-20 bg-amber-50/30 border-y border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Desk */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#065f46] bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Nursery Classrooms
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-4">
            Our Classrooms & Staff Ratios
          </h2>
          <p className="text-base text-emerald-900/70 leading-relaxed font-sans font-medium">
            We tailor our beautiful, safe playrooms to support children at each stage of growth, backed by high educator-to-child supervision ratios.
          </p>
        </div>

        {/* Tab Buttons Navigation */}
        <div className="flex overflow-x-auto sm:overflow-visible sm:flex-row gap-2 mb-10 bg-emerald-900/5 p-1.5 rounded-2xl max-w-2xl mx-auto border border-emerald-900/5 scrollbar-none snap-x">
          {ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoomId(room.id)}
              className={`flex-shrink-0 sm:flex-1 min-w-[140px] sm:min-w-0 py-2.5 sm:py-3.5 px-4 sm:px-6 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer snap-start ${
                activeRoomId === room.id
                  ? 'bg-emerald-800 text-amber-50 shadow-sm'
                  : 'text-emerald-900/70 hover:text-emerald-950 hover:bg-emerald-800/5'
              }`}
            >
              <span className="block truncate">{room.name}</span>
              <span className="block text-[9px] sm:text-[10px] font-medium opacity-80 mt-0.5">{room.ageGroup}</span>
            </button>
          ))}
        </div>

        {/* Tab content area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Room Card Details (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-3xl p-8 sm:p-10 border border-emerald-900/5 shadow-xl">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                <div>
                  <h3 className="text-2xl font-black text-emerald-950 font-sans leading-tight">
                    {activeRoom.name}
                  </h3>
                  <p className="text-sm font-semibold text-amber-600 mt-1">Age Range: {activeRoom.ageGroup}</p>
                </div>
                {/* Ratio Tag */}
                <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-xs font-extrabold text-emerald-800 flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Ratio: {activeRoom.ratio}</span>
                </div>
              </div>

              {/* Room Description */}
              <p className="text-base text-emerald-900/70 leading-relaxed mb-8">
                {activeRoom.description}
              </p>

              {/* Room Key Highlights */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-4 flex items-center gap-1.5">
                <span>Core Curriculum & Growth Focus Areas:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-2">
                {activeRoom.focusAreas.map((focus, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-100/75 text-amber-700 flex items-center justify-center">
                      <Check size={12} className="stroke-[3]" />
                    </span>
                    <span className="text-sm text-emerald-955/90 font-medium leading-snug">{focus}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick action helper within the selector */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-emerald-900/60 font-medium">
                <HelpCircle size={15} className="text-emerald-700" />
                <span>Want to see this room in action?</span>
              </div>
              <button 
                onClick={() => {
                  const el = document.getElementById('book-tour');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 cursor-pointer group"
              >
                <span>Request a room walkthrough</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          {/* Room Classroom Unique Features List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
            {activeRoom.features.map((feat, idx) => {
              const IconComp = iconMap[feat.icon] || HelpCircle;
              return (
                <div 
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-emerald-900/5 shadow-md flex gap-4 items-start active:translate-y-0.5 transition-transform duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <IconComp size={18} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-emerald-950 font-sans tracking-tight mb-1">
                      {feat.title}
                    </h5>
                    <p className="text-xs text-emerald-900/60 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Micro parent tip */}
            <div className="p-4 rounded-2xl bg-amber-100/40 border border-amber-200/50 flex items-center gap-3">
              <div className="w-1.5 h-10 rounded bg-amber-400 flex-shrink-0" />
              <p className="text-[11px] font-medium leading-relaxed text-emerald-950">
                <span className="font-extrabold text-amber-700">Parents Tip:</span> Every class organizes weekly forest walks & outdoor sensory baking sessions appropriate to their age grouping!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
