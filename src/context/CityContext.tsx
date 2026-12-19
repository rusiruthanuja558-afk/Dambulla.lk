import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_ATTRACTIONS,
  INITIAL_DIRECTORY_LISTINGS,
  INITIAL_EVENTS,
  INITIAL_GALLERY,
  INITIAL_MAP_LOCATIONS,
} from '../data/seedData';
import { TRANSLATIONS, type Translations } from '../data/translations';
import type {
  Attraction,
  DirectoryListing,
  GalleryItem,
  InquirySubmission,
  ItineraryStop,
  Language,
  MapLocation,
  NewsEvent,
  SiteSettings,
  ViewId,
} from '../types/city';
import {
  addStopToItinerary,
  moveStopInItinerary,
  removeStopFromItinerary,
} from '../utils/cityHelpers';

interface PersistedState {
  language: Language;
  attractions: Attraction[];
  directory: DirectoryListing[];
  gallery: GalleryItem[];
  events: NewsEvent[];
  siteSettings: SiteSettings;
  itinerary: ItineraryStop[];
  inquiries: InquirySubmission[];
}

const STORAGE_KEY = 'dambulla_heritage_city_v1';

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        language: parsed.language === 'si' ? 'si' : 'en',
        attractions: Array.isArray(parsed.attractions) && parsed.attractions.length > 0 ? parsed.attractions : INITIAL_ATTRACTIONS,
        directory: Array.isArray(parsed.directory) && parsed.directory.length > 0 ? parsed.directory : INITIAL_DIRECTORY_LISTINGS,
        gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : INITIAL_GALLERY,
        events: Array.isArray(parsed.events) && parsed.events.length > 0 ? parsed.events : INITIAL_EVENTS,
        siteSettings: parsed.siteSettings?.heroTitle ? parsed.siteSettings : DEFAULT_SITE_SETTINGS,
        itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : [],
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      };
    }
  } catch {
    // Ignore storage read errors and fall back cleanly
  }
  return {
    language: 'en',
    attractions: INITIAL_ATTRACTIONS,
    directory: INITIAL_DIRECTORY_LISTINGS,
    gallery: INITIAL_GALLERY,
    events: INITIAL_EVENTS,
    siteSettings: DEFAULT_SITE_SETTINGS,
    itinerary: [],
    inquiries: [],
  };
}

interface CityContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  activeView: ViewId;
  navigate: (view: ViewId, options?: { guideTab?: 'nature' | 'culture' | 'agriculture' | 'services'; directoryTab?: 'accommodation' | 'dining' | 'business'; mapFocusId?: string }) => void;
  guideTab: 'nature' | 'culture' | 'agriculture' | 'services';
  setGuideTab: (tab: 'nature' | 'culture' | 'agriculture' | 'services') => void;
  directoryTab: 'accommodation' | 'dining' | 'business';
  setDirectoryTab: (tab: 'accommodation' | 'dining' | 'business') => void;
  mapFocusId: string | null;
  setMapFocusId: (id: string | null) => void;
  selectedAttractionId: string | null;
  setSelectedAttractionId: (id: string | null) => void;
  attractions: Attraction[];
  directory: DirectoryListing[];
  gallery: GalleryItem[];
  events: NewsEvent[];
  mapLocations: MapLocation[];
  siteSettings: SiteSettings;
  itinerary: ItineraryStop[];
  inquiries: InquirySubmission[];
  toast: string | null;
  showToast: (message: string) => void;
  addToItinerary: (attractionId: string, day?: 1 | 2 | 3, slot?: 'morning' | 'midday' | 'afternoon') => void;
  removeFromItinerary: (attractionId: string) => void;
  moveItineraryStop: (attractionId: string, direction: 'up' | 'down') => void;
  replaceItinerary: (stops: ItineraryStop[]) => void;
  clearItinerary: () => void;
  submitInquiry: (inquiry: Omit<InquirySubmission, 'id' | 'submittedAt'>) => void;
  // Admin demo mutations (localStorage only)
  updateAttraction: (updated: Attraction) => void;
  addDirectoryListing: (listing: DirectoryListing) => void;
  updateDirectoryListing: (updated: DirectoryListing) => void;
  deleteDirectoryListing: (id: string) => void;
  addEvent: (event: NewsEvent) => void;
  updateEvent: (updated: NewsEvent) => void;
  deleteEvent: (id: string) => void;
  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  updateSiteSettings: (settings: SiteSettings) => void;
  resetAllToDefaults: () => void;
}

const CityContext = createContext<CityContextValue | null>(null);

export function CityProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [guideTab, setGuideTab] = useState<'nature' | 'culture' | 'agriculture' | 'services'>('nature');
  const [directoryTab, setDirectoryTab] = useState<'accommodation' | 'dining' | 'business'>('accommodation');
  const [mapFocusId, setMapFocusId] = useState<string | null>(null);
  const [selectedAttractionId, setSelectedAttractionId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const navigate: CityContextValue['navigate'] = (view, options) => {
    if (options?.guideTab) setGuideTab(options.guideTab);
    if (options?.directoryTab) setDirectoryTab(options.directoryTab);
    if (options?.mapFocusId !== undefined) setMapFocusId(options.mapFocusId);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapLocations = useMemo<MapLocation[]>(() => INITIAL_MAP_LOCATIONS, []);

  const value: CityContextValue = {
    lang: state.language,
    setLang: (language) => setState((prev) => ({ ...prev, language })),
    t: TRANSLATIONS[state.language],
    activeView,
    navigate,
    guideTab,
    setGuideTab,
    directoryTab,
    setDirectoryTab,
    mapFocusId,
    setMapFocusId,
    selectedAttractionId,
    setSelectedAttractionId,
    attractions: state.attractions,
    directory: state.directory,
    gallery: state.gallery,
    events: state.events,
    mapLocations,
    siteSettings: state.siteSettings,
    itinerary: state.itinerary,
    inquiries: state.inquiries,
    toast,
    showToast,
    addToItinerary: (attractionId, day = 1, slot = 'morning') => {
      setState((prev) => {
        const res = addStopToItinerary(prev.itinerary, { attractionId, day, slot });
        if (res.added) {
          showToast(prev.language === 'si' ? 'සංචාරක සැලසුමට එක් කරන ලදී' : 'Added to your travel planner');
        } else {
          showToast(prev.language === 'si' ? 'මෙම ස්ථානය දැනටමත් සැලසුමේ ඇත' : 'Already in your travel planner');
        }
        return { ...prev, itinerary: res.stops };
      });
    },
    removeFromItinerary: (attractionId) =>
      setState((prev) => ({
        ...prev,
        itinerary: removeStopFromItinerary(prev.itinerary, attractionId),
      })),
    moveItineraryStop: (attractionId, direction) =>
      setState((prev) => ({
        ...prev,
        itinerary: moveStopInItinerary(prev.itinerary, attractionId, direction),
      })),
    replaceItinerary: (stops) => {
      setState((prev) => ({ ...prev, itinerary: stops }));
      showToast(state.language === 'si' ? 'යෝජිත සැලසුම පූරණය කරන ලදී' : 'Suggested plan loaded');
    },
    clearItinerary: () => {
      setState((prev) => ({ ...prev, itinerary: [] }));
      showToast(state.language === 'si' ? 'සැලසුම ඉවත් කරන ලදී' : 'Itinerary cleared');
    },
    submitInquiry: (inquiry) => {
      const record: InquirySubmission = {
        ...inquiry,
        id: `inq-${Date.now()}`,
        submittedAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({ ...prev, inquiries: [record, ...prev.inquiries] }));
    },
    updateAttraction: (updated) => {
      setState((prev) => ({
        ...prev,
        attractions: prev.attractions.map((a) => (a.id === updated.id ? updated : a)),
      }));
      showToast('Attraction updated (local demo)');
    },
    addDirectoryListing: (listing) => {
      setState((prev) => ({ ...prev, directory: [listing, ...prev.directory] }));
      showToast('Listing added (local demo)');
    },
    updateDirectoryListing: (updated) => {
      setState((prev) => ({
        ...prev,
        directory: prev.directory.map((d) => (d.id === updated.id ? updated : d)),
      }));
      showToast('Listing updated (local demo)');
    },
    deleteDirectoryListing: (id) => {
      setState((prev) => ({
        ...prev,
        directory: prev.directory.filter((d) => d.id !== id),
      }));
      showToast('Listing removed (local demo)');
    },
    addEvent: (event) => {
      setState((prev) => ({ ...prev, events: [event, ...prev.events] }));
      showToast('Event / notice published (local demo)');
    },
    updateEvent: (updated) => {
      setState((prev) => ({
        ...prev,
        events: prev.events.map((e) => (e.id === updated.id ? updated : e)),
      }));
      showToast('Event updated (local demo)');
    },
    deleteEvent: (id) => {
      setState((prev) => ({
        ...prev,
        events: prev.events.filter((e) => e.id !== id),
      }));
      showToast('Event removed (local demo)');
    },
    addGalleryItem: (item) => {
      setState((prev) => ({ ...prev, gallery: [item, ...prev.gallery] }));
      showToast('Gallery entry added (local demo)');
    },
    deleteGalleryItem: (id) => {
      setState((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }));
      showToast('Gallery entry removed (local demo)');
    },
    updateSiteSettings: (siteSettings) => {
      setState((prev) => ({ ...prev, siteSettings }));
      showToast('Site content saved (local demo)');
    },
    resetAllToDefaults: () => {
      setState((prev) => ({
        language: prev.language,
        attractions: INITIAL_ATTRACTIONS,
        directory: INITIAL_DIRECTORY_LISTINGS,
        gallery: INITIAL_GALLERY,
        events: INITIAL_EVENTS,
        siteSettings: DEFAULT_SITE_SETTINGS,
        itinerary: [],
        inquiries: [],
      }));
      showToast('Reset to verified defaults');
    },
  };

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}

export function useCity(): CityContextValue {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error('useCity must be used inside CityProvider');
  return ctx;
}
