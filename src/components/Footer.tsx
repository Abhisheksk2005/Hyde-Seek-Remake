/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LOCATIONS } from '../data';
import { Phone, Mail, Clock, MapPin, Heart, ArrowRight } from 'lucide-react';

import { PageType } from '../App';

export default function Footer({ navigateTo }: { navigateTo: (page: PageType, targetId?: string) => void }) {

  const handleBranchClick = (locationId: string) => {
    navigateTo('home', 'book-tour');
  };

  return (
    <footer id="locations" className="bg-[#052e16] text-[#ecfdf5] border-t border-emerald-950 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Segment: Locations Fast Contact Directory */}
        <div className="mb-14 pb-12 border-b border-white/5">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-extrabold mb-3">RAPID BRANCH DIRECTORY</p>
          <h3 className="text-xl font-bold text-white font-sans tracking-tight mb-6">
            Get in touch with your local Hyde & Seek office
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOCATIONS.map((loc) => (
              <div 
                key={loc.id}
                className="p-5 rounded-2xl bg-emerald-950/40 border border-white/5 hover:border-white/10 transition-colors"
              >
                <p className="text-sm font-bold text-white mb-2">{loc.name}</p>
                <p className="text-[11px] text-emerald-100/65 mb-3 leading-relaxed">{loc.address}</p>
                <div className="space-y-1 text-[11px] text-emerald-150 text-emerald-200">
                  <p>
                    <span className="font-semibold text-amber-455 text-amber-305 text-amber-400 mr-1">Tel:</span>
                    <a href={`tel:${loc.phone.replace(/ /g, '')}`} className="hover:underline hover:text-white transition-colors">{loc.phone}</a>
                  </p>
                  <p className="truncate">
                    <span className="font-semibold text-amber-455 text-amber-305 text-amber-400 mr-1 font-mono">Email:</span>
                    <a href={`mailto:${loc.email}`} className="hover:underline hover:text-white transition-colors truncate">{loc.email}</a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Segment: Info grid and opening hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          
          {/* Logo brand and legal coordinates (5 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-emerald-800 text-amber-205 flex items-center justify-center text-amber-200">
                <Heart size={16} className="fill-amber-200" />
              </div>
              <div>
                <span className="block font-sans font-bold text-base text-white tracking-tight">Hyde & Seek</span>
                <span className="block font-mono text-[9px] uppercase tracking-wider text-emerald-300 font-semibold leading-none">Nurseries Ltd</span>
              </div>
            </div>

            <p className="text-xs text-emerald-100/60 leading-relaxed max-w-sm">
              Providing standard-setting early years education across Glasgow for over 20 years. Certified partners with local city councils and Giffnock authorities.
            </p>

            <div className="p-3 bg-emerald-950/60 rounded-xl border border-white/5 flex items-center gap-3 max-w-xs">
              <Clock size={16} className="text-amber-400" />
              <div className="text-[10px]">
                <p className="font-extrabold text-[#fafaf9] leading-none mb-0.5 uppercase tracking-wide">Standard Hours</p>
                <p className="text-emerald-100/70">Mon – Fri: 08:00 AM – 06:00 PM</p>
              </div>
            </div>
          </div>

          {/* Quick links indexes (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-4">Admissions Guides</h4>
            <ul className="space-y-2.5 text-xs text-emerald-100/70 font-medium">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-amber-300 cursor-pointer block text-left">
                  Top of Page
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('philosophy')} className="hover:text-amber-300 cursor-pointer block text-left">
                  Our Curriculum
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('rooms')} className="hover:text-amber-300 cursor-pointer block text-left">
                  Nursery Rooms Ratios
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('calculator')} className="hover:text-amber-300 cursor-pointer block text-left">
                  1140 Council Funding Terms
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', 'book-tour')} className="hover:text-amber-300 cursor-pointer block text-left">
                  Secure Enrollment Slots
                </button>
              </li>
            </ul>
          </div>

          {/* Legal notes disclosure and regulatory accreditation citations (5 cols) */}
          <div className="lg:col-span-5 bg-emerald-950/30 p-6 rounded-2xl border border-white/5">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-3">Regulatory & Compliance Disclosure</h4>
            <p className="text-[11px] text-emerald-100/60 leading-normal mb-3.5">
              Hyde & Seek Nurseries Ltd is registered under Company No. SC382410 at Companies House Edinburgh. Standard-registered by the Care Inspectorate, Scotland under full operational regulations. 1,140 Hours Council Funding is accessible to all Scotland children aged 3 & 4.
            </p>
            <div className="flex gap-4">
              <div className="px-3.5 py-1.5 rounded bg-emerald-900/40 text-[9px] font-mono border border-white/5 text-emerald-250">
                PVG REGULATED
              </div>
              <div className="px-3.5 py-1.5 rounded bg-emerald-900/40 text-[9px] font-mono border border-white/5 text-emerald-250">
                NHS Scotland Accredited meals
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Segment: copyright indices */}
        <div className="pt-6 border-t border-white/5 text-center text-[11px] text-emerald-100/40 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Hyde & Seek Nurseries Ltd. All Rights Reserved. Designed for modern parenthood workflows.</p>
          <p className="flex gap-4">
            <span className="hover:text-amber-300 select-none">Privacy Terms</span>
            <span>•</span>
            <span className="hover:text-amber-300 select-none">Child Safety Policy</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
