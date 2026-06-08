/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NurseryLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  careInspectorateRating: string;
  hours: string;
  ages: string;
  mapUrl?: string; // Standard maps placeholder or coordinate info
}

export interface RoomDetails {
  id: string;
  name: string;
  ageGroup: string;
  ratio: string;
  description: string;
  focusAreas: string[];
  features: { icon: string; title: string; desc: string }[];
  bgClass: string;
}

export interface DailyActivity {
  time: string;
  title: string;
  category: 'welcome' | 'play' | 'study' | 'food' | 'rest';
  description: string;
}

export interface ParentReview {
  id: string;
  parentName: string;
  childAge: string;
  relation: string;
  rating: number;
  date: string;
  text: string;
  location: string;
  avatarSeed: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'fees' | 'admissions' | 'safety' | 'daily';
}

export interface FeeCalculationResult {
  monthlyGross: number;
  monthlyFundingDiscount: number;
  monthlyTaxFreeDiscount: number;
  monthlyNet: number;
  dailyRate: number;
  details: {
    daysPerWeek: number;
    fundingHoursQualified: number;
    hourlyRateApplied: number;
    parentPaysRatio: number;
  };
}
