import { useMemo } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Info,
  Navigation,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import { SUGGESTED_PLANS } from '../data/seedData';
import {
  buildGoogleMapsDirectionsUrl,
  calculatePlanHours,
  haversineDistanceKm,
  tText,
} from '../utils/cityHelpers';

export function PlannerView() {
  const {
    lang,
    t,
    attractions,
    itinerary,
    addToItinerary,
    removeFromItinerary,
    moveItineraryStop,
    replaceItinerary,
    clearItinerary,
  } = useCity();

  const attractionMap = useMemo(
    () => new Map(attractions.map((a) => [a.id, a])),
    [attractions],
  );

  const totalHours = useMemo(
    () => calculatePlanHours(itinerary, attractions),
    [itinerary, attractions],
  );

  const availableAttractions = attractions.filter(
    (a) => a.published && !itinerary.some((s) => s.attractionId === a.id),
  );

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.planner}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.planner.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.planner.subtitle}
          </p>
        </header>

        <div className="mt-6 p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/20 flex items-start gap-3 text-xs md:text-sm text-[#0D3529]">
          <Info className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
          <p>{t.planner.suggestedNotice}</p>
        </div>

        {/* Suggested Plans */}
        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold text-[#0D3529] mb-4">
            {t.planner.suggestedPlansTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SUGGESTED_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="p-5 bg-white rounded-xl border border-[#164A35]/12 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#76543A] tabular-nums">
                    {plan.days} {t.planner.dayLabel} · {plan.stops.length} {t.planner.stopsCount}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0D3529]">
                    {tText(plan.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#0D3529]/75 leading-relaxed">
                    {tText(plan.subtitle, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => replaceItinerary(plan.stops)}
                  className="mt-4 px-4 py-2 rounded-md border border-[#164A35]/25 text-xs font-semibold text-[#164A35] hover:bg-[#164A35] hover:text-white transition-colors cursor-pointer self-start"
                >
                  {t.planner.loadPlan}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Itinerary & Destination Picker */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Plan */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#164A35]/12 p-6 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#164A35]/12">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
                  {t.planner.myItineraryTitle}
                </h2>
                <p className="mt-1 text-xs text-[#76543A] tabular-nums">
                  {itinerary.length} {t.planner.stopsCount} · {t.planner.totalEstHours}: ~{totalHours.toFixed(1)} {t.attractions.hours}
                </p>
              </div>
              {itinerary.length > 0 && (
                <div className="flex items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#164A35]/20 text-xs font-medium text-[#0D3529] hover:bg-[#164A35]/5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    {t.planner.printSummary}
                  </button>
                  <button
                    type="button"
                    onClick={clearItinerary}
                    className="px-3 py-1.5 rounded-md text-xs font-medium text-[#76543A] hover:underline cursor-pointer"
                  >
                    {t.planner.clearAll}
                  </button>
                </div>
              )}
            </div>

            {itinerary.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#0D3529]/70">
                {t.planner.emptyItinerary}
              </p>
            ) : (
              <ol className="divide-y divide-[#164A35]/10">
                {itinerary.map((stop, idx) => {
                  const att = attractionMap.get(stop.attractionId);
                  if (!att) return null;
                  const prevAtt = idx > 0 ? attractionMap.get(itinerary[idx - 1].attractionId) : null;
                  const legKm = prevAtt
                    ? haversineDistanceKm(prevAtt.coordinates, att.coordinates)
                    : null;

                  return (
                    <li key={stop.attractionId} className="py-4 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-[#76543A] tabular-nums">
                          {t.planner.dayLabel} {stop.day} · {stop.slot} · ~{att.suggestedDurationHours} {t.attractions.hours}
                          {legKm !== null ? ` · ~${legKm} km straight-line from previous` : ''}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#0D3529]">
                          {tText(att.name, lang)}
                        </h3>
                        <a
                          href={buildGoogleMapsDirectionsUrl(att.name.en, att.coordinates)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#164A35] underline"
                        >
                          <Navigation className="w-3 h-3" />
                          {t.common.directions}
                        </a>
                      </div>

                      <div className="flex items-center gap-1 shrink-0 no-print">
                        <button
                          type="button"
                          onClick={() => moveItineraryStop(stop.attractionId, 'up')}
                          disabled={idx === 0}
                          aria-label={`Move ${att.name.en} up`}
                          className="p-1.5 rounded border border-[#164A35]/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItineraryStop(stop.attractionId, 'down')}
                          disabled={idx === itinerary.length - 1}
                          aria-label={`Move ${att.name.en} down`}
                          className="p-1.5 rounded border border-[#164A35]/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromItinerary(stop.attractionId)}
                          aria-label={`Remove ${att.name.en}`}
                          className="p-1.5 rounded border border-[#164A35]/15 text-[#76543A] hover:bg-[#76543A]/10 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {/* Add Destinations */}
          <div className="lg:col-span-5 bg-[#EFEAD9] rounded-xl p-6 border border-[#164A35]/10 no-print">
            <h2 className="font-display text-2xl font-semibold text-[#0D3529] mb-4">
              {t.planner.addDestinationsTitle}
            </h2>
            <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              {availableAttractions.length === 0 ? (
                <p className="text-xs text-[#0D3529]/70 py-4">
                  {lang === 'si' ? 'සියලුම ස්ථාන සැලසුමට එක් කර ඇත.' : 'All published destinations are already in your plan.'}
                </p>
              ) : (
                availableAttractions.map((att) => (
                  <div
                    key={att.id}
                    className="p-3.5 bg-white rounded-lg border border-[#164A35]/10 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-[#0D3529] truncate">
                        {tText(att.name, lang)}
                      </p>
                      <p className="text-xs text-[#76543A] tabular-nums">
                        {att.isRegional ? t.common.regionalAttraction : t.common.dambullaCity} · ~{att.distanceFromDambullaKm} km
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToItinerary(att.id, att.isRegional ? 2 : 1, 'morning')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#164A35] text-white text-xs font-medium hover:bg-[#0D3529] shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {lang === 'si' ? 'එක්' : 'Add'}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
