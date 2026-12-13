export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'wedding' | 'reception' | 'decor' | 'gourmet';
  image: string;
  description: string;
  capacity?: string;
  highlights?: string[];
}

export interface Amenity {
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  eventDate: string;
  image: string;
  eventType: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'catering' | 'facilities' | 'logistics';
}

export type EventType = 'Wedding Gala' | 'Grand Reception' | 'Engagement Soiree' | 'Corporate Celebration' | 'Birthday Celebration' | 'Private Premium Party';

export type CateringTier = 'Silver' | 'Gold' | 'Platinum';

export interface CostPlannerInput {
  eventType: EventType;
  guestCount: number;
  cateringTier: CateringTier;
  selectedServices: string[];
}

export interface CostBreakdown {
  venueRental: number;
  cateringTotal: number;
  servicesTotal: number;
  taxAmount: number;
  grandTotal: number;
}

export interface InquiryDetails extends CostPlannerInput {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  specialRequests: string;
  breakdown: CostBreakdown;
}
