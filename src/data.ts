import { GalleryItem, Amenity, Testimonial, FAQItem, EventType, CateringTier, CostBreakdown, CostPlannerInput } from './types';

export const HERO_IMAGE = "/src/assets/images/lawn_hero_img_1781443967544.jpg";
export const BANQUET_IMAGE = "/src/assets/images/banquet_hall_interior_1781443988713.jpg";

// Additional handpicked high-end image assets from Unsplash with matching context
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: "Kavita's Grand Emerald Meadow",
    category: 'wedding',
    image: HERO_IMAGE,
    description: "The crown jewel: a massive 2-acre, beautifully manicured green lawn framed by old shade banyan trees, lit under starry skies.",
    capacity: "Up to 1,500 Guests",
    highlights: ["2.2 Acres Lush Grass", "Stunning Canopy of Fairy Lights", "Centrally Located Mandap Area"]
  },
  {
    id: 'g2',
    title: "The Regal Glass Banquet Hall",
    category: 'reception',
    image: BANQUET_IMAGE,
    description: "Our double-height pillarless Grand Hall, combining indoor convenience with majestic glass facades looking out onto the garden lawn.",
    capacity: "Up to 800 Guests",
    highlights: ["Double-Height Pillarless Arch", "Hand-crafted Crystal Chandeliers", "Central Air Conditioning"]
  },
  {
    id: 'g3',
    title: "The Celestial Canopy Pavilion",
    category: 'decor',
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    description: "A luxury outdoor canopy setup under cascading strings of glass globes, jasmine flowers, and warm fairy lights.",
    highlights: ["Bespoke Floral Sculptures", "Ambient Mood Lighting", "Signature Entrance Archway"]
  },
  {
    id: 'g4',
    title: "Sensory Gastronomy & Live Stations",
    category: 'gourmet',
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    description: "Artisanal gourmet spreads prepared by award-winning chefs, showcasing interactive theater kitchens, dynamic presentations, and multi-cuisine high-tea lounges.",
    highlights: ["Interactive Hibachi & Tandoor", "Artisanal Mocktail Mixology", "Dessert Souk & Pastry Atelier"]
  },
  {
    id: 'g5',
    title: "Majestic Golden Floral Main Stage",
    category: 'decor',
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=800",
    description: "A breathtaking stage setup rich in deep gold tones, custom-designed velvet lounges, and handpicked white orchids.",
    highlights: ["Intelligent Moving Light Arrays", "Imported Seasonal Orchids", "Plush Regal Seating Structure"]
  },
  {
    id: 'g6',
    title: "Ambient Sunset Cocktail Deck",
    category: 'reception',
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800",
    description: "Our dedicated elevated wooden patio deck for early evening cocktail mixers, featuring contemporary lounge sets and soft fire pits.",
    capacity: "Up to 300 Guests",
    highlights: ["Panoramic Views of Open Lawn", "Fire-Pit Warm Lounges", "Integrated Surround Sound System"]
  }
];

export const AMENITIES: Amenity[] = [
  {
    title: "Two-Acre Emerald Lawn",
    description: "Perfectly manicured Bermuda grass with advanced drainage systems to guarantee a flawless dry lawn experience year-round.",
    iconName: "Lawn",
    highlight: "Capacity: 150 - 1500"
  },
  {
    title: "The Regal Banquet Hall",
    description: "A fully air-conditioned, 12,000 sq.ft. pillarless indoor hall with exquisite Italian marble flooring and premium chandeliers.",
    iconName: "Building",
    highlight: "Capacity: 800 Indoor"
  },
  {
    title: "Gourmet Catering Suites",
    description: "State-of-the-art kitchen facility for on-site caterers with high-pressure gas, refrigeration rooms, and custom server corridors.",
    iconName: "ChefHat",
    highlight: "Multi-Cuisine Production"
  },
  {
    title: "Bridal & Groom Sanctuaries",
    description: "Two independent, lavishly designed pre-event suites with personal washrooms, comfortable makeup vanity tables, and plush seating.",
    iconName: "Sparkles",
    highlight: "Completely Secure & AC"
  },
  {
    title: "White-Glove Parking & Valet",
    description: "Expansive paved parking zone for over 250 cars with professional valet services and a dedicated VIP arrivals portico.",
    iconName: "Car",
    highlight: "250+ Spots with CCTV"
  },
  {
    title: "Smart AV & Illumination",
    description: "Premium pre-rigged lighting trusses, architectural uplighting, and top-tier sound infrastructure to bring any event theme to life.",
    iconName: "Volume2",
    highlight: "Intelligent Event Lights"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan & Kavita Sharma",
    role: "Bride & Groom",
    text: "We hosted our wedding gala at Kavita's Lawn and it was nothing short of a fairytale. The sheer size of the lawn, combined with the magnificent fairy lights and grand glass banquet hall, left our 1,200 guests absolutely spellbound. The coordination team was impeccable!",
    rating: 5,
    eventDate: "March 2026",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    eventType: "Wedding Gala"
  },
  {
    id: "t2",
    name: "Vikram Malhotra",
    role: "VP Marketing, Nexa Corp",
    text: "For our annual corporate awards evening, we transitioned outdoors at Kavita's Lawn. The layout was highly professional, and the premium catering was stellar. Having both a magnificent outdoor deck and a luxury indoor setup made the flow extremely seamless.",
    rating: 5,
    eventDate: "February 2026",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    eventType: "Corporate Celebration"
  },
  {
    id: "t3",
    name: "Ananya Deshmukh",
    role: "Mother of the Bride",
    text: "Planning a luxury wedding from abroad is stressful, but Kavita's Lawn made it simple. Their custom catering and floral decor options made our vision live effortlessly. The private bridal suite was an oasis of calm for my daughter during the makeup, absolutely loved the service.",
    rating: 5,
    eventDate: "April 2026",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=150",
    eventType: "Grand Reception"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "fq1",
    question: "What is the maximum and minimum guest capacity at Kavita's Lawn?",
    answer: "Our emerald lawn can elegantly host between 150 to 1,500 guests for outdoor events, while our Regal indoor Banquet Hall accommodates up to 800 guests. We handle intimate evening mixers and grand thousand-guest galas with equal precision and luxury.",
    category: "facilities"
  },
  {
    id: "fq2",
    question: "Do you offer in-house catering, or can we bring our own chefs?",
    answer: "We offer gold-standard in-house gourmet caterers with bespoke customizable menus. However, we also welcome certified external caterers. If using external chefs, they are granted access to our ultra-modern staging kitchen facility for a small utility setup fee.",
    category: "catering"
  },
  {
    id: "fq3",
    question: "What is the policy for music, live bands, and DJs?",
    answer: "Outdoor music and bands are allowed in our lush gardens until 10:00 PM, after which the sound can seamlessly transition into our sound-insulated Regal indoor Banquet Hall to keep your celebrations going with high-fidelity acoustics.",
    category: "logistics"
  },
  {
    id: "fq4",
    question: "Is there a backup power system in case of grid failure?",
    answer: "Absolutely. Kavita's Lawn is equipped with 100% heavy-duty silent backup generator sets that instantly activate within 3 seconds of a power disruption. There will never be a dark moment during your magical celebrations.",
    category: "facilities"
  },
  {
    id: "fq5",
    question: "How do I secure my preferred date?",
    answer: "We require an initial security deposit of ₹54,400 or 25% of the estimated package (whichever is higher) alongside a signed venue reservation agreement. Since our peak wedding and winter weekends book out up to a year in advance, we suggest reserving dates early.",
    category: "booking"
  }
];

// Flat Rates for venue rental based on event type (in INR)
export const BASE_VENUE_RENTAL: Record<EventType, number> = {
  'Wedding Gala': 261120,
  'Grand Reception': 228480,
  'Engagement Soiree': 152320,
  'Corporate Celebration': 190400,
  'Birthday Celebration': 96000,
  'Private Premium Party': 119680
};

// Catering cost per guest (in INR)
export const CATERING_GOLD_STANDARD: Record<CateringTier, { pricePerGuest: number, description: string, inclusions: string[] }> = {
  'Silver': {
    pricePerGuest: 2432,
    description: "Elite Standard Buffets",
    inclusions: ["3 Hors d'oeuvres", "2 Starters", "3 Main Courses", "2 Desserts", "Signature Welcome Drinks"]
  },
  'Gold': {
    pricePerGuest: 4096,
    description: "Royal Multi-Cuisine Feast",
    inclusions: ["6 Hors d'oeuvres", "4 Live Interactive Counters", "4 Mains (Delectable local & global)", "Artisanal Dessert Souk", "Refined Mocktail Bar"]
  },
  'Platinum': {
    pricePerGuest: 6528,
    description: "Imperial Gourmet Signature Experience",
    inclusions: ["8 Craft Canapes passed around", "Custom Grazing Boards", "6 Interactive Masterclass Live-Stations", "Sommelier-Style Mocktail Pairings", "Gold-Leaf Pastries", "Assigned Table Butler Crew"]
  }
};

// Custom services cost (in INR)
export const CUSTOM_SERVICES: { id: string, name: string, price: number, description: string }[] = [
  {
    id: 'decor',
    name: 'Exquisite Floral Styling & Designer Theme Stage',
    price: 130560,
    description: 'Bespoke fresh floral arrangements, custom photo walls, designer stage setups, and luxury carpeting.'
  },
  {
    id: 'sound',
    name: 'Signature Concert Audio-Visual & Intelligent Moving Lights',
    price: 65280,
    description: 'High-fidelity surround line-array sound, professional DJ deck setup, state-of-the-art visual lights.'
  },
  {
    id: 'valet',
    name: 'Red-Carpet Valet Service & Secure Paved Arrivals Area',
    price: 35200,
    description: 'Professional uniformed valets, secure private parking bays for up to 250 cars, and red carpet walk-up.'
  },
  {
    id: 'bridalsuite',
    name: 'VIP Secured Dual Bridal Sanctuary & AC Groom Lounges',
    price: 27200,
    description: 'Full-day access to two private air-conditioned suites with designer vanity mirrors, fresh fruits, and helpers.'
  },
  {
    id: 'coordinator',
    name: 'Dedicated Luxury Event Planner & Command Assistant',
    price: 76160,
    description: 'A professional lead planner to manage vendor timetables, guest welcomes, stage transitions, and custom needs on-site.'
  }
];

// Calculator implementation
export function calculateEventCost(input: CostPlannerInput): CostBreakdown {
  const venueRental = BASE_VENUE_RENTAL[input.eventType] || 160000;
  
  const cateringRate = CATERING_GOLD_STANDARD[input.cateringTier]?.pricePerGuest || 2432;
  const cateringTotal = cateringRate * input.guestCount;
  
  let servicesTotal = 0;
  input.selectedServices.forEach(serviceId => {
    const service = CUSTOM_SERVICES.find(s => s.id === serviceId);
    if (service) {
      servicesTotal += service.price;
    }
  });
  
  const subtotal = venueRental + cateringTotal + servicesTotal;
  const taxAmount = Math.round(subtotal * 0.12); // 12% luxury taxes and services
  const grandTotal = subtotal + taxAmount;
  
  return {
    venueRental,
    cateringTotal,
    servicesTotal,
    taxAmount,
    grandTotal
  };
}
