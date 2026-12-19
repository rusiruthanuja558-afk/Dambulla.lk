import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addStopToItinerary,
  buildGoogleMapsDirectionsUrl,
  calculatePlanHours,
  filterAttractions,
  filterDirectoryListings,
  filterMapLocations,
  haversineDistanceKm,
  isSafeHttpUrl,
  moveStopInItinerary,
  removeStopFromItinerary,
  slugifyId,
  tText,
  validateInquiryForm,
} from './cityHelpers';
import type { Attraction, DirectoryListing, MapLocation } from '../types/city';

const sampleAttractions: Attraction[] = [
  {
    id: 'cave-temple',
    name: { en: 'Dambulla Royal Cave Temple', si: 'රංගිරි දඹුල්ල රජමහා විහාරය' },
    subtitle: { en: 'UNESCO World Heritage', si: 'යුනෙස්කෝ ලෝක උරුමය' },
    description: { en: 'Ancient Buddhist cave monastery.', si: 'පුරාණ ලෙන් විහාරය.' },
    historicalImportance: { en: '1st century BCE', si: 'ක්‍රි.පූ. 1 වන සියවස' },
    visitorInfo: { en: 'Verify hours', si: 'වේලාවන් තහවුරු කරන්න' },
    etiquette: { en: 'Modest dress', si: 'සංවර ඇඳුම්' },
    locationText: { en: 'Dambulla Town', si: 'දඹුල්ල නගරය' },
    category: 'heritage',
    isRegional: false,
    distanceFromDambullaKm: 2,
    directionText: { en: 'South of town', si: 'නගරයට දකුණින්' },
    coordinates: { lat: 7.8567, lng: 80.6486 },
    plateCode: 'DMB-01',
    plateTone: 'gold',
    sourceRef: 'UNESCO',
    nearbyIds: ['sigiriya'],
    suggestedDurationHours: 2.5,
    featured: true,
    published: true,
  },
  {
    id: 'sigiriya',
    name: { en: 'Sigiriya Rock Fortress', si: 'සීගිරිය පර්වත බලකොටුව' },
    subtitle: { en: 'Regional landmark', si: 'කලාපීය උරුමය' },
    description: { en: '5th-century citadel.', si: '5 වන සියවසේ බලකොටුව.' },
    historicalImportance: { en: 'King Kashyapa I', si: 'කාශ්‍යප රජු' },
    visitorInfo: { en: 'Verify hours', si: 'වේලාවන් තහවුරු කරන්න' },
    etiquette: { en: 'Early morning', si: 'උදෑසන සුදුසුයි' },
    locationText: { en: 'Sigiriya', si: 'සීගිරිය' },
    category: 'heritage',
    isRegional: true,
    distanceFromDambullaKm: 20,
    directionText: { en: 'Northeast', si: 'ඊසාන දෙසින්' },
    coordinates: { lat: 7.957, lng: 80.7603 },
    plateCode: 'REG-01',
    plateTone: 'emerald',
    sourceRef: 'UNESCO',
    nearbyIds: ['cave-temple'],
    suggestedDurationHours: 3.5,
    featured: true,
    published: true,
  },
  {
    id: 'draft-site',
    name: { en: 'Unpublished Draft', si: '' },
    subtitle: { en: 'Draft', si: '' },
    description: { en: 'Hidden', si: '' },
    historicalImportance: { en: '', si: '' },
    visitorInfo: { en: '', si: '' },
    etiquette: { en: '', si: '' },
    locationText: { en: 'Dambulla', si: '' },
    category: 'nature',
    isRegional: false,
    distanceFromDambullaKm: 1,
    directionText: { en: '', si: '' },
    coordinates: { lat: 7.87, lng: 80.65 },
    plateCode: 'DRF',
    plateTone: 'sand',
    sourceRef: '',
    nearbyIds: [],
    suggestedDurationHours: 1,
    featured: false,
    published: false,
  },
];

test('tText falls back cleanly when Sinhala translation is missing', () => {
  assert.equal(tText({ en: 'Hello', si: 'ආයුබෝවන්' }, 'si'), 'ආයුබෝවන්');
  assert.equal(tText({ en: 'Hello', si: '' }, 'si'), 'Hello');
  assert.equal(tText(undefined, 'en'), '');
});

test('filterAttractions separates city, regional, unpublished, and bilingual search', () => {
  assert.equal(filterAttractions(sampleAttractions, { scope: 'all', category: 'all', query: '' }).length, 2);
  assert.equal(filterAttractions(sampleAttractions, { scope: 'city', category: 'all', query: '' }).length, 1);
  assert.equal(filterAttractions(sampleAttractions, { scope: 'regional', category: 'all', query: '' }).length, 1);
  assert.equal(
    filterAttractions(sampleAttractions, { scope: 'all', category: 'all', query: 'දඹුල්ල' })[0].id,
    'cave-temple',
  );
  assert.equal(
    filterAttractions(sampleAttractions, {
      scope: 'all',
      category: 'all',
      query: '',
      includeUnpublished: true,
    }).length,
    3,
  );
});

test('filterDirectoryListings matches group, category, and search text', () => {
  const listings: DirectoryListing[] = [
    {
      id: 'dec',
      name: { en: 'Dambulla Economic Centre', si: 'දඹුල්ල ආර්ථික මධ්‍යස්ථානය' },
      group: 'business',
      category: 'supermarkets',
      description: { en: 'Wholesale agricultural market', si: 'තොග වෙළඳපොල' },
      location: { en: 'A6/A9 Junction', si: 'මංසන්ධිය' },
      contactPhone: null,
      websiteUrl: null,
      bookingUrl: null,
      priceNote: null,
      verificationStatus: 'verified-public',
      featured: true,
      published: true,
    },
  ];
  assert.equal(
    filterDirectoryListings(listings, { group: 'business', category: 'all', query: 'wholesale' }).length,
    1,
  );
  assert.equal(
    filterDirectoryListings(listings, { group: 'accommodation', category: 'all', query: '' }).length,
    0,
  );
});

test('filterMapLocations filters by category and search query', () => {
  const locs: MapLocation[] = [
    {
      id: 'm1',
      name: { en: 'Base Hospital Dambulla', si: 'දඹුල්ල මූලික රෝහල' },
      category: 'hospitals',
      lat: 7.875,
      lng: 80.649,
      description: { en: 'Public hospital', si: 'රජයේ රෝහල' },
    },
  ];
  assert.equal(filterMapLocations(locs, 'hospitals', 'රෝහල').length, 1);
  assert.equal(filterMapLocations(locs, 'hotels', '').length, 0);
});

test('buildGoogleMapsDirectionsUrl encodes coordinates accurately', () => {
  const url = buildGoogleMapsDirectionsUrl('Dambulla', { lat: 7.8567, lng: 80.6486 });
  assert.ok(url.includes('destination=7.85670%2C80.64860'));
  assert.equal(isSafeHttpUrl('https://whc.unesco.org'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
});

test('haversineDistanceKm computes realistic Dambulla to Sigiriya straight-line distance', () => {
  const km = haversineDistanceKm({ lat: 7.8567, lng: 80.6486 }, { lat: 7.957, lng: 80.7603 });
  assert.ok(km > 14 && km < 20, `Expected 14-20 km straight line, got ${km}`);
});

test('itinerary helpers prevent duplicates, reorder, remove, and sum hours', () => {
  const first = addStopToItinerary([], { attractionId: 'cave-temple', day: 1, slot: 'morning' });
  assert.equal(first.added, true);
  const dup = addStopToItinerary(first.stops, { attractionId: 'cave-temple', day: 1, slot: 'afternoon' });
  assert.equal(dup.added, false);
  const second = addStopToItinerary(first.stops, { attractionId: 'sigiriya', day: 1, slot: 'afternoon' });
  assert.equal(calculatePlanHours(second.stops, sampleAttractions), 6);
  const moved = moveStopInItinerary(second.stops, 'sigiriya', 'up');
  assert.equal(moved[0].attractionId, 'sigiriya');
  const removed = removeStopFromItinerary(moved, 'cave-temple');
  assert.equal(removed.length, 1);
  assert.equal(removed[0].attractionId, 'sigiriya');
});

test('validateInquiryForm catches missing or invalid fields and slugifyId normalizes strings', () => {
  const bad = validateInquiryForm({ name: 'A', email: 'nope', subject: 'Hi', message: 'short' });
  assert.ok(bad.name && bad.email && bad.subject && bad.message);
  const good = validateInquiryForm({
    name: 'Nimal Perera',
    email: 'nimal@example.com',
    subject: 'Visitor question',
    message: 'Could you share verified information about Dambulla heritage routes?',
  });
  assert.equal(Object.keys(good).length, 0);
  assert.equal(slugifyId('Dambulla Cave Temple! 2026'), 'dambulla-cave-temple-2026');
});
