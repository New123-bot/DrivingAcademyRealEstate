export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Townhouse' | 'Commercial' | 'Mansion';
  status: 'Buy' | 'Rent';
  beds: number;
  baths: number;
  area: string;
  image: string;
  description: string;
  features: string[];
}

export interface DrivingPackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  classes: string;
  target: string;
  features: string[];
  vehicleType: 'Manual & Automatic' | 'Automatic Only' | 'Manual Only' | 'Heavy Duty';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  business: 'Driving School' | 'Real Estate';
  rating: number;
  text: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'driving' | 'property' | 'event' | 'customer';
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// Low-size sample seeds with stunning placeholders/images
export const propertiesData: Property[] = [
  {
    id: 'prop-1',
    title: 'The Golden Crest Villa',
    price: '$2,450,000',
    location: 'Beverly Hills, CA',
    type: 'Villa',
    status: 'Buy',
    beds: 5,
    baths: 6,
    area: '5,800 Sq Ft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    description: 'An architectural masterpiece of pure luxury, combining elegant floor-to-ceiling glass design with a fully heated infinity pool, smart-automation, and masterfully curated interior designs. Surrounded by sweeping foothill views in one of CA\'s most prestigious postcodes.',
    features: ['Infinity Pool', 'Home Automation', 'Wine Cellar', 'Private Cinema', '24/7 Security Gate']
  },
  {
    id: 'prop-2',
    title: 'High-Line Penthouse Suite',
    price: '$12,500 / mo',
    location: 'Midtown Manhattan, NY',
    type: 'Penthouse',
    status: 'Rent',
    beds: 3,
    baths: 3.5,
    area: '3,200 Sq Ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
    description: 'Experience panoramic cityscape vistas from this soaring penthouse duplex on the 48th floor. Boasts absolute luxury, private elevator entry, direct terrace access, solid oak flooring, and custom gold-trimmed brushed metal accents.',
    features: ['Private Elevator', 'Duplex Skyline Deck', 'Concierge Service', 'Chef\'s Kitchen']
  },
  {
    id: 'prop-3',
    title: 'Waterfront Serenade Mansion',
    price: '$5,900,000',
    location: 'Key Biscayne, FL',
    type: 'Mansion',
    status: 'Buy',
    beds: 6,
    baths: 8,
    area: '8,400 Sq Ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    description: 'A spectacular coastal retreat featuring deep-water dockage, seamless indoor-outdoor hosting portals, dynamic high ceilings, and a massive master bedroom deck looking directly over the ocean.',
    features: ['Private Dock', 'Coastal Veranda', 'Separate Guest House', 'Steam Sauna Room']
  },
  {
    id: 'prop-4',
    title: 'Executive Enterprise Landmark',
    price: '$28,000 / mo',
    location: 'Downtown Corporate Loop, IL',
    type: 'Commercial',
    status: 'Rent',
    beds: 0,
    baths: 4,
    area: '12,000 Sq Ft',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-modern open plan corporate space, complete with dual glass conference pods, fully integrated fiber lines, gourmet catering kitchen, and secure high-speed lift nodes. Built for immediate prestige operations.',
    features: ['Glass Conference Pods', 'Integrated Fiber Ops', 'EV Charging Bays', 'BREEAM Certified']
  },
  {
    id: 'prop-5',
    title: 'Sunset Horizon Townhouse',
    price: '$890,000',
    location: 'Sunset Valley, TX',
    type: 'Townhouse',
    status: 'Buy',
    beds: 3,
    baths: 2.5,
    area: '2,400 Sq Ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'A contemporary luxury townhouse utilizing smart modern spacing, high-end solar infrastructure, elegant hardwood textures, and beautiful terrace decks perfect for warm Texas sunset grilling.',
    features: ['Solar Energy Package', 'Rooftop Lounge', 'Double Car Garage', 'Smart Locks']
  },
  {
    id: 'prop-6',
    title: 'Elite Vista Manor',
    price: '$3,800,000',
    location: 'Aspen Hills, CO',
    type: 'Villa',
    status: 'Buy',
    beds: 4,
    baths: 4.5,
    area: '4,900 Sq Ft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    description: 'Nestled on an exclusive private ridge, this lodge-style alpine estate blends organic granite columns with modern steel lines. Immersive floor panels frame breathtaking snowcapped peaks.',
    features: ['Stone Fireplaces', 'Outdoor Hot Tub', 'Heated Driveways', 'Luxury Ski Vault']
  }
];

export const drivingPackagesData: DrivingPackage[] = [
  {
    id: 'pkg-1',
    name: 'Beginner Confidence Core',
    price: '$450',
    duration: '4 Weeks',
    classes: '15 Practical + 5 Theory Labs',
    target: 'Complete beginners starting from scratch',
    features: [
      'Dual-control modern training vehicles',
      'One-on-one professional instructor tutoring',
      'Complete safety simulator mock labs',
      'Comprehensive road theory, signs & code',
      'Official road test booking support'
    ],
    vehicleType: 'Manual & Automatic'
  },
  {
    id: 'pkg-2',
    name: 'Precision Refresher Course',
    price: '$220',
    duration: '1 Week',
    classes: '5 Intense Practice Sessions',
    target: 'Licensed drivers returning to active driving',
    features: [
      'Focus strictly on targeted driving pain-points',
      'Advanced city highway navigation clinics',
      'Precision parallel parking and backing practice',
      'Confidence drills under heavy traffic',
      'Flexible pick-and-drop locations'
    ],
    vehicleType: 'Manual & Automatic'
  },
  {
    id: 'pkg-3',
    name: 'Pro Defensive Driving Clinic',
    price: '$350',
    duration: '2 Weeks',
    classes: '8 Specialty Clinics',
    target: 'Drivers looking to master crash-prevention',
    features: [
      'Skid control and wet tarmac responsive braking',
      'Sudden hazard avoidance techniques',
      'Night-time low-visibility driving exercises',
      'Fuel-efficient driving mechanics tutoring',
      'Recognized insurance-discount certification'
    ],
    vehicleType: 'Automatic Only'
  },
  {
    id: 'pkg-4',
    name: 'Heavy Commercial Fleet Pass',
    price: '$980',
    duration: '6 Weeks',
    classes: '20 Track sessions + 8 Fleet Labs',
    target: 'Aspiring heavy vehicle & distribution operators',
    features: [
      'Rigid truck loading & trailer coupling labs',
      'Air brake and heavy vehicle systems study',
      'Strict multi-point inspection certifications',
      'Industrial road navigation clearance checks',
      'Fast-track commercial department licensing'
    ],
    vehicleType: 'Heavy Duty'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Jonathan Reynolds',
    role: 'Managing Partner, Apex Law',
    business: 'Real Estate',
    rating: 5,
    text: 'Rajiv Chandra redefined our boutique property criteria perfectly. He curated three stellar candidate listings within days, guided structural audits, and secured the Sunset Ridge villa under valuation. Absolutely elite attention!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'test-2',
    name: 'Aishwarya Nair',
    role: 'Software Architect, Intellect Tech',
    business: 'Driving School',
    rating: 5,
    text: 'I had deep phobias of driving on heavy flyovers. The driving school instructors took me through progressive exposure modules, starting on simulators and progressing to peak traffic step-by-step. Now I drive to work with pure poise!',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'test-3',
    name: 'Marcus Sterling',
    role: 'Strategic Investor',
    business: 'Real Estate',
    rating: 5,
    text: 'The portfolio access they provide is truly unmatched. We were seeking off-market commercial properties. The team leveraged deep community roots, matching us directly with the corporate plaza seller safely and smoothly.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Simulated Training Cabin',
    category: 'driving',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-2',
    title: 'Ocean Crest Terraces',
    category: 'property',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-3',
    title: 'Safe Fleet Fleet Array',
    category: 'driving',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-4',
    title: 'Elite Real Estate Showcase Event',
    category: 'event',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-5',
    title: 'Perfect Driver License Ceremony',
    category: 'customer',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-6',
    title: 'The Modern Aspen Lodge',
    category: 'property',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80'
  }
];

export const faqData: FAQItem[] = [
  {
    question: 'How do I schedule my pickup slots for the driving classes?',
    answer: 'Once you book any driving academy package, you access our custom scheduling schedule. You can select your instructor, the training car, and choose dynamic pickup locations directly near your residence or workplace.'
  },
  {
    question: 'Are your driving school training vehicles government certified and insured?',
    answer: 'Yes, absolutely. Every car in our fleet is fitted with certified commercial dual-brakes and features maximum full-cover passenger liability insurance.'
  },
  {
    question: 'Can you assist with the complete driving licensing process?',
    answer: 'We provide comprehensive assistance! This includes processing legal forms, medical declarations, scheduled slot bookings at the registry, and actual accompanying service on test days.'
  },
  {
    question: 'How are high-value real estate purchase contracts managed?',
    answer: 'All transaction cycles are managed securely through verified escrow agencies, fully compliant with national and state laws. We handle contract templates, title disclosures, and formal closing audits seamlessly.'
  },
  {
    question: 'Can I request private, non-listed property showings?',
    answer: 'Yes! We coordinate off-market requests and luxury private showings safely, respecting public or private figure privacy with strict NDA arrangements.'
  }
];

export const drivingTips = [
  {
    title: 'The 3-Second Spacing Safeguard',
    desc: 'Pick an object ahead. Once the car in front passes it, tick off three seconds before your bumper reaches the same post to guarantee complete stopping leeway.',
  },
  {
    title: 'High-Speed Blind Spot Sweeps',
    desc: 'Mirrors capture the landscape, but active chest tilts and rapid shoulder checks are indispensable before crossing high-speed highway divides.',
  },
  {
    title: 'Wet-Surface Hydroplane Recovery',
    desc: 'If tires slip on deep puddles, stay calm. Never slam brakes. Ease the throttle down, keep alignment forward, and let drag decelerate you naturally.',
  },
  {
    title: 'Steering Grip: Dual Parallel 9-and-3',
    desc: 'Place palms symmetrically at the 9 and 3 o\'clock marks. This maintains peak steering range, leverages structural arm rest, and protects from airbag deployment hazards.'
  }
];

export const investmentHighlights = [
  {
    title: 'Steady 8.5% Capital Yield Profiles',
    desc: 'Premium commercial locations in our portfolio deliver stable rental cash-flows exceeding bank indexes by 3x.',
  },
  {
    title: 'Tax-Advantaged Portfolio Structuring',
    desc: 'Leverage tax-deferred status, custom interest deductions, and accelerated physical depreciation protocols.',
  },
  {
    title: 'High-Demand Strategic Hotspots',
    desc: 'Properties chosen boast maximum high-growth public transit proximity, ensuring capital gains growth of up to 15% year-on-year.'
  }
];
