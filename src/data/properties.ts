import { ASSETS } from './assets';

export type ListingMode = 'buy' | 'rent';
export type PropertyType = 'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse';

export interface PropertyListing {
  id: string;
  title: string;
  mode: ListingMode;
  price: number; // Sale total (INR) or monthly rent (INR)
  location: string; // Neighborhood name
  addressLine: string;
  type: PropertyType;
  beds: number;
  baths: number;
  areaSqFt: number;
  parking: number;
  yearBuilt: number;
  featured: boolean;
  heroImage: string;
  gallery: string[];
  summary: string;
  description: string[];
  amenities: string[];
}

export interface PropertyTypeCard {
  type: PropertyType;
  label: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ClientStory {
  id: string;
  initials: string;
  name: string;
  role: string;
  neighborhood: string;
  rating: number;
  quote: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AboutStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const LOCATIONS = [
  'Indiranagar',
  'Koramangala',
  'Sadashivanagar',
  'Lavelle Road',
  'Whitefield',
  'Jayanagar',
] as const;

export const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Villa',
  'Townhouse',
  'Penthouse',
];

export const PROPERTIES: PropertyListing[] = [
  // BUY (6 featured homes)
  {
    id: 'harbour-court-residence',
    title: 'Harbour Court Residence',
    mode: 'buy',
    price: 28500000,
    location: 'Indiranagar',
    addressLine: '12th Main, Indiranagar, Bengaluru',
    type: 'Apartment',
    beds: 3,
    baths: 3,
    areaSqFt: 2140,
    parking: 2,
    yearBuilt: 2024,
    featured: true,
    heroImage: ASSETS.residence_1,
    gallery: [
      ASSETS.residence_1,
      ASSETS.inside_1,
      ASSETS.inside_2,
      ASSETS.detail_1,
    ],
    summary: 'Corner three-bedroom residence with wrap-around daylight and tree-lined balconies.',
    description: [
      'Positioned on a quiet residential lane just off 12th Main, Harbour Court Residence pairs generous ceiling heights with full-width sliding glass that opens toward mature canopy views.',
      'The living and dining rooms form a calm, connected spine finished in honed limestone and warm oak millwork, while the bedroom wing remains acoustically separated for everyday privacy.',
    ],
    amenities: [
      'Private elevator lobby',
      'Two covered EV bays',
      'Cross-ventilated kitchen',
      'Rooftop walking terrace',
      '24-hour concierge desk',
      'Backup power & rainwater system',
    ],
  },
  {
    id: 'cedar-park-villa',
    title: 'Cedar Park Villa',
    mode: 'buy',
    price: 54000000,
    location: 'Sadashivanagar',
    addressLine: '4th Cross, Sadashivanagar, Bengaluru',
    type: 'Villa',
    beds: 4,
    baths: 5,
    areaSqFt: 3820,
    parking: 3,
    yearBuilt: 2023,
    featured: true,
    heroImage: ASSETS.residence_2,
    gallery: [
      ASSETS.residence_2,
      ASSETS.inside_3,
      ASSETS.detail_2,
      ASSETS.walk_2,
    ],
    summary: 'Detached family villa framed by a landscaped courtyard and double-height living room.',
    description: [
      'Designed around a sheltered central garden, Cedar Park Villa brings garden light into every level without sacrificing privacy from the street.',
      'A ground-floor guest suite makes multigenerational living effortless, while the upper terrace opens directly from the family lounge for quiet mornings and evening gatherings.',
    ],
    amenities: [
      'Landscaped private courtyard',
      'Double-height living hall',
      'Staff quarters & utility deck',
      'Solar water heating',
      'Three-car private porch',
      'Smart perimeter security',
    ],
  },
  {
    id: 'elm-row-townhouse',
    title: 'Elm Row Townhouse',
    mode: 'buy',
    price: 36500000,
    location: 'Koramangala',
    addressLine: '3rd Block, Koramangala, Bengaluru',
    type: 'Townhouse',
    beds: 3,
    baths: 4,
    areaSqFt: 2680,
    parking: 2,
    yearBuilt: 2024,
    featured: true,
    heroImage: ASSETS.residence_3,
    gallery: [
      ASSETS.residence_3,
      ASSETS.inside_4,
      ASSETS.inside_5,
      ASSETS.detail_1,
    ],
    summary: 'Three-level contemporary townhouse with a sky-lit stair and shaded patio.',
    description: [
      'Elm Row balances independent living with the security of a six-home enclave. Natural timber screens soften afternoon sun across the west facade while keeping interiors bright.',
      'The top level serves flexibly as a study or third bedroom suite with its own terrace, suited for households who work from home regularly.',
    ],
    amenities: [
      'Skylit central staircase',
      'Gated 6-home enclave',
      'Shaded dining patio',
      'Dedicated home office floor',
      'Built-in storage throughout',
      'Rainwater recharge pit',
    ],
  },
  {
    id: 'lavelle-sky-penthouse',
    title: 'Lavelle Sky Penthouse',
    mode: 'buy',
    price: 69000000,
    location: 'Lavelle Road',
    addressLine: 'Lavelle Road, Central Bengaluru',
    type: 'Penthouse',
    beds: 4,
    baths: 4,
    areaSqFt: 4250,
    parking: 3,
    yearBuilt: 2025,
    featured: true,
    heroImage: ASSETS.residence_4,
    gallery: [
      ASSETS.residence_4,
      ASSETS.inside_6,
      ASSETS.inside_1,
      ASSETS.walk_5,
    ],
    summary: 'Full-floor top residence with panoramic park views and a private wrap terrace.',
    description: [
      'Occupying the entire top level above the city skyline, Lavelle Sky Penthouse offers uninterrupted eastern daylight and direct elevator entry into a quiet gallery foyer.',
      'Designed for effortless entertaining, the living room steps out onto a landscaped terrace while the primary suite includes a dressing lounge and sunlit bath.',
    ],
    amenities: [
      'Full-floor private access',
      'Wrap-around sky terrace',
      'Acoustic triple glazing',
      'Climate-controlled pantry',
      'Residents lap pool',
      'Three basement EV bays',
    ],
  },
  {
    id: 'meadow-lane-residence',
    title: 'Meadow Lane Residence',
    mode: 'buy',
    price: 19200000,
    location: 'Whitefield',
    addressLine: 'Varthur Road, Whitefield, Bengaluru',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    areaSqFt: 1560,
    parking: 1,
    yearBuilt: 2024,
    featured: true,
    heroImage: ASSETS.residence_5,
    gallery: [
      ASSETS.residence_5,
      ASSETS.inside_2,
      ASSETS.inside_5,
      ASSETS.detail_2,
    ],
    summary: 'Efficient two-bedroom apartment overlooking landscaped green courts.',
    description: [
      'Planned for low wasted circulation, Meadow Lane Residence delivers generous room proportions and an uninterrupted balcony facing internal gardens.',
      'Located ten minutes from major workplaces and metro access, it suits both end-users and long-term investors looking for steady rental demand.',
    ],
    amenities: [
      'Garden-facing balcony',
      'Clubhouse & reading lounge',
      'Fitness studio & lap pool',
      'Dedicated cycle parking',
      'Intercom & video entry',
      '100% power backup',
    ],
  },
  {
    id: 'banyan-grove-villa',
    title: 'Banyan Grove Villa',
    mode: 'buy',
    price: 46500000,
    location: 'Jayanagar',
    addressLine: '4th Block, Jayanagar, Bengaluru',
    type: 'Villa',
    beds: 4,
    baths: 4,
    areaSqFt: 3290,
    parking: 2,
    yearBuilt: 2022,
    featured: true,
    heroImage: ASSETS.residence_6,
    gallery: [
      ASSETS.residence_6,
      ASSETS.inside_3,
      ASSETS.inside_4,
      ASSETS.detail_1,
    ],
    summary: 'Warm stone-and-timber home set along a peaceful, tree-shaded boulevard.',
    description: [
      'Banyan Grove combines the quiet charm of Jayanagar with crisp modern interiors. Wide eaves shelter the verandahs during monsoon season while encouraging natural airflow.',
      'All four bedrooms receive soft daylight from at least two directions, anchored by a spacious upper family room ideal for quiet evenings.',
    ],
    amenities: [
      'Deep shaded verandahs',
      'Walk-in wardrobe suite',
      'Integrated water filtration',
      'Rooftop solar array',
      'Private garden border',
      'Covered two-car garage',
    ],
  },

  // RENT (6 featured rentals)
  {
    id: 'veranda-suite-indiranagar',
    title: 'Veranda Suite 100ft',
    mode: 'rent',
    price: 92000,
    location: 'Indiranagar',
    addressLine: 'Defence Colony, Indiranagar, Bengaluru',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    areaSqFt: 1480,
    parking: 1,
    yearBuilt: 2023,
    featured: true,
    heroImage: ASSETS.inside_1,
    gallery: [
      ASSETS.inside_1,
      ASSETS.residence_1,
      ASSETS.detail_1,
      ASSETS.walk_3,
    ],
    summary: 'Semi-furnished two-bedroom apartment with wide balcony and morning sun.',
    description: [
      'Set in leafy Defence Colony, this well-kept residence features fitted wardrobes, a modular kitchen with chimney, and quiet bedroom acoustics.',
      'Ideal for professionals or couples seeking immediate move-in readiness close to cafes, parks, and the metro line.',
    ],
    amenities: [
      'Semi-furnished interiors',
      'Modular kitchen included',
      'Reserved covered parking',
      '24-hour security',
      'Lift with power backup',
      'Quiet residential lane',
    ],
  },
  {
    id: 'oak-terrace-loft',
    title: 'Oak Terrace Residence',
    mode: 'rent',
    price: 145000,
    location: 'Lavelle Road',
    addressLine: 'Vittal Mallya Road, Lavelle Road, Bengaluru',
    type: 'Penthouse',
    beds: 3,
    baths: 3,
    areaSqFt: 2380,
    parking: 2,
    yearBuilt: 2024,
    featured: true,
    heroImage: ASSETS.inside_2,
    gallery: [
      ASSETS.inside_2,
      ASSETS.residence_4,
      ASSETS.detail_2,
      ASSETS.walk_1,
    ],
    summary: 'Bright top-floor suite steps from Cubbon Park with expansive terrace seating.',
    description: [
      'Elevated above the treetops near Vittal Mallya Road, Oak Terrace pairs minimal stone finishes with ample built-in storage and floor-to-ceiling glazing.',
      'Offered unfurnished or semi-furnished on a 12-month renewable lease with direct owner maintenance coordination.',
    ],
    amenities: [
      'Private terrace lounge',
      'Two covered parking spots',
      'Central air-conditioning',
      'Fitness room access',
      'Concierge parcel desk',
      'Full power backup',
    ],
  },
  {
    id: 'parkview-courtyard-home',
    title: 'Parkview Courtyard Home',
    mode: 'rent',
    price: 168000,
    location: 'Koramangala',
    addressLine: '1st Block, Koramangala, Bengaluru',
    type: 'Townhouse',
    beds: 3,
    baths: 3,
    areaSqFt: 2540,
    parking: 2,
    yearBuilt: 2022,
    featured: true,
    heroImage: ASSETS.inside_3,
    gallery: [
      ASSETS.inside_3,
      ASSETS.residence_3,
      ASSETS.inside_5,
      ASSETS.walk_4,
    ],
    summary: 'Gated row house with a private garden deck and serene study room.',
    description: [
      'Spread across three sunlit levels, Parkview Courtyard Home offers generous separation between living, sleeping, and work areas.',
      'Freshly painted and serviced ahead of handover, complete with landscaped entry beds and solar hot water.',
    ],
    amenities: [
      'Private entry garden',
      'Dedicated study room',
      'Solar water heating',
      'Gated enclave security',
      'Utility terrace & store',
      'Pet-friendly lease option',
    ],
  },
  {
    id: 'silver-leaf-villa-rent',
    title: 'Silver Leaf Villa',
    mode: 'rent',
    price: 225000,
    location: 'Sadashivanagar',
    addressLine: 'Armane Nagar, Sadashivanagar, Bengaluru',
    type: 'Villa',
    beds: 4,
    baths: 4,
    areaSqFt: 3450,
    parking: 2,
    yearBuilt: 2023,
    featured: true,
    heroImage: ASSETS.inside_4,
    gallery: [
      ASSETS.inside_4,
      ASSETS.residence_2,
      ASSETS.detail_1,
      ASSETS.walk_2,
    ],
    summary: 'Independent family villa with manicured lawn and quiet residential street.',
    description: [
      'Available on a long-term corporate or family lease, Silver Leaf Villa balances formal entertaining spaces with comfortable everyday family rooms.',
      'Includes full kitchen appliances, wardrobe systems in every bedroom, and a shaded garden terrace.',
    ],
    amenities: [
      'Private lawn & patio',
      'Fitted kitchen appliances',
      'Separate staff quarters',
      'Two-car covered bay',
      'Perimeter CCTV & alarm',
      'Quiet cul-de-sac street',
    ],
  },
  {
    id: 'canopy-living-whitefield',
    title: 'Canopy Court Apartment',
    mode: 'rent',
    price: 68000,
    location: 'Whitefield',
    addressLine: 'Brookefield, Whitefield, Bengaluru',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    areaSqFt: 1390,
    parking: 1,
    yearBuilt: 2023,
    featured: true,
    heroImage: ASSETS.inside_5,
    gallery: [
      ASSETS.inside_5,
      ASSETS.residence_5,
      ASSETS.detail_2,
      ASSETS.walk_5,
    ],
    summary: 'Light-filled two-bedroom lease inside a calm, walkable community.',
    description: [
      'Featuring wide balconies, modern cabinetry, and unobstructed park views, Canopy Court simplifies weekday commutes without feeling crowded.',
      'Maintenance charges and clubhouse access are transparently outlined prior to signing.',
    ],
    amenities: [
      'Clubhouse & pool access',
      'Covered stilt parking',
      'Modular wardrobes',
      'Children’s play lawn',
      '24/7 gated entry',
      'High-speed fibre ready',
    ],
  },
  {
    id: 'south-terrace-jayanagar',
    title: 'South Terrace Home',
    mode: 'rent',
    price: 112000,
    location: 'Jayanagar',
    addressLine: '3rd Block East, Jayanagar, Bengaluru',
    type: 'Townhouse',
    beds: 3,
    baths: 3,
    areaSqFt: 2180,
    parking: 2,
    yearBuilt: 2024,
    featured: true,
    heroImage: ASSETS.inside_6,
    gallery: [
      ASSETS.inside_6,
      ASSETS.residence_6,
      ASSETS.detail_1,
      ASSETS.walk_3,
    ],
    summary: 'Newly completed duplex townhouse overlooking quiet heritage avenues.',
    description: [
      'Thoughtful natural ventilation and timber detailing define this three-bedroom lease close to schools, local markets, and neighbourhood parks.',
      'Both balconies are oriented to catch morning breezes while avoiding harsh afternoon glare.',
    ],
    amenities: [
      'Duplex layout with terrace',
      'Natural stone flooring',
      'Two covered car bays',
      'Backup inverter wiring',
      'Dedicated laundry alcove',
      'Close to parks & schools',
    ],
  },
];

export const PROPERTY_TYPE_CARDS: PropertyTypeCard[] = [
  {
    type: 'Apartment',
    label: 'Apartments',
    description: 'Sunlit layouts in calm, well-connected residential enclaves.',
    image: ASSETS.location_1,
  },
  {
    type: 'Villa',
    label: 'Villas',
    description: 'Detached family homes framed by private gardens and courtyards.',
    image: ASSETS.location_2,
  },
  {
    type: 'Townhouse',
    label: 'Townhouses',
    description: 'Multi-level residences balancing privacy and community security.',
    image: ASSETS.location_3,
  },
  {
    type: 'Penthouse',
    label: 'Penthouses',
    description: 'Top-floor sanctuaries with expansive terraces and skyline light.',
    image: ASSETS.location_4,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Share your budget, preferred lanes, and must-haves. We send a tight shortlist with honest notes on light, noise, and value.',
  },
  {
    number: '02',
    title: 'Visit',
    description:
      'Tour homes at your pace with one advisor who knows the building history, association rules, and surrounding streets.',
  },
  {
    number: '03',
    title: 'Offer',
    description:
      'Review comparable sales or rents side by side so you negotiate calmly with clear paperwork and realistic timelines.',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'From title checks and lease clauses to keys and utility transfers, we stay with you until you are comfortably moved in.',
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: 'story-1',
    initials: 'A.R.',
    name: 'Ananya Rao',
    role: 'Purchased a 3 BHK',
    neighborhood: 'Indiranagar',
    rating: 5,
    quote:
      'Every viewing felt curated instead of rushed. Northlane flagged a ventilation concern on a flat we almost loved, then found us Harbour Court two weeks later.',
    image: ASSETS.walk_1,
  },
  {
    id: 'story-2',
    initials: 'K.M.',
    name: 'Karthik Menon',
    role: 'Leased a Townhouse',
    neighborhood: 'Koramangala',
    rating: 5,
    quote:
      'Moving cities is exhausting, yet our entire lease—from video walkthrough to final agreement—was handled clearly with zero surprise charges.',
    image: ASSETS.walk_2,
  },
  {
    id: 'story-3',
    initials: 'S.D.',
    name: 'Shruti & Dev Nair',
    role: 'Sold a Family Villa',
    neighborhood: 'Sadashivanagar',
    rating: 5,
    quote:
      'Their valuation was grounded in actual street comps rather than inflated promises. We closed with qualified buyers in under sixty days.',
    image: ASSETS.walk_3,
  },
  {
    id: 'story-4',
    initials: 'P.K.',
    name: 'Pranav Kulkarni',
    role: 'Purchased an Apartment',
    neighborhood: 'Whitefield',
    rating: 5,
    quote:
      'Having one point of contact through legal checks and bank coordination kept the whole purchase calm and predictable from start to finish.',
    image: ASSETS.walk_4,
  },
  {
    id: 'story-5',
    initials: 'M.S.',
    name: 'Meera Sundaram',
    role: 'Leased a Penthouse',
    neighborhood: 'Lavelle Road',
    rating: 5,
    quote:
      'They listened closely to how we actually live—morning light, quiet street, walkability—and showed us just four homes, two of which were spot on.',
    image: ASSETS.walk_5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the listings and prices on this site verified?',
    answer:
      'This website is a presentation demo featuring curated sample properties, illustrative pricing, and sample reviews. On live deployments, every listing is verified directly with owners and cross-checked for title clarity before publication.',
  },
  {
    id: 'faq-2',
    question: 'How do I schedule a private property visit?',
    answer:
      'Use the "Book a visit" button in the header, the enquiry card on any listing page, or reach us directly via phone or WhatsApp. We coordinate single-window visits at times that fit your schedule.',
  },
  {
    id: 'faq-3',
    question: 'Do you help with home loans and legal checks?',
    answer:
      'Yes. For home buyers, our advisory team coordinates with independent property lawyers for title and compliance review, and connects you with partner banks for transparent loan comparisons.',
  },
  {
    id: 'faq-4',
    question: 'How does the property valuation process work for sellers?',
    answer:
      'Submit your property details on the Sell page. An advisor reviews recent comparable sales in your lane, building age, orientation, and finish level, then shares a grounded valuation range with a suggested go-to-market plan.',
  },
  {
    id: 'faq-5',
    question: 'What are typical lease terms for rental homes?',
    answer:
      'Most residential leases run for 11 months with a renewable option and standard security deposit terms clearly listed upfront prior to signing. Maintenance inclusions are confirmed in writing before handover.',
  },
];

export const ABOUT_STATS: AboutStat[] = [
  {
    id: 'stat-homes',
    value: 340,
    suffix: '+',
    label: 'Homes matched',
    note: 'Sample figure across sales and leases',
  },
  {
    id: 'stat-years',
    value: 12,
    suffix: ' yrs',
    label: 'Local market focus',
    note: 'Sample advisory experience',
  },
  {
    id: 'stat-days',
    value: 48,
    suffix: ' days',
    label: 'Median time to close',
    note: 'Sample benchmark for listed homes',
  },
];
