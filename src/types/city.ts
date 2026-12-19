export type Language = 'en' | 'si';

export type ViewId =
  | 'home'
  | 'about'
  | 'attractions'
  | 'city-guide'
  | 'directory'
  | 'transport'
  | 'map'
  | 'gallery'
  | 'events'
  | 'planner'
  | 'contact'
  | 'admin';

export interface BilingualText {
  en: string;
  si: string;
}

export type AttractionCategory = 'heritage' | 'nature' | 'wildlife' | 'archaeology' | 'viewpoint';

export interface Attraction {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  historicalImportance: BilingualText;
  visitorInfo: BilingualText;
  etiquette: BilingualText;
  locationText: BilingualText;
  category: AttractionCategory;
  isRegional: boolean;
  distanceFromDambullaKm: number;
  directionText: BilingualText;
  coordinates: { lat: number; lng: number };
  image?: string;
  plateCode: string;
  plateTone: 'emerald' | 'gold' | 'earth' | 'sand';
  sourceRef: string;
  sourceUrl?: string;
  nearbyIds: string[];
  suggestedDurationHours: number;
  featured: boolean;
  published: boolean;
}

export type DirectoryGroup = 'accommodation' | 'dining' | 'business';

export type AccommodationCategory =
  | 'luxury'
  | 'boutique'
  | 'resort'
  | 'guesthouse'
  | 'budget'
  | 'ecolodge';

export type DiningCategory =
  | 'srilankan'
  | 'traditional'
  | 'cafe'
  | 'family'
  | 'juicebar'
  | 'village';

export type BusinessCategory =
  | 'hotels'
  | 'restaurants'
  | 'shops'
  | 'supermarkets'
  | 'hospitals'
  | 'medical'
  | 'pharmacies'
  | 'banks'
  | 'atms'
  | 'fuel'
  | 'vehicle'
  | 'education'
  | 'professional'
  | 'tourist';

export interface DirectoryListing {
  id: string;
  name: BilingualText;
  group: DirectoryGroup;
  category: AccommodationCategory | DiningCategory | BusinessCategory;
  description: BilingualText;
  location: BilingualText;
  coordinates?: { lat: number; lng: number };
  facilities?: BilingualText[];
  contactPhone: string | null; // null renders honest "Information coming soon"
  websiteUrl: string | null;
  bookingUrl: string | null;
  priceNote: BilingualText | null;
  verificationStatus: 'verified-public' | 'landmark-unverified-contact' | 'community-submitted';
  sourceNote?: string;
  image?: string;
  featured: boolean;
  published: boolean;
}

export type GalleryCategory =
  | 'heritage'
  | 'nature'
  | 'wildlife'
  | 'temples'
  | 'culture'
  | 'city'
  | 'agriculture'
  | 'events';

export interface GalleryItem {
  id: string;
  title: BilingualText;
  caption: BilingualText;
  category: GalleryCategory;
  image?: string;
  plateCode: string;
  plateTone: 'emerald' | 'gold' | 'earth' | 'sand';
  credit: string;
  yearNote?: string;
  published: boolean;
}

export type EventCategory = 'cultural' | 'religious' | 'tourism' | 'community' | 'announcement';

export interface NewsEvent {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  category: EventCategory;
  dateLabel: BilingualText;
  publishedDate: string;
  source: string;
  isAnnualCalendar: boolean;
  published: boolean;
}

export interface TimelineEntry {
  id: string;
  era: BilingualText;
  title: BilingualText;
  detail: BilingualText;
  source: string;
}

export interface MapLocation {
  id: string;
  name: BilingualText;
  category:
    | 'heritage'
    | 'attractions'
    | 'hotels'
    | 'restaurants'
    | 'hospitals'
    | 'pharmacies'
    | 'banks'
    | 'atms'
    | 'fuel'
    | 'shopping'
    | 'transit';
  lat: number;
  lng: number;
  description: BilingualText;
  isRegional?: boolean;
  attractionId?: string;
  note?: BilingualText;
}

export interface TransportRoute {
  id: string;
  origin: BilingualText;
  destination: BilingualText;
  corridor: string;
  approxDistanceKm: number;
  modes: ('bus' | 'rail' | 'taxi' | 'car')[];
  guidance: BilingualText;
}

export interface PublicServiceItem {
  id: string;
  name: BilingualText;
  category: 'emergency' | 'healthcare' | 'education' | 'government' | 'community';
  contact: string | null;
  detail: BilingualText;
  verifyNote: BilingualText;
}

export interface ItineraryStop {
  attractionId: string;
  day: 1 | 2 | 3;
  slot: 'morning' | 'midday' | 'afternoon';
  note?: string;
}

export interface SuggestedPlan {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  days: number;
  stops: ItineraryStop[];
}

export interface InquirySubmission {
  id: string;
  type: 'general' | 'tourism' | 'business' | 'community';
  name: string;
  email: string;
  organization?: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface SiteSettings {
  heroTitle: BilingualText;
  heroSubtitle: BilingualText;
  heroDescription: BilingualText;
  contactEmail: string;
  projectDisclaimer: BilingualText;
}
