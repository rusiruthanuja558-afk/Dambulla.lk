import { useEffect } from 'react';
import {
  BookmarkPlus,
  Check,
  ExternalLink,
  MapPin,
  Navigation,
  X,
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { buildGoogleMapsDirectionsUrl, isSafeHttpUrl, tText } from '../utils/cityHelpers';
import { MediaPlate } from './MediaPlate';

export function AttractionModal() {
  const {
    lang,
    t,
    attractions,
    selectedAttractionId,
    setSelectedAttractionId,
    itinerary,
    addToItinerary,
    navigate,
  } = useCity();

  const attraction = attractions.find((a) => a.id === selectedAttractionId);

  useEffect(() => {
    if (!attraction) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAttractionId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [attraction, setSelectedAttractionId]);

  if (!attraction) return null;

  const isSaved = itinerary.some((s) => s.attractionId === attraction.id);
  const nearbyList = attractions.filter(
    (a) => attraction.nearbyIds.includes(a.id) && a.published,
  );
  const directionsUrl = buildGoogleMapsDirectionsUrl(
    attraction.name.en,
    attraction.coordinates,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attraction-modal-title"
    >
      <button
        type="button"
        aria-label={t.common.close}
        onClick={() => setSelectedAttractionId(null)}
        className="absolute inset-0 bg-[#0D3529]/65 backdrop-blur-xs cursor-pointer"
      />

      <div className="relative z-10 bg-[#F8F6EF] text-[#0D3529] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Top image header */}
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#0D3529]">
          <MediaPlate
            src={attraction.image}
            alt={tText(attraction.name, lang)}
            plateCode={attraction.plateCode}
            plateTone={attraction.plateTone}
            captionHint={tText(attraction.subtitle, lang)}
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D3529]/85 via-[#0D3529]/25 to-transparent"
          />
          <button
            type="button"
            onClick={() => setSelectedAttractionId(null)}
            aria-label={t.common.close}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#0D3529]/70 text-white hover:bg-[#0D3529] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <p className="text-xs tracking-wider uppercase text-[#E8D9B9]">
              {attraction.isRegional ? t.common.regionalAttraction : t.common.dambullaCity}
              {' · '}
              {attraction.plateCode}
              {' · '}
              ~{attraction.distanceFromDambullaKm} km {t.common.approxDistance}
            </p>
            <h2
              id="attraction-modal-title"
              className="mt-1 font-display text-3xl md:text-4xl font-semibold leading-tight"
            >
              {tText(attraction.name, lang)}
            </h2>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 md:p-9 space-y-7">
          <div className="flex flex-wrap gap-3 pb-6 border-b border-[#164A35]/15">
            <button
              type="button"
              onClick={() => addToItinerary(attraction.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#164A35] text-white'
                  : 'bg-[#D6A84B] text-[#0D3529] hover:bg-[#E8D9B9]'
              }`}
            >
              {isSaved ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
              {isSaved ? t.common.addedToPlanner : t.common.addToPlanner}
            </button>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0D3529] text-white text-sm font-medium hover:bg-[#164A35] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              {t.common.directions}
            </a>

            <button
              type="button"
              onClick={() => {
                setSelectedAttractionId(null);
                navigate('map', { mapFocusId: `map-${attraction.id.replace('dambulla-', '').replace('-lake', '').replace('-eco-park', '')}` });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#164A35]/25 text-[#0D3529] text-sm font-medium hover:bg-[#164A35]/6 transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4" />
              {t.common.openMap}
            </button>
          </div>

          <p className="text-base leading-relaxed text-[#0D3529]/85">
            {tText(attraction.description, lang)}
          </p>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-lg bg-white border border-[#164A35]/10">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-2">
                {t.attractions.historicalImportance}
              </dt>
              <dd className="text-sm text-[#0D3529]/80 leading-relaxed">
                {tText(attraction.historicalImportance, lang)}
              </dd>
            </div>
            <div className="p-5 rounded-lg bg-white border border-[#164A35]/10">
              <dt className="text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-2">
                {t.attractions.visitorInfo}
              </dt>
              <dd className="text-sm text-[#0D3529]/80 leading-relaxed">
                {tText(attraction.visitorInfo, lang)}
                <div className="mt-3 pt-3 border-t border-[#164A35]/10 text-xs text-[#76543A]">
                  {t.attractions.suggestedDuration}:{' '}
                  <strong className="tabular-nums text-[#0D3529]">
                    {attraction.suggestedDurationHours} {t.attractions.hours}
                  </strong>
                </div>
              </dd>
            </div>
          </dl>

          <div className="p-5 rounded-lg bg-[#EFEAD9] border border-[#164A35]/10">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-1.5">
              {t.attractions.etiquette}
            </h3>
            <p className="text-sm text-[#0D3529]/85 leading-relaxed">
              {tText(attraction.etiquette, lang)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#76543A] border-t border-[#164A35]/12">
            <div>
              <span>{t.common.source}: </span>
              {attraction.sourceUrl && isSafeHttpUrl(attraction.sourceUrl) ? (
                <a
                  href={attraction.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#0D3529] inline-flex items-center gap-1"
                >
                  {attraction.sourceRef}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span>{attraction.sourceRef}</span>
              )}
            </div>
            <span className="tabular-nums">
              {attraction.coordinates.lat.toFixed(4)}° N, {attraction.coordinates.lng.toFixed(4)}° E
            </span>
          </div>

          {nearbyList.length > 0 && (
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-3">
                {t.attractions.nearby}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {nearbyList.map((near) => (
                  <button
                    key={near.id}
                    type="button"
                    onClick={() => setSelectedAttractionId(near.id)}
                    className="px-3.5 py-2 rounded-md bg-white border border-[#164A35]/15 text-sm text-[#0D3529] hover:border-[#D6A84B] transition-colors cursor-pointer"
                  >
                    {tText(near.name, lang)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
