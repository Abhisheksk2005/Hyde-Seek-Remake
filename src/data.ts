/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NurseryLocation, RoomDetails, DailyActivity, ParentReview, FAQItem } from './types';

export const LOCATIONS: NurseryLocation[] = [
  {
    id: 'west-end',
    name: 'West End Nursery',
    address: '15 Highburgh Road, West End, G12 9YB',
    city: 'Glasgow',
    phone: '0141 334 1121',
    email: 'westend@hydenseeknurseries.co.uk',
    careInspectorateRating: 'Very Good (5/6)',
    hours: '8:00 AM - 6:00 PM',
    ages: '6 weeks to 5 years',
  },
  {
    id: 'shawlands',
    name: 'Shawlands Nursery',
    address: '22 Waverley Gardens, Shawlands, G41 2DJ',
    city: 'Glasgow South',
    phone: '0141 632 2252',
    email: 'shawlands@hydenseeknurseries.co.uk',
    careInspectorateRating: 'Excellent (6/6)',
    hours: '8:00 AM - 6:00 PM',
    ages: '6 weeks to 5 years',
  },
  {
    id: 'giffnock',
    name: 'Giffnock Nursery',
    address: '8 Ayr Road, Giffnock, G46 6RY',
    city: 'East Renfrewshire',
    phone: '0141 620 3341',
    email: 'giffnock@hydenseeknurseries.co.uk',
    careInspectorateRating: 'Very Good (5/6)',
    hours: '8:00 AM - 6:00 PM',
    ages: '3 months to 5 years',
  },
  {
    id: 'bearsden',
    name: 'Bearsden Nursery',
    address: '47 Drymen Road, Bearsden, G61 2RL',
    city: 'East Dunbartonshire',
    phone: '0141 942 5521',
    email: 'bearsden@hydenseeknurseries.co.uk',
    careInspectorateRating: 'Excellent (6/6)',
    hours: '8:00 AM - 6:00 PM',
    ages: '6 weeks to 5 years',
  }
];

export const ROOMS: RoomDetails[] = [
  {
    id: 'baby-room',
    name: 'The Nest (Baby Room)',
    ageGroup: '6 Weeks - 2 Years',
    ratio: '1 Staff member to 3 Babies (1:3)',
    description: 'A serene, warm, and highly sensory environment designed to mimic home-like comfort. We focus on emotional security, sensory discovery, and responsive care to support early motor and social milestones.',
    focusAreas: [
      'Sensory & tactile exploration',
      'Attachment & emotional warmth',
      'Early speech & sound imitation',
      'Gentle physical development & motor skills'
    ],
    features: [
      { icon: 'Smile', title: 'Nurturing Key Person', desc: 'A dedicated carer who forms a primary attachment with your baby, ensuring routines match their home schedule perfectly.' },
      { icon: 'Sparkles', title: 'Sensory Exploration', desc: 'Heated soft play zones, light tables, and high-contrast projection sensory areas.' },
      { icon: 'Moon', title: 'Dedicated Sleep Haven', desc: 'A peaceful, temperature-controlled, dark-sky sleep room with individual wooden cots.' }
    ],
    bgClass: 'bg-emerald-50/70 border-emerald-100 text-emerald-900'
  },
  {
    id: 'toddler-room',
    name: 'Tiny Explorers (Toddler Room)',
    ageGroup: '2 - 3 Years',
    ratio: '1 Staff member to 5 Toddlers (1:5)',
    description: 'A high-energy, immersive room featuring rich child-led zones. Our focus turns to language development, cooperative play, active physical exploration, and encouraging independent actions.',
    focusAreas: [
      'Language expansion & storytelling',
      'Social sharing & collaborative play',
      'Creative arts, painting & building',
      'Confidence, self-care & potty training support'
    ],
    features: [
      { icon: 'Palette', title: 'Messy Play Zone', desc: 'A dedicated tiled studio for finger painting, clay sculpting, sand casting, and water play.' },
      { icon: 'TreePine', title: 'Outdoor Discovery', desc: 'Direct access to our safe, secure, specialized toddler garden with organic sensory trails.' },
      { icon: 'BookOpen', title: 'Bilingual & Music Play', desc: 'Short, fun daily French language sessions and creative rhythm/movement play.' }
    ],
    bgClass: 'bg-amber-50/70 border-amber-100 text-amber-900'
  },
  {
    id: 'preschool-room',
    name: 'Pre-School Academy',
    ageGroup: '3 - 5 Years',
    ratio: '1 Staff member to 8 Children (1:8)',
    description: 'A stimulating, play-centered academy preparing children for their future transition to primary school. We spark active curiosity in maths, early phonics, science, nature crafts, and global empathy.',
    focusAreas: [
      'Early phonics, reading & writing foundations',
      'STEM exploration, patterns & counting',
      'Advanced physical skills & woodcraft safety',
      'Global mindfulness, emotional sharing & group projects'
    ],
    features: [
      { icon: 'GraduationCap', title: 'School Readiness', desc: 'Comprehensive curriculum following the Curriculum for Excellence, making the primary 1 transition seamless.' },
      { icon: 'Compass', title: 'Forest & Wood Craft', desc: 'Weekly outdoor education focusing on risky play safety, bug hunting, and campfire roasting.' },
      { icon: 'Laptop', title: 'Tech-Curious Play', desc: 'Monitored interactive touch screens introducing early coding concepts and logical problem-solving.' }
    ],
    bgClass: 'bg-pink-50/70 border-pink-100 text-pink-900'
  }
];

export const DAILY_ACTIVITIES: DailyActivity[] = [
  {
    time: '08:00 - 09:00',
    title: 'Warm Welcome & Healthy Breakfast',
    category: 'welcome',
    description: 'Children arrive and settle in. We share a nutritious breakfast with organic fruit, porridge, or wholemeal toast while discussing the daily agenda.'
  },
  {
    time: '09:00 - 10:15',
    title: 'Morning Gathering & Focused Play',
    category: 'study',
    description: 'A cozy circle time with stories, songs, and sensory play. Children choose interest-based activities, such as building blocks, puzzles, or early writing crafts.'
  },
  {
    time: '10:15 - 10:30',
    title: 'Hydration & Organic Snack Time',
    category: 'food',
    description: 'Recharging with fresh milk or water and a healthy portion of vegetables, fruits, and homemade healthy crackers.'
  },
  {
    time: '10:30 - 12:00',
    title: 'Nature Explorers (Outdoor Play)',
    category: 'play',
    description: 'We bundle up and head out! Daily mud-kitchen, climbing frames, forest school skills, bug hunts, or planting garden seeds in our fully secure grounds.'
  },
  {
    time: '12:00 - 13:00',
    title: 'Chef-Prepared Nutritious Hot Lunch',
    category: 'food',
    description: 'A balanced, freshly cooked two-course lunch prepared by our onsite chef. Today is mild coconut chicken curry with jasmine rice and vanilla pear compote.'
  },
  {
    time: '13:00 - 14:30',
    title: 'Naps, Cozy Rest & Calm Time',
    category: 'rest',
    description: 'Babies sleep comfortably in dedicated dark-sky cot rooms. Older children enjoy meditation, soothing classical music, audio stories, or quiet puzzle books.'
  },
  {
    time: '14:30 - 15:30',
    title: 'Creative Art Studio & French Fun',
    category: 'study',
    description: 'Interactive creative painting (drawing on glass, marble runs, pottery) mixed with a playful 15-minute French lesson containing songs, puppets, and gestures.'
  },
  {
    time: '15:30 - 16:30',
    title: 'Sensory Science & Physical Fun',
    category: 'play',
    description: 'Hands-on experiments (volcanoes, floating/sinking, light-prism shadows) or indoor active coordination games, dance, and creative physical drama.'
  },
  {
    time: '16:30 - 17:00',
    title: 'Hearty Late Afternoon High Tea',
    category: 'food',
    description: 'A light, healthy meal such as vegetable soup with sourdough bread, or build-your-own wraps, keeping tummy tanks full until home time.'
  },
  {
    time: '17:00 - 18:00',
    title: 'Quiet Reflections & Home Connections',
    category: 'welcome',
    description: 'Calm table-top games, storytelling session, and active updates logged in the "Famly" app for parents to review milestones. Home time begins!'
  }
];

export const TESTIMONIALS: ParentReview[] = [
  {
    id: 't1',
    parentName: 'Sarah Jenkins',
    childAge: '2.5 years',
    relation: 'Mother of Oliver',
    rating: 5,
    date: 'April 2026',
    text: "Hyde & Seek has been an absolute game-changer for our family. Oliver literally runs through the gates every morning with a massive grin. The staff's updates on the Famly app are so extensive – we feel connected to his day every hour. The outdoor muddy kitchen is his absolute favorite place!",
    location: 'Bearsden',
    avatarSeed: 'sarah-j'
  },
  {
    id: 't2',
    parentName: 'David & Michael Roy',
    childAge: '14 months',
    relation: 'Parents of Sophia',
    rating: 5,
    date: 'May 2026',
    text: "Starting our 10-month-old at Sophia's age felt terrifying, but the settling-in sessions at the Nest Baby Room were incredibly reassuring. Her key worker, Chloe, has become her second favorite person! Her weaning has been fully supported with creative recipes from the onsite chef. We couldn't ask for a more nurturing space.",
    location: 'West End',
    avatarSeed: 'sophia-m'
  },
  {
    id: 't3',
    parentName: 'Gemma Macallister',
    childAge: '4 years',
    relation: 'Mother of Isabella',
    rating: 5,
    date: 'June 2026',
    text: "As Isabella approaches primary school, we are amazed at her confidence. Her pre-school curriculum is so engaging; she is already forming phonetic sounds and counting sets easily. Her weekly Forest School trips where she learns about plants and teamwork are just incredible. Five stars for the Care Inspectorate, and six stars from us!",
    location: 'Shawlands',
    avatarSeed: 'gemma-m'
  },
  {
    id: 't4',
    parentName: 'Marcus Bennett',
    childAge: '3 years',
    relation: 'Father of Theo',
    rating: 5,
    date: 'March 2026',
    text: 'What stands out at Hyde & Seek is the safe, home-like environment paired with professional structure. You can tell the team genuinely loves what they do. The facilities are beautifully redesigned, extremely clean, and full of natural sensory toys rather than cheap plastic.',
    location: 'Giffnock',
    avatarSeed: 'theodor-b'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'How do you structure the settling-in process for new starters?',
    answer: 'We provide a complimentary, personalized 3-stage settling-in procedure to ensure your child feels entirely comfortable. Typically, Stage 1 is a 1-hour session together with a parent. Stage 2 is a 2-hour session where your child plays independently while you relax in our reception area. Stage 3 is a half-day session including lunch, allowing your child to experience the full nursery routine.',
    category: 'general'
  },
  {
    id: 'f2',
    question: 'What government funding is available for childcare, and how do you process it?',
    answer: 'In Scotland, all 3 and 4-year-olds (and qualifying 2-year-olds) are eligible for 1,140 hours of funded childcare per year (equivalent to approx 30 hours per week during term-time or 22.8 hours per week fully-stretched over 50 weeks). We are an approved partnership provider with local councils, and our administrative team processes all funding directly on your invoice. You can use our Fee Calculator below to estimate your net monthly cost.',
    category: 'fees'
  },
  {
    id: 'f3',
    question: 'How do you ensure child safety and security at the nurseries?',
    answer: 'Safety is our absolute priority. All entries feature double-security airlocks, high-definition video doorbells, and strict biometric/passcode access controls. No visitor is ever left unsupervised. Every single staff member undergoes formal PVG checks (Protecting Vulnerable Groups), and we maintain high staff-to-child eyes-on ratios exceeding government regulations during transitions.',
    category: 'safety'
  },
  {
    id: 'f4',
    question: 'How do we get daily updates on our child’s milestones, meals, and nap times?',
    answer: 'We utilize the award-winning "Famly" parent communication app. Our educators log your child’s meals, fluid intake, nap durations, and potty training updates in real time. We also upload beautiful photographs showcasing their play milestones, learning progress, and creative projects, so you never miss a moment of their development.',
    category: 'daily'
  },
  {
    id: 'f5',
    question: 'Can you cater to children with severe food allergies or medical requirements?',
    answer: 'Absolutely. Our professional onsite chefs prepare all foods from scratch in state-of-the-art kitchens. We coordinate direct parent consultation sessions prior to enrollment to create a detailed medical profile. Food-allergy children are provided with color-coded placemats and specialized, allergy-safe dishes matching the daily menu options closely so they never feel singled out.',
    category: 'safety'
  },
  {
    id: 'f6',
    question: 'What are your opening hours and term dates?',
    answer: 'We are open Monday to Friday from 8:00 AM to 6:00 PM. We are open 50 weeks a year, closing only for 2 weeks over the Christmas and New Year period, as well as selected local bank holidays. We offer both half-day sessions (8am–1pm or 1pm–6pm) and full-day sessions (8am–6pm) to fit your schedule.',
    category: 'general'
  }
];
