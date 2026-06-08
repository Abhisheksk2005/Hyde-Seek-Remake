/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LOCATIONS } from '../data';
import { HelpCircle, Calculator, Info, HelpCircle as HelpIcon, CheckCircle2 } from 'lucide-react';
import { FeeCalculationResult } from '../types';

export default function FeeCalculator() {
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0].id);
  const [childAge, setChildAge] = useState<'under2' | 'twoYear' | 'threeToFive'>('threeToFive');
  const [daysPerWeek, setDaysPerWeek] = useState<number>(3);
  const [hasTaxFreeChildcare, setHasTaxFreeChildcare] = useState<boolean>(true);
  const [hasCouncilFunding, setHasCouncilFunding] = useState<boolean>(true);

  const [results, setResults] = useState<FeeCalculationResult | null>(null);

  useEffect(() => {
    // 1. Establish Daily Rates based on Age
    // Under 2 needs high ratio caregiver structure 1:3 -> expensive (£75)
    // 2 Years is 1:5 ratio -> moderate (£70)
    // 3-5 is 1:8 ratio -> economical (£65)
    let dailyRate = 65;
    if (childAge === 'under2') dailyRate = 75;
    if (childAge === 'twoYear') dailyRate = 70;

    // 2. Gross Monthly Cost formula used in Scottish sector:
    // (Days Per Week * Daily Rate * 50 weeks) / 12 months
    const monthlyGross = Math.round((daysPerWeek * dailyRate * 50) / 12);

    // 3. Process Scottish Statutory 1140 Childcare hours (22.8 hours per week stretched over 50 weeks)
    // Available to all 3-5 years. Only available to qualifying 2 years (let's assume parent sets eligible).
    // Council reimburses nurseries approx £5.80 per hour.
    // Monthly statutory discount: (Eligible days * hours cap) up to 22.8 hours/week total.
    // Let's model a realistic, elegant proportional discount:
    let monthlyFundingDiscount = 0;
    let fundingHoursQualified = 0;

    if ((childAge === 'threeToFive' && hasCouncilFunding) || (childAge === 'twoYear' && hasCouncilFunding)) {
      // 1,140 hours stretched over 50 weeks = 22.8 hours per week.
      // Typically, each day of attendance qualifies for up to 4.56 hours of funding (22.8 max / 5 days).
      const fundingHoursPerDay = 4.56;
      const hoursPerWeek = Math.min(22.8, daysPerWeek * fundingHoursPerDay);
      fundingHoursQualified = hoursPerWeek;
      
      const hourlyReimbursement = 6.00;
      const yearlyFunding = hoursPerWeek * hourlyReimbursement * 50;
      monthlyFundingDiscount = Math.round(yearlyFunding / 12);
    }

    // Ensure funding doesn't exceed the gross cost
    monthlyFundingDiscount = Math.min(monthlyGross, monthlyFundingDiscount);

    // 4. Parental Contribution before Tax-Free Childcare
    const parentContributionBeforeTaxFree = monthlyGross - monthlyFundingDiscount;

    // 5. Tax-Free Childcare (UK Government tops up 20% of net contribution up to £2,000/year, which matches £166.67/month cap)
    let monthlyTaxFreeDiscount = 0;
    if (hasTaxFreeChildcare) {
      const eligibleTopUp = parentContributionBeforeTaxFree * 0.20;
      monthlyTaxFreeDiscount = Math.round(Math.min(166.67, eligibleTopUp));
    }

    // 6. Net Parental Cost
    const monthlyNet = Math.max(0, parentContributionBeforeTaxFree - monthlyTaxFreeDiscount);

    setResults({
      monthlyGross,
      monthlyFundingDiscount,
      monthlyTaxFreeDiscount,
      monthlyNet,
      dailyRate,
      details: {
        daysPerWeek,
        fundingHoursQualified: Math.round(fundingHoursQualified * 10) / 10,
        hourlyRateApplied: 6.00,
        parentPaysRatio: Math.round((monthlyNet / monthlyGross) * 100) || 0
      }
    });

  }, [selectedLocation, childAge, daysPerWeek, hasTaxFreeChildcare, hasCouncilFunding]);

  return (
    <section id="calculator" className="py-20 bg-amber-50/40 border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#064e3b] bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-emerald-200">
            Transparent Rates
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 tracking-tight font-sans mb-3">
            Calculate Your Fees & Savings
          </h2>
          <p className="text-base text-emerald-900/70 leading-relaxed font-sans max-w-2xl mx-auto font-medium">
            Instantly estimate your net costs with standard 1,140 Hours government funding and Tax-Free Childcare discounts automatically applied.
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Form Settings Panel (7 cols) */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 border border-emerald-900/5 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Option: Nursery Branch */}
              <div>
                <label className="block text-sm font-bold text-emerald-950 font-sans mb-2 flex items-center justify-between">
                  <span>1. Select Nursery Location</span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-amber-50/20 border border-emerald-905/10 rounded-xl px-4 py-3.5 text-sm font-semibold text-emerald-900 focus:outline-none focus:border-emerald-700"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} ({loc.city})
                    </option>
                  ))}
                </select>
              </div>

              {/* Option: Child Age Range */}
              <div>
                <label className="block text-sm font-bold text-emerald-950 font-sans mb-2.5">
                  2. Your Child's Age Group
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { key: 'under2', title: 'Under 2', desc: 'Ratio 1:3' },
                    { key: 'twoYear', title: '2 Years old', desc: 'Ratio 1:5' },
                    { key: 'threeToFive', title: '3 - 5 Years', desc: 'Ratio 1:8' },
                  ].map((group) => (
                    <button
                      key={group.key}
                      onClick={() => {
                        setChildAge(group.key as any);
                        // Auto-toggle funding if age changes
                        if (group.key === 'under2') setHasCouncilFunding(false);
                        else setHasCouncilFunding(true);
                      }}
                      className={`py-3.5 px-2 text-center rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                        childAge === group.key
                          ? 'bg-emerald-800 border-emerald-800 text-amber-50 shadow-md'
                          : 'bg-amber-50/25 border-emerald-900/5 text-emerald-900 hover:bg-emerald-50 hover:border-emerald-990/10'
                      }`}
                    >
                      <span className="block text-xs font-extrabold font-sans leading-tight">{group.title}</span>
                      <span className="block text-[9px] font-mono opacity-80 mt-1 uppercase tracking-wider">{group.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option: Attendance Days Per Week */}
              <div>
                <label className="block text-sm font-bold text-emerald-950 font-sans mb-3 flex justify-between items-center">
                  <span>3. Attendance Days Per Week</span>
                  <span className="text-emerald-850 font-bold font-mono text-sm">{daysPerWeek} {daysPerWeek === 1 ? 'Day' : 'Days'}</span>
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDaysPerWeek(d)}
                      className={`py-3 text-center rounded-xl border font-bold text-sm cursor-pointer transition-all ${
                        daysPerWeek === d
                          ? 'bg-emerald-800 border-emerald-800 text-amber-50 shadow-md'
                          : 'bg-amber-50/25 border-emerald-900/5 text-emerald-900 hover:bg-emerald-50 hover:border-emerald-990/10'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles: Government Grants */}
              <div className="space-y-3 pt-2">
                <label className="block text-sm font-bold text-emerald-950 font-sans">
                  4. Apply Funded Support Programs
                </label>
                
                {/* 1140 Hours Toggle */}
                {childAge !== 'under2' && (
                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-55/10 bg-[#fafaf9] border border-gray-100 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={hasCouncilFunding}
                      onChange={(e) => setHasCouncilFunding(e.target.checked)}
                      className="mt-1 accent-emerald-800 w-4.5 h-4.5"
                    />
                    <div>
                      <span className="block text-xs font-extrabold text-emerald-950 font-sans leading-none">
                        Apply Scottish 1,140 Hours Council Funding
                      </span>
                      <span className="block text-[11px] text-emerald-900/60 leading-normal mt-1">
                        All 3-5 year olds in Scotland qualify. Calculated as 22.8 hours per week stretched.
                      </span>
                    </div>
                  </label>
                )}

                {/* Tax-Free Childcare Toggle */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#fafaf9] border border-gray-100 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasTaxFreeChildcare}
                    onChange={(e) => setHasTaxFreeChildcare(e.target.checked)}
                    className="mt-1 accent-emerald-800 w-4.5 h-4.5"
                  />
                  <div>
                    <span className="block text-xs font-extrabold text-emerald-950 font-sans leading-none">
                      Apply UK Tax-Free Childcare Savings (20% Top-Up)
                    </span>
                    <span className="block text-[11px] text-emerald-900/60 leading-normal mt-1">
                      Save up to £2,000 per year. Government tops up £2 for every £8 you pay net.
                    </span>
                  </div>
                </label>
              </div>

            </div>

            {/* Note alert */}
            <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3">
              <Info size={16} className="text-amber-700 mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-emerald-950 font-medium leading-relaxed">
                Calculations are modeled strictly on our standard 50-week stretched calendar year and council partnerships, formatted as flat monthly standing orders. Actual terms vary slightly by council code.
              </p>
            </div>
          </div>

          {/* Results Dynamic Panel (5 cols) */}
          <div className="lg:col-span-6 bg-[#064e3b] text-white rounded-3xl p-8 shadow-2xl flex flex-col justify-between border-4 border-emerald-800 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 rounded-full bg-emerald-850/50 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-8 text-amber-300">
                <Calculator size={18} />
                <span className="font-sans font-extrabold text-xs uppercase tracking-wider">Your Childcare Estimate</span>
              </div>

              {/* Net Price Big Numbers */}
              <div className="mb-8 pb-8 border-b border-white/10">
                <p className="text-xs font-mono uppercase tracking-widest text-emerald-200">ESTIMATED NET PAYMENT</p>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-5xl sm:text-6xl font-black font-sans text-amber-300">
                    £{results?.monthlyNet}
                  </span>
                  <span className="text-sm font-bold text-emerald-200">/ month</span>
                </div>
                <p className="text-xs text-emerald-100/70 mt-3 leading-relaxed">
                  Net funding and top-up deductions have saved you approx{' '}
                  <span className="text-amber-300 font-extrabold">
                    £{(results?.monthlyGross || 0) - (results?.monthlyNet || 0)}
                  </span>{' '}
                  per month!
                </p>
              </div>

              {/* Price Breakdown Stack */}
              <div className="space-y-3 pb-8 border-b border-white/10 text-xs">
                
                {/* Gross cost row */}
                <div className="flex justify-between items-center">
                  <span className="text-emerald-200 font-medium">Standard Gross Fee ({results?.details.daysPerWeek} days/wk)</span>
                  <span className="font-extrabold text-white">£{results?.monthlyGross}</span>
                </div>

                {/* Council Funding saving row */}
                {(results?.monthlyFundingDiscount || 0) > 0 && (
                  <div className="flex justify-between items-center text-amber-300 font-sans font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 size={12} className="stroke-[3]" />
                      <span>Scottish Council Funded Hours ({results?.details.fundingHoursQualified}h)</span>
                    </span>
                    <span>- £{results?.monthlyFundingDiscount}</span>
                  </div>
                )}

                {/* Tax free top up row */}
                {(results?.monthlyTaxFreeDiscount || 0) > 0 && (
                  <div className="flex justify-between items-center text-amber-300 font-sans font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 size={12} className="stroke-[3]" />
                      <span>UK Tax-Free Childcare (20%)</span>
                    </span>
                    <span>- £{results?.monthlyTaxFreeDiscount}</span>
                  </div>
                )}

              </div>

              {/* Highlight Net metrics details */}
              <div className="grid grid-cols-2 gap-4 py-6 text-xs text-emerald-100">
                <div>
                  <p className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider mb-1">Standard Daily Rate</p>
                  <p className="font-extrabold font-sans text-white text-sm">£{results?.dailyRate} / day</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-emerald-300 uppercase tracking-wider mb-1">Percentage You Save</p>
                  <p className="font-extrabold font-sans text-white text-sm">
                    {100 - (results?.details.parentPaysRatio || 0)}% off Gross
                  </p>
                </div>
              </div>

            </div>

            {/* Tour Action Prompt */}
            <div className="relative z-10 pt-4 mt-4">
              <button
                onClick={() => {
                  const view = document.getElementById('book-tour');
                  if (view) view.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-4 bg-amber-400 hover:bg-amber-350 text-amber-950 font-black text-sm rounded-full shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 group/btn"
              >
                <span>Reserve My Place & Schedule Tour</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
