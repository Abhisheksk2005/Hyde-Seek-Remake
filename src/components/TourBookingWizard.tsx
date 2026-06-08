/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LOCATIONS } from '../data';
import { Calendar, User, Baby, Clock, CheckCircle2, MapPin, Heart, ChevronRight, ChevronLeft, CalendarHeart, ThumbsUp } from 'lucide-react';

type Step = 1 | 2 | 3 | 'success';

interface BookingState {
  childName: string;
  childAgeGroup: 'baby' | 'toddler' | 'preschool' | '';
  preferredStartDate: string;
  locationId: string;
  daysNeeded: number;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  tourDate: string;
  tourTime: string;
  tourType: 'in-person' | 'virtual';
}

const INITIAL_STATE: BookingState = {
  childName: '',
  childAgeGroup: 'preschool',
  preferredStartDate: '',
  locationId: LOCATIONS[0].id,
  daysNeeded: 3,
  parentName: '',
  parentEmail: '',
  parentPhone: '',
  tourDate: '',
  tourTime: '10:00',
  tourType: 'in-person',
};

export default function TourBookingWizard() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<BookingState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingState, string>>>({});

  React.useEffect(() => {
    const handleSelectBranch = (e: Event) => {
      const customEvent = e as CustomEvent<{ branchId: string }>;
      if (customEvent.detail && customEvent.detail.branchId) {
        setFormData((prev) => ({
          ...prev,
          locationId: customEvent.detail.branchId,
        }));
        // Since they picked the location explicitly, put them on step 2 (logistics) of the booking process
        setStep(2);
      }
    };
    window.addEventListener('select-nursery-branch', handleSelectBranch);
    return () => window.removeEventListener('select-nursery-branch', handleSelectBranch);
  }, []);

  const listLocation = LOCATIONS.find((l) => l.id === formData.locationId) || LOCATIONS[0];

  const handleNext = () => {
    const newErrors: Partial<Record<keyof BookingState, string>> = {};
    
    if (step === 1) {
      if (!formData.childName.trim()) {
        newErrors.childName = "Please share your child's first name";
      }
      if (!formData.childAgeGroup) {
        newErrors.childAgeGroup = "Please select an age bracket";
      }
      if (!formData.preferredStartDate) {
        newErrors.preferredStartDate = "Please choose a desired enrollment period";
      }
    } else if (step === 2) {
      if (!formData.locationId) {
        newErrors.locationId = "Please pick a nursery location";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
  };

  const handleBack = () => {
    setErrors({});
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof BookingState, string>> = {};

    if (!formData.parentName.trim()) {
      newErrors.parentName = "Please enter your name";
    }
    if (!formData.parentEmail.trim() || !formData.parentEmail.includes('@')) {
      newErrors.parentEmail = "Please offer a valid email address";
    }
    if (!formData.parentPhone.trim() || formData.parentPhone.length < 6) {
      newErrors.parentPhone = "Please enter a valid phone number";
    }
    if (!formData.tourDate) {
      newErrors.tourDate = "Please pick a date for your visit";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStep('success');
  };

  const handleReset = () => {
    setFormData(INITIAL_STATE);
    setStep(1);
  };

  return (
    <section id="book-tour" className="py-20 bg-white relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-12 w-64 h-64 rounded-full bg-orange-100/30 blur-2xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 -translate-x-12 w-96 h-96 rounded-full bg-emerald-50/40 blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#065f46] bg-emerald-50 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-emerald-100">
            Book a Visit
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-sans tracking-tight mb-2">
            Schedule a Private Tour
          </h2>
          <p className="text-xs sm:text-sm text-emerald-900/70 leading-normal font-sans font-medium">
            The best way to feel the warmth of our nurseries is to visit us. Choose a date and time to take a quiet walkthrough and ask any questions.
          </p>
        </div>

        {/* Wizard Main Frame */}
        <div className="bg-amber-50/15 border border-emerald-900/5 shadow-2xl rounded-3xl overflow-hidden bg-white max-w-3xl mx-auto">
          
          {/* Progress Indicator Meter (only shown if not success) */}
          {step !== 'success' && (
            <div className="bg-emerald-900/5 border-b border-gray-100 px-8 py-5">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#064e3b] font-sans uppercase mb-2">
                <span>STAGE {step} OF 3</span>
                <span>
                  {step === 1 && "Explorer Profile"}
                  {step === 2 && "Childcare Logistics"}
                  {step === 3 && "Confirm & Schedule"}
                </span>
              </div>
              
              {/* Colored Line bar trackers */}
              <div className="grid grid-cols-3 gap-2.5 h-2">
                <div className={`rounded-full transition-all duration-300 ${step >= 1 ? 'bg-emerald-700' : 'bg-gray-200'}`} />
                <div className={`rounded-full transition-all duration-300 ${step >= 2 ? 'bg-emerald-700' : 'bg-gray-200'}`} />
                <div className={`rounded-full transition-all duration-300 ${step >= 3 ? 'bg-emerald-700' : 'bg-gray-200'}`} />
              </div>
            </div>
          )}

          {/* Form wrapper */}
          <div className="p-6 sm:p-10">
            
            {/* STEP 1: Child details */}
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2 mb-4 font-sans">
                  <Baby className="text-emerald-700" size={18} />
                  <span>1. Tell us about your child</span>
                </h3>

                {/* Input child name */}
                <div>
                  <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-2">
                    Child's First Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Oliver or Sophia"
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className={`w-full bg-amber-50/20 border ${
                      errors.childName ? 'border-rose-450 focus:border-rose-500' : 'border-gray-200 focus:border-emerald-700'
                    } rounded-xl px-4 py-3 text-sm font-semibold text-emerald-900 focus:outline-none focus:ring-1 focus:ring-emerald-700 transition`}
                  />
                  {errors.childName && <p className="text-rose-600 text-xs mt-1.5 font-bold">{errors.childName}</p>}
                </div>

                {/* Grid age group selectors */}
                <div>
                  <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-2.5">
                    Child's Age Group
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { key: 'baby', title: 'The Nest Baby Room', range: '6 Weeks to 2 Years' },
                      { key: 'toddler', title: 'Tiny Explorers', range: '2 to 3 Years' },
                      { key: 'preschool', title: 'Pre-School Academy', range: '3 to 5 Years' },
                    ].map((age) => (
                      <button
                        key={age.key}
                        type="button"
                        onClick={() => setFormData({ ...formData, childAgeGroup: age.key as any })}
                        className={`p-4 rounded-xl border text-left flex flex-col justify-center cursor-pointer transition-all ${
                          formData.childAgeGroup === age.key
                            ? 'bg-emerald-800 border-emerald-800 text-amber-50 shadow-md'
                            : 'bg-amber-50/5 border-gray-100 text-emerald-900 hover:bg-emerald-50'
                        }`}
                      >
                        <span className="block text-xs font-extrabold leading-tight font-sans">{age.title}</span>
                        <span className="block text-[10px] font-mono opacity-80 mt-1 uppercase tracking-wider">{age.range}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Start Date Months */}
                <div>
                  <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-2">
                    Preferred Enrollment Commencement month
                  </label>
                  <input
                    type="month"
                    required
                    value={formData.preferredStartDate}
                    onChange={(e) => setFormData({ ...formData, preferredStartDate: e.target.value })}
                    className="w-full bg-amber-50/20 border border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-3 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                  />
                  {errors.preferredStartDate && <p className="text-rose-600 text-xs mt-1.5 font-bold">{errors.preferredStartDate}</p>}
                </div>

                {/* Navigation Button footer */}
                <div className="pt-6 border-t border-gray-100 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-6 py-3 font-extrabold text-sm text-amber-50 bg-emerald-805 bg-emerald-800 hover:bg-emerald-700 rounded-full shadow-md transition cursor-pointer"
                  >
                    <span>Logistics Info</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Location and Days settings */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-lg font-extrabold text-emerald-950 flex items-center gap-2 mb-4 font-sans">
                  <MapPin className="text-emerald-700" size={18} />
                  <span>2. Select preferred location & days needed</span>
                </h3>

                {/* Locations Branches Select Cards */}
                <div>
                  <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-3">
                    Care Inspectorate Branch Location
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {LOCATIONS.map((loc) => (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, locationId: loc.id })}
                        className={`p-4 rounded-xl border text-left flex flex-col justify-between h-32 cursor-pointer transition-all ${
                          formData.locationId === loc.id
                            ? 'bg-emerald-850 bg-emerald-800 border-emerald-850 text-amber-50 shadow-md scale-[1.01]'
                            : 'bg-amber-50/5 border-gray-150 text-emerald-900 hover:bg-emerald-50'
                        }`}
                      >
                        <div>
                          <span className="block text-xs font-extrabold font-sans leading-tight">{loc.name}</span>
                          <span className="block text-[10px] my-1 opacity-75 truncate">{loc.address}</span>
                        </div>
                        <div className="flex justify-between items-center w-full pt-2 border-t border-white/10 text-[10px] font-mono uppercase tracking-wider">
                          <span>Ages: {loc.ages.includes('weeks') ? '6w - 5y' : '3m - 5y'}</span>
                          <span className="font-extrabold text-amber-400">{loc.careInspectorateRating}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Days of Attendance picker buttons */}
                <div>
                  <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-3 flex justify-between">
                    <span>Days per Week requested</span>
                    <span className="text-emerald-800 font-extrabold text-xs font-mono">{formData.daysNeeded} days</span>
                  </label>
                  <div className="grid grid-cols-5 gap-2.5">
                    {[1, 2, 3, 4, 5].map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setFormData({ ...formData, daysNeeded: day })}
                        className={`py-3 text-center rounded-xl border text-sm font-black cursor-pointer transition-all ${
                          formData.daysNeeded === day
                            ? 'bg-emerald-80s bg-emerald-800 border-emerald-800 text-amber-55 text-white shadow-md'
                            : 'bg-amber-50/5 border-gray-100 text-emerald-900 hover:bg-emerald-50'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons footer */}
                <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-1 px-5 py-3 font-bold text-sm text-emerald-800 hover:text-emerald-950 bg-emerald-50 rounded-full transition cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-6 py-3 font-extrabold text-sm text-white bg-emerald-800 hover:bg-emerald-700 rounded-full shadow-md transition cursor-pointer"
                  >
                    <span>Contact & Visit</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact details and Visit Schedule */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="space-y-6 animate-fadeIn">
                <h3 className="text-lg font-extrabold text-emerald-955 flex items-center gap-2 mb-4 font-sans">
                  <User className="text-emerald-700" size={18} />
                  <span>3. Confirm Contact Details & Tour Timing</span>
                </h3>

                {/* Grid Inputs Parent */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-1.5">
                      Parent's Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Jenkins"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full bg-amber-50/20 border border-gray-250 focus:border-emerald-750 border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                    />
                    {errors.parentName && <p className="text-rose-600 text-xs mt-1 font-bold">{errors.parentName}</p>}
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. david@domain.com"
                      value={formData.parentEmail}
                      onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                      className="w-full bg-amber-50/20 border border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                    />
                    {errors.parentEmail && <p className="text-rose-600 text-xs mt-1 font-bold">{errors.parentEmail}</p>}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 07123 456 789"
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                      className="w-full bg-amber-50/20 border border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                    />
                    {errors.parentPhone && <p className="text-rose-600 text-xs mt-1 font-bold">{errors.parentPhone}</p>}
                  </div>

                  {/* Visit type radio buttons */}
                  <div className="sm:col-span-2 py-1.5 bg-neutral-50 px-4 rounded-xl border border-gray-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-extrabold text-[#064e40] font-sans">Walkthrough Format:</span>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1.5 text-xs text-emerald-900/80 font-bold cursor-pointer select-none">
                        <input
                          type="radio"
                          name="tourType"
                          checked={formData.tourType === 'in-person'}
                          onChange={() => setFormData({ ...formData, tourType: 'in-person' })}
                          className="accent-emerald-800"
                        />
                        <span>In-Person Tour</span>
                      </label>
                      <label className="flex items-center gap-1.5 text-xs text-emerald-900/80 font-bold cursor-pointer select-none">
                        <input
                          type="radio"
                          name="tourType"
                          checked={formData.tourType === 'virtual'}
                          onChange={() => setFormData({ ...formData, tourType: 'virtual' })}
                          className="accent-emerald-800"
                        />
                        <span>Virtual Video</span>
                      </label>
                    </div>
                  </div>

                  {/* Preferred Tour Calendar Date */}
                  <div>
                    <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-1.5">
                      Select visit Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.tourDate}
                      onChange={(e) => setFormData({ ...formData, tourDate: e.target.value })}
                      className="w-full bg-amber-50/20 border border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                    />
                    {errors.tourDate && <p className="text-rose-600 text-xs mt-1 font-bold">{errors.tourDate}</p>}
                  </div>

                  {/* Clock Time slots */}
                  <div>
                    <label className="block text-xs font-bold font-sans text-emerald-900 uppercase tracking-wide mb-1.5">
                      Preferred slot hour
                    </label>
                    <select
                      value={formData.tourTime}
                      onChange={(e) => setFormData({ ...formData, tourTime: e.target.value })}
                      className="w-full bg-amber-50/20 border border-gray-200 focus:border-emerald-700 rounded-xl px-4 py-2.5 text-sm font-semibold text-emerald-900 focus:outline-none transition"
                    >
                      <option value="09:00">09:00 AM </option>
                      <option value="10:00">10:00 AM (Recommended)</option>
                      <option value="11:30">11:30 AM </option>
                      <option value="14:00">02:00 PM </option>
                      <option value="15:30">03:30 PM (Quiet circle)</option>
                    </select>
                  </div>

                </div>

                {/* Legal notice checks and Submit buttons */}
                <div className="pt-6 border-t border-gray-100 flex justify-between items-center gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-1 px-5 py-3 font-bold text-sm text-emerald-800 hover:text-emerald-950 bg-emerald-50 rounded-full transition cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-7 py-3.5 font-extrabold text-sm text-amber-50 bg-emerald-850 bg-emerald-800 hover:bg-emerald-700 rounded-full shadow-lg transition duration-200 cursor-pointer hover:scale-[1.01]"
                  >
                    <CalendarHeart size={15} />
                    <span>Schedule My Tour</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP Success Screen */}
            {step === 'success' && (
              <div className="text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={36} className="stroke-[2.5]" />
                </div>
                
                <p className="text-xs font-mono uppercase tracking-widest text-[#B45309] font-black mb-1">
                  Tour Reservation Confirmed!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 font-sans tracking-tight mb-4">
                  Thank You, {formData.parentName}!
                </h3>
                <p className="text-sm text-emerald-900/70 max-w-lg mx-auto leading-relaxed mb-8">
                  We are delighted to book your private tour at our{' '}
                  <span className="font-extrabold text-emerald-950 underline decoration-amber-400 decoration-3">{listLocation.name}</span>{' '}
                  for <span className="font-extrabold text-emerald-950">{formData.childName}</span> on{' '}
                  <span className="font-extrabold text-emerald-100 bg-emerald-850 bg-emerald-800 px-2 py-0.5 rounded-md text-xs inline-block ml-1 font-mono font-bold">{formData.tourDate}</span> at{' '}
                  <span className="font-extrabold text-emerald-950 font-mono text-sm">{formData.tourTime}</span>.
                </p>

                {/* Information cards and next milestones */}
                <div className="bg-[#fafaf9] border border-gray-150 p-6 rounded-2xl max-w-md mx-auto text-left gap-4 space-y-3.5 mb-8">
                  <p className="text-xs font-extrabold text-emerald-950 font-sans uppercase tracking-wider border-b border-gray-200 pb-2">
                    What happens next?
                  </p>
                  
                  <div className="flex gap-3 text-xs leading-normal">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center flex-shrink-0 font-sans">
                      1
                    </span>
                    <p className="text-emerald-900/80">
                      <span className="font-bold text-emerald-950">Milestone Contact:</span> Clara from our Glasgow registrar team will give you a friendly call at <span className="font-mono text-emerald-950 font-extrabold">{formData.parentPhone}</span> within 2 hours to finalize details.
                    </p>
                  </div>

                  <div className="flex gap-3 text-xs leading-normal">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center flex-shrink-0 font-sans">
                      2
                    </span>
                    <p className="text-emerald-900/80">
                      <span className="font-bold text-emerald-950">Prospect Guide Email:</span> We have sent a complete pricing prospectus, sample hot menus, and council guidelines pack to <span className="font-mono text-emerald-950 font-bold">{formData.parentEmail}</span>.
                    </p>
                  </div>

                  <div className="flex gap-3 text-xs leading-normal">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center flex-shrink-0 font-sans">
                      3
                    </span>
                    <p className="text-emerald-900/80">
                      <span className="font-bold text-emerald-950">Welcome Token:</span> We have set aside a complimentary organic cupcake and custom sensory crayons pack for {formData.childName} to enjoy on arrival.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-100/60 rounded-full hover:bg-emerald-100 transition duration-150 cursor-pointer"
                  >
                    Book for another Child
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('nav-logo');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-2.5 text-xs font-extrabold text-[#fafaf9] bg-[#065f46] hover:bg-emerald-700 rounded-full shadow-md transition cursor-pointer"
                  >
                    Return to Home
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
