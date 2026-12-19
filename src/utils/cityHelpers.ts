import type {
  Attraction,
  BilingualText,
  DirectoryGroup,
  DirectoryListing,
  ItineraryStop,
  Language,
  MapLocation,
} from '../types/city';

export function tText(value: BilingualText | undefined | null, lang: Language): string {
  if (!value) return '';
  const localized = value[lang]?.trim();
  if (localized) return localized;
  return value.en?.trim() || value.si?.trim() || '';
}

export function buildGoogleMapsDirectionsUrl(
  destinationName: string,
  coords?: { lat: number; lng: number },
): string {
  if (coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)) {
    const dest = `${coords.lat.toFixed(5)},${coords.lng.toFixed(5)}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${destinationName}, Sri Lanka`)}`;
}

export function buildGoogleMapsSearchUrl(placeName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${placeName}, Dambulla, Sri Lanka`)}`;
}

export function isSafeHttpUrl(raw: string | null | undefined): boolean {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function filterAttractions(
  items: Attraction[],
  options: {
    scope: 'all' | 'city' | 'regional';
    category: string;
    query: string;
    includeUnpublished?: boolean;
  },
): Attraction[] {
  const q = options.query.trim().toLowerCase();
  return items.filter((item) => {
    if (!options.includeUnpublished && !item.published) return false;
    if (options.scope === 'city' && item.isRegional) return false;
    if (options.scope === 'regional' && !item.isRegional) return false;
    if (options.category !== 'all' && item.category !== options.category) return false;
    if (!q) return true;
    const haystack = [
      item.name.en,
      item.name.si,
      item.subtitle.en,
      item.subtitle.si,
      item.description.en,
      item.locationText.en,
      item.locationText.si,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterDirectoryListings(
  items: DirectoryListing[],
  options: {
    group: DirectoryGroup | 'all';
    category: string;
    query: string;
    includeUnpublished?: boolean;
  },
): DirectoryListing[] {
  const q = options.query.trim().toLowerCase();
  return items.filter((item) => {
    if (!options.includeUnpublished && !item.published) return false;
    if (options.group !== 'all' && item.group !== options.group) return false;
    if (options.category !== 'all' && item.category !== options.category) return false;
    if (!q) return true;
    const haystack = [
      item.name.en,
      item.name.si,
      item.description.en,
      item.description.si,
      item.location.en,
      item.location.si,
      item.category,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function filterMapLocations(
  locations: MapLocation[],
  category: string,
  query: string,
): MapLocation[] {
  const q = query.trim().toLowerCase();
  return locations.filter((loc) => {
    if (category !== 'all' && loc.category !== category) return false;
    if (!q) return true;
    return [loc.name.en, loc.name.si, loc.description.en, loc.description.si, loc.category]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
}

export function haversineDistanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)) * 10) / 10;
}

export function addStopToItinerary(
  stops: ItineraryStop[],
  newStop: ItineraryStop,
): { stops: ItineraryStop[]; added: boolean } {
  if (stops.some((s) => s.attractionId === newStop.attractionId)) {
    return { stops, added: false };
  }
  return { stops: [...stops, newStop], added: true };
}

export function removeStopFromItinerary(
  stops: ItineraryStop[],
  attractionId: string,
): ItineraryStop[] {
  return stops.filter((s) => s.attractionId !== attractionId);
}

export function moveStopInItinerary(
  stops: ItineraryStop[],
  attractionId: string,
  direction: 'up' | 'down',
): ItineraryStop[] {
  const idx = stops.findIndex((s) => s.attractionId === attractionId);
  if (idx === -1) return stops;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= stops.length) return stops;
  const copy = [...stops];
  const [item] = copy.splice(idx, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function calculatePlanHours(stops: ItineraryStop[], attractions: Attraction[]): number {
  const byId = new Map(attractions.map((a) => [a.id, a]));
  return stops.reduce((sum, stop) => {
    const found = byId.get(stop.attractionId);
    return sum + (found ? found.suggestedDurationHours : 0);
  }, 0);
}

export interface ValidationErrors {
  [field: string]: string;
}

export function validateInquiryForm(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters in your message.';
  }
  return errors;
}

export function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || `item-${Date.now()}`;
}
