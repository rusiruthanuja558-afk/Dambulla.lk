import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { ExternalLink, MapPin, Navigation, Search } from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  buildGoogleMapsDirectionsUrl,
  filterMapLocations,
  tText,
} from '../utils/cityHelpers';

const MAP_CATEGORIES = [
  { id: 'all', en: 'All', si: 'සියල්ල', color: '#0D3529' },
  { id: 'heritage', en: 'Heritage Sites', si: 'උරුම ස්ථාන', color: '#B6882E' },
  { id: 'attractions', en: 'Attractions', si: 'ආකර්ෂණ', color: '#164A35' },
  { id: 'hotels', en: 'Hotels', si: 'හෝටල්', color: '#76543A' },
  { id: 'restaurants', en: 'Restaurants', si: 'අවන්හල්', color: '#8C5A2B' },
  { id: 'hospitals', en: 'Hospitals', si: 'රෝහල්', color: '#9B2C2C' },
  { id: 'pharmacies', en: 'Pharmacies', si: 'ෆාමසි', color: '#2B6CB0' },
  { id: 'banks', en: 'Banks', si: 'බැංකු', color: '#4A5568' },
  { id: 'atms', en: 'ATMs', si: 'ATM', color: '#4A5568' },
  { id: 'fuel', en: 'Fuel Stations', si: 'ඉන්ධන', color: '#975A16' },
  { id: 'shopping', en: 'Markets & Shopping', si: 'වෙළඳපොල', color: '#1D5B47' },
  { id: 'transit', en: 'Transit', si: 'ප්‍රවාහන', color: '#2D3748' },
];

function colorForCategory(cat: string): string {
  return MAP_CATEGORIES.find((c) => c.id === cat)?.color || '#164A35';
}

export function CityMapView() {
  const {
    lang,
    t,
    mapLocations,
    mapFocusId,
    setMapFocusId,
    setSelectedAttractionId,
  } = useCity();

  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(mapFocusId);
  const [mobilePanel, setMobilePanel] = useState<'map' | 'list'>('map');
  const [tilesOffline, setTilesOffline] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filtered = useMemo(
    () => filterMapLocations(mapLocations, category, query),
    [mapLocations, category, query],
  );

  const selectedLocation = useMemo(
    () => filtered.find((l) => l.id === selectedId) || mapLocations.find((l) => l.id === selectedId) || null,
    [filtered, mapLocations, selectedId],
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [7.882, 80.695],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const tileLayer = L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      },
    );

    let tileErrors = 0;
    tileLayer.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors >= 3) {
        setTilesOffline(true);
      }
    });

    tileLayer.addTo(map);
    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = layerGroup;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Sync markers whenever filtered locations or language change
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filtered.forEach((loc) => {
      const color = colorForCategory(loc.category);
      const isSelected = loc.id === selectedId;
      const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="dambulla-marker-pin ${isSelected ? 'active' : ''}" style="width:${isSelected ? 32 : 24}px;height:${isSelected ? 32 : 24}px;background:${color};"><span style="width:7px;height:7px;border-radius:9999px;background:#F8F6EF;display:block;"></span></div>`,
        iconSize: [isSelected ? 32 : 24, isSelected ? 32 : 24],
        iconAnchor: [isSelected ? 16 : 12, isSelected ? 16 : 12],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon });
      marker.on('click', () => {
        setSelectedId(loc.id);
      });

      const name = tText(loc.name, lang);
      const desc = tText(loc.description, lang);
      const popupEl = document.createElement('div');
      popupEl.className = 'text-xs max-w-[220px] space-y-1';
      const titleEl = document.createElement('strong');
      titleEl.textContent = name;
      titleEl.style.fontSize = '13px';
      titleEl.style.display = 'block';
      const descEl = document.createElement('p');
      descEl.textContent = desc;
      descEl.style.margin = '4px 0 6px';
      descEl.style.lineHeight = '1.4';
      const linkEl = document.createElement('a');
      linkEl.href = buildGoogleMapsDirectionsUrl(loc.name.en, { lat: loc.lat, lng: loc.lng });
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
      linkEl.textContent = t.map.directionsGoogle;
      linkEl.style.color = '#164A35';
      linkEl.style.fontWeight = '600';
      linkEl.style.textDecoration = 'underline';
      popupEl.append(titleEl, descEl, linkEl);

      marker.bindPopup(popupEl);
      marker.addTo(layer);
    });
  }, [filtered, selectedId, lang, t.map.directionsGoogle]);

  // Focus when jumping from an attraction detail modal
  useEffect(() => {
    if (!mapFocusId) return;
    const target = mapLocations.find(
      (l) => l.id === mapFocusId || l.attractionId === mapFocusId,
    );
    if (target) {
      setSelectedId(target.id);
      if (mapRef.current) {
        mapRef.current.setView([target.lat, target.lng], 13, { animate: true });
      }
    }
    setMapFocusId(null);
  }, [mapFocusId, mapLocations, setMapFocusId]);

  const handleSelectFromList = (id: string) => {
    setSelectedId(id);
    const target = mapLocations.find((l) => l.id === id);
    if (target && mapRef.current) {
      mapRef.current.setView([target.lat, target.lng], 14, { animate: true });
      setMobilePanel('map');
    }
  };

  // Bounds for fallback schematic projection when tiles fail offline
  const minLat = 7.825;
  const maxLat = 8.055;
  const minLng = 80.605;
  const maxLng = 80.865;

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-6 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.map}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#0D3529]">
            {t.map.title}
          </h1>
          <p className="mt-3 text-base text-[#0D3529]/80 leading-relaxed">
            {t.map.subtitle}
          </p>
        </header>

        {/* Controls */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <label htmlFor="map-search" className="sr-only">
                {t.map.searchLocations}
              </label>
              <Search className="w-4 h-4 text-[#76543A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="map-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.map.searchLocations}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#164A35]/20 text-sm text-[#0D3529]"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <p className="text-xs text-[#76543A] tabular-nums">
                {filtered.length} {t.map.resultsCount}
              </p>
              <div className="flex lg:hidden p-1 rounded-md bg-[#EFEAD9]">
                <button
                  type="button"
                  onClick={() => setMobilePanel('map')}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                    mobilePanel === 'map' ? 'bg-[#164A35] text-white' : 'text-[#0D3529]'
                  }`}
                >
                  {t.map.toggleMap}
                </button>
                <button
                  type="button"
                  onClick={() => setMobilePanel('list')}
                  className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer ${
                    mobilePanel === 'list' ? 'bg-[#164A35] text-white' : 'text-[#0D3529]'
                  }`}
                >
                  {t.map.toggleList}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {MAP_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium cursor-pointer whitespace-nowrap transition-colors ${
                  category === cat.id
                    ? 'bg-[#164A35] text-white'
                    : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/35'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: category === cat.id ? '#D6A84B' : cat.color }}
                />
                {lang === 'si' ? cat.si : cat.en}
              </button>
            ))}
          </div>

          {tilesOffline && (
            <p className="text-xs text-[#76543A] bg-[#EFEAD9] px-4 py-2.5 rounded-md border border-[#76543A]/20">
              {t.map.fallbackBanner}
            </p>
          )}
        </div>

        {/* Map + List Layout */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Sidebar List */}
          <div
            className={`lg:col-span-4 bg-white rounded-xl border border-[#164A35]/12 overflow-hidden flex flex-col max-h-[560px] ${
              mobilePanel === 'list' ? 'flex' : 'hidden lg:flex'
            }`}
          >
            <div className="p-4 border-b border-[#164A35]/10 bg-[#F8F6EF]/70 text-xs font-semibold uppercase tracking-wider text-[#76543A]">
              {t.map.toggleList}
            </div>
            <div className="overflow-y-auto divide-y divide-[#164A35]/10 flex-1">
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#0D3529]/70">
                  {t.common.noResults}
                </div>
              ) : (
                filtered.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectFromList(loc.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      selectedId === loc.id
                        ? 'bg-[#EFEAD9]/80'
                        : 'hover:bg-[#F8F6EF]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold text-[#0D3529] leading-snug">
                        {tText(loc.name, lang)}
                      </h2>
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0 mt-1.5"
                        style={{ backgroundColor: colorForCategory(loc.category) }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#0D3529]/70 leading-relaxed">
                      {tText(loc.description, lang)}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[#76543A] tabular-nums">
                      {loc.lat.toFixed(4)}° N, {loc.lng.toFixed(4)}° E
                      {loc.isRegional ? ` · ${t.common.regionalAttraction}` : ''}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Map Canvas */}
          <div
            className={`lg:col-span-8 relative rounded-xl overflow-hidden border border-[#164A35]/15 bg-[#EAE5D6] min-h-[460px] h-[560px] ${
              mobilePanel === 'map' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div
              ref={mapContainerRef}
              className="w-full h-full"
              aria-label="Interactive map of Dambulla and surrounding Cultural Triangle"
            />

            {/* Offline Schematic Overlay when external tiles are unreachable */}
            {tilesOffline && (
              <svg
                viewBox="0 0 800 560"
                className="absolute inset-0 w-full h-full bg-[#EFEAD9] z-20 pointer-events-auto"
                role="img"
                aria-label="Coordinate schematic map of Dambulla"
              >
                <path
                  d="M40 460 Q280 340 420 260 T760 90"
                  fill="none"
                  stroke="#D6A84B"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                />
                <path
                  d="M210 530 Q260 320 290 40"
                  fill="none"
                  stroke="#164A35"
                  strokeWidth="2.5"
                  opacity="0.45"
                />
                {filtered.map((loc) => {
                  const x = 60 + ((loc.lng - minLng) / (maxLng - minLng)) * 680;
                  const y = 500 - ((loc.lat - minLat) / (maxLat - minLat)) * 440;
                  return (
                    <g
                      key={loc.id}
                      onClick={() => setSelectedId(loc.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={Math.min(760, Math.max(40, x))}
                        cy={Math.min(520, Math.max(40, y))}
                        r={selectedId === loc.id ? 10 : 7}
                        fill={colorForCategory(loc.category)}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Selected Location Floating Info Card */}
            {selectedLocation && (
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[340px] z-30 bg-white/95 backdrop-blur-md rounded-lg shadow-xl border border-[#164A35]/15 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#76543A]">
                      {selectedLocation.category}
                      {selectedLocation.isRegional ? ` · ${t.common.regionalAttraction}` : ''}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#0D3529]">
                      {tText(selectedLocation.name, lang)}
                    </h3>
                  </div>
                  <MapPin className="w-4 h-4 text-[#B6882E] shrink-0 mt-1" />
                </div>
                <p className="mt-1.5 text-xs text-[#0D3529]/75 leading-relaxed">
                  {tText(selectedLocation.description, lang)}
                </p>
                {selectedLocation.note && (
                  <p className="mt-1.5 text-[11px] text-[#76543A]">
                    {tText(selectedLocation.note, lang)}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={buildGoogleMapsDirectionsUrl(selectedLocation.name.en, {
                      lat: selectedLocation.lat,
                      lng: selectedLocation.lng,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#164A35] text-white text-xs font-medium hover:bg-[#0D3529]"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    {t.map.directionsGoogle}
                  </a>
                  {selectedLocation.attractionId && (
                    <button
                      type="button"
                      onClick={() => setSelectedAttractionId(selectedLocation.attractionId!)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#164A35]/20 text-[#0D3529] text-xs font-medium hover:bg-[#164A35]/5 cursor-pointer"
                    >
                      {t.map.inspectAttraction}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
