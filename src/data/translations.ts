import type { Language } from '../types/city';

export interface Translations {
  brandWordmark: string;
  brandFull: string;
  tagline: string;
  nav: {
    heritage: string;
    attractions: string;
    cityGuide: string;
    map: string;
    planner: string;
    menu: string;
    about: string;
    directory: string;
    transport: string;
    gallery: string;
    events: string;
    contact: string;
    admin: string;
    home: string;
    hotels: string;
    restaurants: string;
    businesses: string;
    nature: string;
    culture: string;
    agriculture: string;
    services: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    sinhalaLine: string;
    ctaExplore: string;
    ctaHeritage: string;
    ctaAttractions: string;
    scrollLabel: string;
  };
  common: {
    informationComingSoon: string;
    verifyOfficial: string;
    dambullaCity: string;
    regionalAttraction: string;
    approxDistance: string;
    source: string;
    directions: string;
    openMap: string;
    addToPlanner: string;
    addedToPlanner: string;
    viewDetails: string;
    close: string;
    searchPlaceholder: string;
    all: string;
    noResults: string;
    resetFilters: string;
    independentNotice: string;
    learnMore: string;
    submitListing: string;
    backToTop: string;
  };
  home: {
    factsTitle: string;
    factsSubtitle: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllAttractions: string;
    cityPillarsTitle: string;
    cityPillarsSubtitle: string;
    updatesTitle: string;
    updatesSubtitle: string;
    viewAllUpdates: string;
    directoryPreviewTitle: string;
    directoryPreviewSubtitle: string;
    openDirectory: string;
    plannerBannerTitle: string;
    plannerBannerSubtitle: string;
    openPlanner: string;
  };
  about: {
    title: string;
    subtitle: string;
    introTitle: string;
    geographyTitle: string;
    cultureTitle: string;
    lifestyleTitle: string;
    timelineTitle: string;
    timelineSubtitle: string;
    sourcesTitle: string;
  };
  attractions: {
    title: string;
    subtitle: string;
    scopeAll: string;
    scopeCity: string;
    scopeRegional: string;
    regionalNote: string;
    historicalImportance: string;
    visitorInfo: string;
    etiquette: string;
    nearby: string;
    suggestedDuration: string;
    hours: string;
  };
  cityGuide: {
    title: string;
    subtitle: string;
    tabNature: string;
    tabCulture: string;
    tabAgriculture: string;
    tabServices: string;
    decNotice: string;
    emergencyWarning: string;
  };
  directory: {
    title: string;
    subtitle: string;
    tabHotels: string;
    tabDining: string;
    tabBusiness: string;
    accuracyNotice: string;
    contactLabel: string;
    priceLabel: string;
    websiteLabel: string;
    bookingLabel: string;
    facilitiesLabel: string;
    emptySubmitTitle: string;
    emptySubmitDesc: string;
  };
  transport: {
    title: string;
    subtitle: string;
    scheduleNotice: string;
    routeFinderTitle: string;
    originLabel: string;
    destLabel: string;
    openDirections: string;
    modesTitle: string;
  };
  map: {
    title: string;
    subtitle: string;
    fallbackBanner: string;
    legendTitle: string;
    searchLocations: string;
    resultsCount: string;
    directionsGoogle: string;
    inspectAttraction: string;
    toggleList: string;
    toggleMap: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    videoSectionTitle: string;
    videoSectionDesc: string;
    creditLabel: string;
  };
  events: {
    title: string;
    subtitle: string;
    calendarLabel: string;
    announcementLabel: string;
    honestyNotice: string;
    publishedOn: string;
  };
  planner: {
    title: string;
    subtitle: string;
    suggestedNotice: string;
    suggestedPlansTitle: string;
    loadPlan: string;
    myItineraryTitle: string;
    emptyItinerary: string;
    clearAll: string;
    printSummary: string;
    addDestinationsTitle: string;
    dayLabel: string;
    totalEstHours: string;
    stopsCount: string;
  };
  contact: {
    title: string;
    subtitle: string;
    aboutSiteTitle: string;
    aboutSiteBody: string;
    tabGeneral: string;
    tabTourism: string;
    tabBusiness: string;
    tabCommunity: string;
    nameLabel: string;
    emailLabel: string;
    orgLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    successTitle: string;
    successBody: string;
    submitAnother: string;
  };
  admin: {
    title: string;
    subtitle: string;
    demoBannerTitle: string;
    demoBannerBody: string;
    tabOverview: string;
    tabAttractions: string;
    tabDirectory: string;
    tabEvents: string;
    tabGallery: string;
    tabSettings: string;
    tabInquiries: string;
    tabConfig: string;
    resetDefaults: string;
    exportJson: string;
    published: string;
    draft: string;
    featured: string;
    deleteBtn: string;
    editBtn: string;
    saveBtn: string;
    cancelBtn: string;
    addEventTitle: string;
    addListingTitle: string;
    addGalleryTitle: string;
  };
  footer: {
    quickLinks: string;
    destinations: string;
    citySections: string;
    connect: string;
    copyright: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandWordmark: 'DAMBULLA',
    brandFull: 'DAMBULLA – The Golden Heritage City',
    tagline: 'Discover the Heritage. Experience the Nature. Explore Dambulla.',
    nav: {
      heritage: 'Heritage',
      attractions: 'Attractions',
      cityGuide: 'City Guide',
      map: 'Map',
      planner: 'Planner',
      menu: 'Menu',
      about: 'About & History',
      directory: 'Directory',
      transport: 'Transport',
      gallery: 'Gallery',
      events: 'Events & News',
      contact: 'Contact',
      admin: 'Admin',
      home: 'Home',
      hotels: 'Hotels & Stays',
      restaurants: 'Food & Dining',
      businesses: 'Business Directory',
      nature: 'Nature & Wildlife',
      culture: 'Culture & Religion',
      agriculture: 'Agriculture & Economy',
      services: 'Education & Public Services',
    },
    hero: {
      kicker: 'Matale District · Central Province · Sri Lanka',
      subtitle: 'The Golden Heritage City of Sri Lanka',
      sinhalaLine: 'ශ්‍රී ලංකාවේ රන් උරුමයේ නගරය – දඹුල්ල',
      ctaExplore: 'Explore Dambulla',
      ctaHeritage: 'Discover Heritage',
      ctaAttractions: 'Explore Attractions',
      scrollLabel: 'Scroll to explore',
    },
    common: {
      informationComingSoon: 'Information coming soon',
      verifyOfficial: 'Please verify directly with official authorities',
      dambullaCity: 'Dambulla City',
      regionalAttraction: 'Nearby Regional Attraction',
      approxDistance: 'approx. from Dambulla',
      source: 'Source',
      directions: 'Google Maps Directions',
      openMap: 'View on City Map',
      addToPlanner: 'Add to Travel Planner',
      addedToPlanner: 'Saved in Planner',
      viewDetails: 'Read More',
      close: 'Close',
      searchPlaceholder: 'Search places, heritage, or keywords…',
      all: 'All',
      noResults: 'No matching entries found.',
      resetFilters: 'Reset filters',
      independentNotice:
        'Independent digital city information project. Not an official municipal or government portal.',
      learnMore: 'Explore section',
      submitListing: 'Submit a Verified Listing',
      backToTop: 'Back to top',
    },
    home: {
      factsTitle: 'Documented Heritage Record',
      factsSubtitle:
        'Verified architectural and historical figures attributed to the Rangiri Dambulla Cave Temple inscription.',
      featuredTitle: 'Signature Destinations',
      featuredSubtitle:
        'Distinguishing landmarks within Dambulla city limits from renowned Cultural Triangle neighbours.',
      viewAllAttractions: 'View all 11 destinations',
      cityPillarsTitle: 'The Living City',
      cityPillarsSubtitle:
        'Beyond ancient granite caves lies an ecosystem of reservoirs, living Buddhist traditions, and Sri Lanka’s central agricultural crossroads.',
      updatesTitle: 'Cultural Calendar & Announcements',
      updatesSubtitle:
        'Annual Sri Lankan religious observances and verified community notices. No speculative news or unverified dates.',
      viewAllUpdates: 'Open events archive',
      directoryPreviewTitle: 'Verified Civic Anchors & Local Directory',
      directoryPreviewSubtitle:
        'Explore hotels, Sri Lankan dining, public services, and businesses. Unverified contact details and prices are never fabricated.',
      openDirectory: 'Browse directory',
      plannerBannerTitle: 'Build Your Dambulla Route',
      plannerBannerSubtitle:
        'Organize heritage shrines, viewpoints, and nearby wildlife parks into a personal multi-day plan stored locally on your device.',
      openPlanner: 'Open travel planner',
    },
    about: {
      title: 'About Dambulla & Historical Heritage',
      subtitle:
        'Positioned at the meeting point of Sri Lanka’s dry-zone plains and central hills, Dambulla has bridged pilgrimage, trade, and ecology for over two millennia.',
      introTitle: 'City Identity & Regional Role',
      geographyTitle: 'Geography & Crossroads',
      cultureTitle: 'Buddhist & Cultural Heritage',
      lifestyleTitle: 'Community & Everyday Life',
      timelineTitle: 'Verified Historical Timeline',
      timelineSubtitle:
        'Key documented eras spanning prehistoric burial grounds, ancient royal patronage, and modern UNESCO preservation.',
      sourcesTitle: 'Historical & Public Reference Sources',
    },
    attractions: {
      title: 'Tourist Attractions',
      subtitle:
        'Explore all major sites in Dambulla alongside clearly marked regional landmarks across the Cultural Triangle.',
      scopeAll: 'All Locations',
      scopeCity: 'Dambulla City',
      scopeRegional: 'Nearby Regional',
      regionalNote:
        'Nearby regional attractions lie outside Dambulla city limits (approximately 19–55 km away). Plan travel time accordingly.',
      historicalImportance: 'Historical & Natural Significance',
      visitorInfo: 'Visitor Guidance',
      etiquette: 'Etiquette & Respectful Tourism',
      nearby: 'Nearby Connections',
      suggestedDuration: 'Suggested visit duration',
      hours: 'hrs',
    },
    cityGuide: {
      title: 'Dambulla City Guide',
      subtitle:
        'Nature ecosystems, living cultural traditions, agricultural economy, and public services across the city.',
      tabNature: 'Nature & Wildlife',
      tabCulture: 'Culture & Religion',
      tabAgriculture: 'Agriculture & Economy',
      tabServices: 'Education & Public Services',
      decNotice:
        'This guide does not display invented daily wholesale prices, crop yields, or live trading figures. Verify active trading schedules directly at the Dambulla Dedicated Economic Centre.',
      emergencyWarning:
        'Important: National emergency numbers are listed for quick reference only. Always verify local facility numbers and operating status with official Sri Lankan authorities.',
    },
    directory: {
      title: 'Accommodation, Dining & Business Directory',
      subtitle:
        'Search verified civic anchors and landmark places. We never fabricate phone numbers, street addresses, ratings, or booking prices.',
      tabHotels: 'Hotels & Stays',
      tabDining: 'Restaurants & Food',
      tabBusiness: 'Business Directory',
      accuracyNotice:
        'Data Accuracy Standard: Missing telephone numbers, rates, and external links are explicitly marked “Information coming soon”. Local owners may submit verified details through our submission form.',
      contactLabel: 'Contact',
      priceLabel: 'Rates / Pricing',
      websiteLabel: 'Website',
      bookingLabel: 'Booking',
      facilitiesLabel: 'Notable features',
      emptySubmitTitle: 'No verified commercial listings in this category yet',
      emptySubmitDesc:
        'To prevent fabricated information, unverified businesses are not shown. If you operate a licensed venue in Dambulla, submit your details for verification.',
    },
    transport: {
      title: 'Transportation & Travel',
      subtitle:
        'Navigate Dambulla’s strategic junction linking Colombo, Kandy, Anuradhapura, Polonnaruwa, and Trincomalee along the A6 and A9 highways.',
      scheduleNotice:
        'Live timetables, bus departure times, seat availability, and fares are not published here to prevent inaccuracy. Confirm directly with SLTB, private operators, or Sri Lanka Railways.',
      routeFinderTitle: 'Corridor & Route Explorer',
      originLabel: 'Starting Point',
      destLabel: 'Destination',
      openDirections: 'Open Route in Google Maps',
      modesTitle: 'Travel Modes Serving Dambulla',
    },
    map: {
      title: 'Interactive Digital City Map',
      subtitle:
        'Browse heritage monuments, regional attractions, hospitals, transit hubs, and civic locations around Dambulla.',
      fallbackBanner:
        'Offline schematic view shown because external map tiles could not be loaded. Use Google Maps links below for live turn-by-turn navigation.',
      legendTitle: 'Filter Map Categories',
      searchLocations: 'Search map locations…',
      resultsCount: 'locations shown',
      directionsGoogle: 'Directions on Google Maps',
      inspectAttraction: 'View Attraction Guide',
      toggleList: 'Location List',
      toggleMap: 'Map View',
    },
    gallery: {
      title: 'Gallery & Media Center',
      subtitle:
        'Editorial photography and archival museum plates celebrating Dambulla’s sacred caves, reservoirs, wildlife, and agricultural heritage.',
      videoSectionTitle: 'Curated Field Film References',
      videoSectionDesc:
        'To keep media reliable and free of broken embeds, video productions are catalogued as curated reference slots ready for verified YouTube/Vimeo links via the Admin Dashboard.',
      creditLabel: 'Credit / Archive',
    },
    events: {
      title: 'Events & City Notices',
      subtitle:
        'Authentic Sri Lankan cultural observances and verified community updates published with explicit dates and sources.',
      calendarLabel: 'Annual Cultural Calendar',
      announcementLabel: 'Verified Notice',
      honestyNotice:
        'No fictional news or unverified festival timetables are published on this platform. Always verify exact Poya rituals and procession dates with official temple announcements.',
      publishedOn: 'Published',
    },
    planner: {
      title: 'Interactive Travel Planner',
      subtitle:
        'Assemble your own Dambulla and Cultural Triangle itinerary, organized across up to three days and saved automatically in your browser.',
      suggestedNotice:
        'Suggested plans are editorial starting points only — not guaranteed opening hours, ticket quotas, or transit schedules.',
      suggestedPlansTitle: 'Suggested Itineraries',
      loadPlan: 'Load Suggested Plan',
      myItineraryTitle: 'Your Saved Itinerary',
      emptyItinerary: 'Your itinerary is currently empty. Add attractions below or load a suggested plan.',
      clearAll: 'Clear plan',
      printSummary: 'Print / Save PDF',
      addDestinationsTitle: 'Add Destinations',
      dayLabel: 'Day',
      totalEstHours: 'Estimated visit time',
      stopsCount: 'stops',
    },
    contact: {
      title: 'Contact & Community',
      subtitle:
        'Share verified information, request tourism guidance, or submit a legitimate Dambulla business listing for review.',
      aboutSiteTitle: 'About This Independent Project',
      aboutSiteBody:
        'DAMBULLA – The Golden Heritage City is an independent digital city information project created to celebrate Dambulla’s verified heritage, ecology, and community. It is not affiliated with any government ministry or municipal council unless officially authorized.',
      tabGeneral: 'General Contact',
      tabTourism: 'Tourism Enquiry',
      tabBusiness: 'Business Listing',
      tabCommunity: 'Community Contribution',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      orgLabel: 'Organization / Business (optional)',
      subjectLabel: 'Subject',
      messageLabel: 'Message / Details',
      sendButton: 'Submit Message',
      successTitle: 'Submission Saved Locally (Demo Mode)',
      successBody:
        'Because a live backend database is not connected in this session, your inquiry has been logged in your browser’s local Admin Inbox for previewing.',
      submitAnother: 'Send another message',
    },
    admin: {
      title: 'Admin Dashboard',
      subtitle:
        'Preview content management for attractions, directory listings, events, gallery items, bilingual hero settings, and community inquiries.',
      demoBannerTitle: 'Configuration Required · Local Preview Demo Mode',
      demoBannerBody:
        'Firebase Authentication and Cloud Firestore are not connected in this environment. Changes you make here are stored strictly in your browser’s localStorage for previewing — they are NOT saved to a live database and do NOT enforce real multi-user authentication or security rules.',
      tabOverview: 'Overview',
      tabAttractions: 'Attractions',
      tabDirectory: 'Directory',
      tabEvents: 'Events & News',
      tabGallery: 'Gallery',
      tabSettings: 'Site Content',
      tabInquiries: 'Inquiries',
      tabConfig: 'Database Setup',
      resetDefaults: 'Reset to Verified Defaults',
      exportJson: 'Export JSON Backup',
      published: 'Published',
      draft: 'Draft',
      featured: 'Featured',
      deleteBtn: 'Delete',
      editBtn: 'Edit',
      saveBtn: 'Save Changes',
      cancelBtn: 'Cancel',
      addEventTitle: 'Publish New Announcement / Event',
      addListingTitle: 'Add Directory Listing',
      addGalleryTitle: 'Add Gallery Entry',
    },
    footer: {
      quickLinks: 'Explore',
      destinations: 'Key Landmarks',
      citySections: 'City Guide',
      connect: 'Platform & Community',
      copyright: '© 2026 Dambulla – The Golden Heritage City. Independent Digital City Project.',
      disclaimer:
        'Historical references cite UNESCO World Heritage Centre, Sri Lanka Department of Archaeology, Central Cultural Fund, and Department of Wildlife Conservation. Always confirm opening hours, fares, and emergency details with official authorities.',
    },
  },
  si: {
    brandWordmark: 'දඹුල්ල',
    brandFull: 'දඹුල්ල – රන් උරුමයේ නගරය',
    tagline: 'උරුමය සොයා යමු. සොබාදහම විඳගමු. දඹුල්ල ගවේෂණය කරමු.',
    nav: {
      heritage: 'උරුමය',
      attractions: 'ආකර්ෂණ',
      cityGuide: 'නගර මාර්ගෝපදේශය',
      map: 'සිතියම',
      planner: 'සංචාරක සැලසුම',
      menu: 'මෙනුව',
      about: 'හැඳින්වීම හා ඉතිහාසය',
      directory: 'නාමාවලිය',
      transport: 'ප්‍රවාහනය',
      gallery: 'ගැලරිය',
      events: 'උත්සව හා පුවත්',
      contact: 'සම්බන්ධ වන්න',
      admin: 'පරිපාලක',
      home: 'මුල් පිටුව',
      hotels: 'නවාතැන් පහසුකම්',
      restaurants: 'ආහාර හා අවන්හල්',
      businesses: 'ව්‍යාපාර නාමාවලිය',
      nature: 'සොබාදහම හා වනජීවී',
      culture: 'සංස්කෘතිය හා ආගම',
      agriculture: 'කෘෂිකර්මය හා ආර්ථිකය',
      services: 'අධ්‍යාපනය හා රාජ්‍ය සේවා',
    },
    hero: {
      kicker: 'මාතලේ දිස්ත්‍රික්කය · මධ්‍යම පළාත · ශ්‍රී ලංකාව',
      subtitle: 'ශ්‍රී ලංකාවේ රන් උරුමයේ නගරය',
      sinhalaLine: 'උරුමය සොයා යමු. සොබාදහම විඳගමු. දඹුල්ල ගවේෂණය කරමු.',
      ctaExplore: 'දඹුල්ල ගවේෂණය කරන්න',
      ctaHeritage: 'උරුමය සොයා යන්න',
      ctaAttractions: 'ආකර්ෂණීය ස්ථාන',
      scrollLabel: 'පහළට ගවේෂණය කරන්න',
    },
    common: {
      informationComingSoon: 'තොරතුරු ළඟදීම එක් කෙරේ',
      verifyOfficial: 'කරුණාකර නිල බලධාරීන්ගෙන් තොරතුරු තහවුරු කර ගන්න',
      dambullaCity: 'දඹුල්ල නගරය',
      regionalAttraction: 'ආසන්න කලාපීය ස්ථානයක්',
      approxDistance: 'දඹුල්ල සිට ආසන්න දුර',
      source: 'මූලාශ්‍රය',
      directions: 'Google Maps මගපෙන්වීම්',
      openMap: 'නගර සිතියමේ බලන්න',
      addToPlanner: 'සැලසුමට එක් කරන්න',
      addedToPlanner: 'සැලසුමේ සුරැකිණි',
      viewDetails: 'වැඩිදුර කියවන්න',
      close: 'වසන්න',
      searchPlaceholder: 'ස්ථාන, උරුමය හෝ වචන සොයන්න…',
      all: 'සියල්ල',
      noResults: 'ගැලපෙන තොරතුරු හමු නොවීය.',
      resetFilters: 'පෙරහන් යළි සකසන්න',
      independentNotice:
        'ස්වාධීන ඩිජිටල් නගර තොරතුරු ව්‍යාපෘතියකි. මෙය නිල නගර සභා හෝ රාජ්‍ය වෙබ් අඩවියක් නොවේ.',
      learnMore: 'විස්තර බලන්න',
      submitListing: 'සත්‍යාපිත ව්‍යාපාරයක් එක් කරන්න',
      backToTop: 'ඉහළට යන්න',
    },
    home: {
      factsTitle: 'තහවුරු කළ උරුම තොරතුරු',
      factsSubtitle:
        'රංගිරි දඹුල්ල ලෙන් විහාරයේ යුනෙස්කෝ ලේඛනගත ඓතිහාසික දත්ත සහ සාක්ෂි.',
      featuredTitle: 'ප්‍රධාන ආකර්ෂණීය ස්ථාන',
      featuredSubtitle:
        'දඹුල්ල නගර සීමාවේ පිහිටි ස්ථාන සහ සංස්කෘතික ත්‍රිකෝණයේ ආසන්න කලාපීය ස්ථාන පැහැදිලිව වෙන් කර දක්වා ඇත.',
      viewAllAttractions: 'ස්ථාන 11 ම නරඹන්න',
      cityPillarsTitle: 'ජීවමාන නගරය',
      cityPillarsSubtitle:
        'පුරාණ ගල්ලෙන් විහාරවලින් ඔබ්බට විහිදෙන වැව් පද්ධති, බෞද්ධ සම්ප්‍රදායන් සහ මධ්‍යම කෘෂිකාර්මික කේන්ද්‍රස්ථානය.',
      updatesTitle: 'සංස්කෘතික දින දර්ශනය හා දැන්වීම්',
      updatesSubtitle:
        'වාර්ෂික ශ්‍රී ලාංකේය ආගමික හා සංස්කෘතික උත්සව. අසත්‍ය පුවත් හෝ තහවුරු නොකළ දිනයන් පළ නොකෙරේ.',
      viewAllUpdates: 'උත්සව ලේඛනාගාරය',
      directoryPreviewTitle: 'සත්‍යාපිත පොදු ස්ථාන සහ නාමාවලිය',
      directoryPreviewSubtitle:
        'නවාතැන්, ආහාර හා පොදු සේවා සොයා බලන්න. තහවුරු නොකළ දුරකථන අංක හෝ මිල ගණන් ඇතුළත් නොකෙරේ.',
      openDirectory: 'නාමාවලියට පිවිසෙන්න',
      plannerBannerTitle: 'ඔබේ දඹුල්ල සංචාරය සැලසුම් කරන්න',
      plannerBannerSubtitle:
        'උරුම ස්ථාන, දර්ශනීය කඳු සහ වනෝද්‍යාන දින තුනක පෞද්ගලික සැලසුමකට ගොනු කර ඔබේ උපාංගයේ සුරකින්න.',
      openPlanner: 'සැලසුම්කරු විවෘත කරන්න',
    },
    about: {
      title: 'දඹුල්ල හැඳින්වීම සහ ඓතිහාසික උරුමය',
      subtitle:
        'වියළි කලාපීය තැනිතලාව සහ මධ්‍යම කඳුකරය හමුවන සන්ධිස්ථානයේ පිහිටි දඹුල්ල වසර දෙදහසකට වැඩි කාලයක් වන්දනාව, වෙළඳාම හා පරිසරය යා කළේය.',
      introTitle: 'නගරයේ අනන්‍යතාව සහ කලාපීය වැදගත්කම',
      geographyTitle: 'භූගෝලීය පිහිටීම සහ මංසන්ධිය',
      cultureTitle: 'බෞද්ධ හා සංස්කෘතික උරුමය',
      lifestyleTitle: 'ජන ජීවිතය සහ ප්‍රජාව',
      timelineTitle: 'සත්‍යාපිත ඓතිහාසික කාලරේඛාව',
      timelineSubtitle:
        'ප්‍රාග් ඓතිහාසික සුසාන භූමිවල සිට රාජකීය අනුග්‍රහය සහ නූතන යුනෙස්කෝ සංරක්ෂණය දක්වා ලේඛනගත යුගයන්.',
      sourcesTitle: 'ඓතිහාසික හා නිල මූලාශ්‍ර',
    },
    attractions: {
      title: 'සංචාරක ආකර්ෂණීය ස්ථාන',
      subtitle:
        'දඹුල්ල නගරයේ ප්‍රධාන ස්ථාන සහ සංස්කෘතික ත්‍රිකෝණයේ ආසන්න කලාපීය උරුම ස්ථාන ගවේෂණය කරන්න.',
      scopeAll: 'සියලු ස්ථාන',
      scopeCity: 'දඹුල්ල නගරය',
      scopeRegional: 'ආසන්න කලාපය',
      regionalNote:
        'ආසන්න කලාපීය ආකර්ෂණීය ස්ථාන දඹුල්ල නගර සීමාවෙන් පිටත (ආසන්න වශයෙන් කි.මී. 19–55) පිහිටා ඇත.',
      historicalImportance: 'ඓතිහාසික හා ස්වාභාවික වැදගත්කම',
      visitorInfo: 'නරඹන්නන් සඳහා උපදෙස්',
      etiquette: 'ආචාරධර්ම හා වගකිවයුතු සංචාරක කර්මාන්තය',
      nearby: 'ආසන්න සම්බන්ධතා',
      suggestedDuration: 'නැරඹීමට නිර්දේශිත කාලය',
      hours: 'පැය',
    },
    cityGuide: {
      title: 'දඹුල්ල නගර මාර්ගෝපදේශය',
      subtitle:
        'සොබාදහම, ජීවමාන සංස්කෘතික සම්ප්‍රදායන්, කෘෂි ආර්ථිකය සහ පොදු සේවා පිළිබඳ විස්තර.',
      tabNature: 'සොබාදහම හා වනජීවී',
      tabCulture: 'සංස්කෘතිය හා ආගම',
      tabAgriculture: 'කෘෂිකර්මය හා ආර්ථිකය',
      tabServices: 'අධ්‍යාපනය හා පොදු සේවා',
      decNotice:
        'දෛනික තොග මිල ගණන් හෝ සජීවී වෙළඳ දත්ත මෙහි අනුමාන කර දක්වා නොමැත. සක්‍රිය වෙළඳ වේලාවන් දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානයෙන් තහවුරු කර ගන්න.',
      emergencyWarning:
        'වැදගත්: ජාතික හදිසි ඇමතුම් අංක ඉක්මන් යොමුවක් ලෙස පමණක් දක්වා ඇත. ප්‍රාදේශීය ආයතන අංක නිල බලධාරීන්ගෙන් තහවුරු කර ගන්න.',
    },
    directory: {
      title: 'නවාතැන්, ආහාර හා ව්‍යාපාර නාමාවලිය',
      subtitle:
        'සත්‍යාපිත පොදු ස්ථාන සහ ප්‍රසිද්ධ ආයතන සොයන්න. අසත්‍ය දුරකථන අංක, ලිපිනයන් හෝ මිල ගණන් මෙහි පළ නොකෙරේ.',
      tabHotels: 'නවාතැන් පහසුකම්',
      tabDining: 'ආහාර හා අවන්හල්',
      tabBusiness: 'ව්‍යාපාර නාමාවලිය',
      accuracyNotice:
        'දත්ත නිරවද්‍යතා ප්‍රමිතිය: නොමැති දුරකථන අංක සහ මිල ගණන් “තොරතුරු ළඟදීම එක් කෙරේ” ලෙස සඳහන් කර ඇත.',
      contactLabel: 'දුරකථන / සම්බන්ධතා',
      priceLabel: 'මිල ගණන්',
      websiteLabel: 'වෙබ් අඩවිය',
      bookingLabel: 'වෙන්කිරීම්',
      facilitiesLabel: 'විශේෂාංග',
      emptySubmitTitle: 'මෙම අංශයට තවමත් සත්‍යාපිත ව්‍යාපාර ලියාපදිංචි කර නොමැත',
      emptySubmitDesc:
        'අසත්‍ය තොරතුරු වැළැක්වීම සඳහා තහවුරු නොකළ ව්‍යාපාර නොපෙන්වයි. ඔබේ ව්‍යාපාරය සත්‍යාපනය සඳහා ඉදිරිපත් කරන්න.',
    },
    transport: {
      title: 'ප්‍රවාහනය හා ගමනාගමනය',
      subtitle:
        'කොළඹ, මහනුවර, අනුරාධපුර, පොළොන්නරුව සහ ත්‍රිකුණාමලය යා කරන A6 සහ A9 මාර්ගවල පිහිටි දඹුල්ල මංසන්ධිය.',
      scheduleNotice:
        'සජීවී බස් හෝ දුම්රිය කාලසටහන් සහ ගාස්තු මෙහි ප්‍රකාශයට පත් නොකෙරේ. ලංගම, පෞද්ගලික සේවා හෝ දුම්රිය දෙපාර්තමේන්තුවෙන් තහවුරු කර ගන්න.',
      routeFinderTitle: 'මාර්ග ගවේෂකය',
      originLabel: 'ආරම්භක ස්ථානය',
      destLabel: 'ගමනාන්තය',
      openDirections: 'Google Maps මගින් මාර්ගය බලන්න',
      modesTitle: 'ප්‍රවාහන ක්‍රම',
    },
    map: {
      title: 'අන්තර්ක්‍රියාකාරී ඩිජිටල් නගර සිතියම',
      subtitle:
        'දඹුල්ල අවට උරුම ස්ථාන, රෝහල්, ප්‍රවාහන මධ්‍යස්ථාන සහ පොදු ස්ථාන සිතියමෙන් ගවේෂණය කරන්න.',
      fallbackBanner:
        'බාහිර සිතියම් පටල පූරණය කළ නොහැකි බැවින් ක්‍රමවත් දළ සිතියම දක්වා ඇත. සජීවී ගමන් මාර්ග සඳහා Google Maps සබැඳි භාවිතා කරන්න.',
      legendTitle: 'වර්ගීකරණ පෙරහන්',
      searchLocations: 'සිතියමේ ස්ථාන සොයන්න…',
      resultsCount: 'ස්ථාන පෙන්වයි',
      directionsGoogle: 'Google Maps මගපෙන්වීම්',
      inspectAttraction: 'ස්ථානයේ විස්තර බලන්න',
      toggleList: 'ස්ථාන ලැයිස්තුව',
      toggleMap: 'සිතියම',
    },
    gallery: {
      title: 'ගැලරිය හා මාධ්‍ය මධ්‍යස්ථානය',
      subtitle:
        'දඹුල්ලේ පුරාණ ලෙන් විහාර, වැව්, වනජීවී සහ කෘෂිකාර්මික සෞන්දර්යය නිරූපණය කරන ඡායාරූප එකතුව.',
      videoSectionTitle: 'වීඩියෝ මූලාශ්‍ර එකතුව',
      videoSectionDesc:
        'සත්‍යාපිත YouTube/Vimeo වීඩියෝ සබැඳි පරිපාලක පුවරුව හරහා එක් කළ හැකි ව්‍යුහයකි.',
      creditLabel: 'මූලාශ්‍රය / ඡායාරූප අයිතිය',
    },
    events: {
      title: 'උත්සව හා නගර දැන්වීම්',
      subtitle:
        'ප්‍රකාශිත දිනයන් හා මූලාශ්‍ර සමඟ ඉදිරිපත් කරන ශ්‍රී ලාංකේය සංස්කෘතික උත්සව සහ සත්‍යාපිත දැන්වීම්.',
      calendarLabel: 'වාර්ෂික සංස්කෘතික දින දර්ශනය',
      announcementLabel: 'සත්‍යාපිත දැන්වීම',
      honestyNotice:
        'මෙම වෙබ් අඩවියේ ප්‍රබන්ධ පුවත් හෝ අනුමාන කළ දිනයන් පළ නොකෙරේ. නිවැරදි පෝය වැඩසටහන් සහ පෙරහැර දිනයන් නිල විහාරස්ථාන දැන්වීම්වලින් තහවුරු කර ගන්න.',
      publishedOn: 'පළ කළ දිනය',
    },
    planner: {
      title: 'අන්තර්ක්‍රියාකාරී සංචාරක සැලසුම්කරු',
      subtitle:
        'දින තුනක් දක්වා ඔබේම දඹුල්ල හා සංස්කෘතික ත්‍රිකෝණ සංචාරක සැලසුම සකස් කර බ්‍රවුසරයේ සුරකින්න.',
      suggestedNotice:
        'යෝජිත සැලසුම් ආරම්භක මාර්ගෝපදේශ පමණි — ඒවා නිශ්චිත කාලසටහන් හෝ ප්‍රවේශපත්‍ර සහතික නොවේ.',
      suggestedPlansTitle: 'යෝජිත සැලසුම්',
      loadPlan: 'මෙම සැලසුම පූරණය කරන්න',
      myItineraryTitle: 'ඔබේ සුරැකි සැලසුම',
      emptyItinerary: 'ඔබේ සැලසුම තවමත් හිස්ය. පහතින් ස්ථාන එක් කරන්න හෝ යෝජිත සැලසුමක් පූරණය කරන්න.',
      clearAll: 'සියල්ල ඉවත් කරන්න',
      printSummary: 'මුද්‍රණය / PDF සුරකින්න',
      addDestinationsTitle: 'ස්ථාන එක් කරන්න',
      dayLabel: 'දිනය',
      totalEstHours: 'ඇස්තමේන්තුගත කාලය',
      stopsCount: 'ස්ථාන',
    },
    contact: {
      title: 'සම්බන්ධ වන්න හා ප්‍රජාව',
      subtitle:
        'සත්‍යාපිත තොරතුරු බෙදාගන්න, සංචාරක විමසීම් යොමු කරන්න, හෝ ව්‍යාපාර ලියාපදිංචියක් සඳහා ඉල්ලුම් කරන්න.',
      aboutSiteTitle: 'මෙම ස්වාධීන ව්‍යාපෘතිය පිළිබඳව',
      aboutSiteBody:
        'දඹුල්ල – රන් උරුමයේ නගරය යනු දඹුල්ලේ සත්‍යාපිත උරුමය, පරිසරය හා ප්‍රජාව වෙනුවෙන් නිර්මාණය කළ ස්වාධීන ඩිජිටල් තොරතුරු ව්‍යාපෘතියකි. මෙය කිසිදු රාජ්‍ය ආයතනයකට නිල වශයෙන් අනුබද්ධ නොවේ.',
      tabGeneral: 'සාමාන්‍ය සම්බන්ධතා',
      tabTourism: 'සංචාරක විමසීම්',
      tabBusiness: 'ව්‍යාපාර ඇතුළත් කිරීම',
      tabCommunity: 'ප්‍රජා දායකත්වය',
      nameLabel: 'සම්පූර්ණ නම',
      emailLabel: 'විද්‍යුත් තැපෑල',
      orgLabel: 'ආයතනය / ව්‍යාපාරය (විකල්ප)',
      subjectLabel: 'මාතෘකාව',
      messageLabel: 'පණිවිඩය / විස්තර',
      sendButton: 'පණිවිඩය යවන්න',
      successTitle: 'දේශීයව සුරකින ලදී (ආදර්ශන ප්‍රකාරය)',
      successBody:
        'සජීවී දත්ත ගබඩාවක් සම්බන්ධ කර නොමැති බැවින්, ඔබේ පණිවිඩය මෙම බ්‍රවුසරයේ පරිපාලක පුවරුවේ පෙරදසුනක් ලෙස සුරකින ලදී.',
      submitAnother: 'තවත් පණිවිඩයක් යවන්න',
    },
    admin: {
      title: 'පරිපාලක පුවරුව',
      subtitle:
        'ආකර්ෂණීය ස්ථාන, නාමාවලිය, උත්සව, ගැලරිය, ද්විභාෂා මුල් පිටු තොරතුරු සහ විමසීම් කළමනාකරණ පෙරදසුන.',
      demoBannerTitle: 'වින්‍යාසය අවශ්‍යයි · දේශීය පෙරදසුන් ප්‍රකාරය',
      demoBannerBody:
        'Firebase සත්‍යාපනය හා Firestore මෙහි සම්බන්ධ කර නොමැත. මෙහි සිදු කරන වෙනස්කම් ඔබේ බ්‍රවුසරයේ localStorage තුළ පමණක් සුරකිනු ලබන අතර සජීවී දත්ත ගබඩාවකට සුරැකෙන්නේ නැත.',
      tabOverview: 'දළ විශ්ලේෂණය',
      tabAttractions: 'ආකර්ෂණ',
      tabDirectory: 'නාමාවලිය',
      tabEvents: 'උත්සව හා පුවත්',
      tabGallery: 'ගැලරිය',
      tabSettings: 'වෙබ් අඩවි තොරතුරු',
      tabInquiries: 'විමසීම්',
      tabConfig: 'දත්ත ගබඩා සැකසුම',
      resetDefaults: 'මුල් සත්‍යාපිත දත්ත වෙත යන්න',
      exportJson: 'JSON උපස්ථය බාගන්න',
      published: 'පළ කර ඇත',
      draft: 'කෙටුම්පත',
      featured: 'විශේෂාංගගත',
      deleteBtn: 'මකන්න',
      editBtn: 'සංස්කරණය',
      saveBtn: 'සුරකින්න',
      cancelBtn: 'අවලංගු කරන්න',
      addEventTitle: 'නව දැන්වීමක් / උත්සවයක් එක් කරන්න',
      addListingTitle: 'නාමාවලියට අයිතමයක් එක් කරන්න',
      addGalleryTitle: 'ගැලරියට ඡායාරූපයක් එක් කරන්න',
    },
    footer: {
      quickLinks: 'ගවේෂණය',
      destinations: 'ප්‍රධාන ස්ථාන',
      citySections: 'නගර අංශ',
      connect: 'ව්‍යාපෘතිය හා ප්‍රජාව',
      copyright: '© 2026 දඹුල්ල – රන් උරුමයේ නගරය. ස්වාධීන ඩිජිටල් නගර ව්‍යාපෘතියකි.',
      disclaimer:
        'ඓතිහාසික මූලාශ්‍ර: යුනෙස්කෝ ලෝක උරුම මධ්‍යස්ථානය, ශ්‍රී ලංකා පුරාවිද්‍යා දෙපාර්තමේන්තුව, මධ්‍යම සංස්කෘතික අරමුදල සහ වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුව. විවෘත වේලාවන් හා හදිසි අංක නිල බලධාරීන්ගෙන් තහවුරු කර ගන්න.',
    },
  },
};
