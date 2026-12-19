import { useMemo, useState } from 'react';
import { ArrowRight, BookmarkPlus, Check, Navigation, Search } from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  buildGoogleMapsDirectionsUrl,
  filterAttractions,
  tText,
} from '../utils/cityHelpers';
import { MediaPlate } from './MediaPlate';

export function AttractionsView() {
  const {
    lang,
    t,
    attractions,
    setSelectedAttractionId,
    itinerary,
    addToItinerary,
  } = useCity();

  const [scope, setScope] = useState<'all' | 'city' | 'regional'>('all');
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterAttractions(attractions, { scope, category, query }),
    [attractions, scope, category, query],
  );

  const cityCount = attractions.filter((a) => a.published && !a.isRegional).length;
  const regionalCount = attractions.filter((a) => a.published && a.isRegional).length;

  const categories = [
    { id: 'all', label: t.common.all },
    { id: 'heritage', label: lang === 'si' ? 'උරුම ස්ථාන' : 'Heritage' },
    { id: 'archaeology', label: lang === 'si' ? 'පුරාවිද්‍යා' : 'Archaeology' },
    { id: 'nature', label: lang === 'si' ? 'සොබාදහම' : 'Nature' },
    { id: 'wildlife', label: lang === 'si' ? 'වනජීවී' : 'Wildlife' },
    { id: 'viewpoint', label: lang === 'si' ? 'නැරඹුම් ස්ථාන' : 'Viewpoints' },
  ];

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.attractions}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.attractions.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.attractions.subtitle}
          </p>
        </header>

        {/* Controls Bar */}
        <div className="mt-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Scope Segmented Control */}
            <div
              role="group"
              aria-label="Filter by city or regional scope"
              className="inline-flex p-1 rounded-lg bg-[#EFEAD9] border border-[#164A35]/10 self-start"
            >
              {[
                { id: 'all' as const, label: `${t.attractions.scopeAll} (${cityCount + regionalCount})` },
                { id: 'city' as const, label: `${t.attractions.scopeCity} (${cityCount})` },
                { id: 'regional' as const, label: `${t.attractions.scopeRegional} (${regionalCount})` },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScope(opt.id)}
                  className={`px-3.5 py-2 rounded-md text-xs md:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    scope === opt.id
                      ? 'bg-[#164A35] text-white shadow-xs'
                      : 'text-[#0D3529]/80 hover:text-[#0D3529]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <label htmlFor="attractions-search" className="sr-only">
                {t.common.searchPlaceholder}
              </label>
              <Search className="w-4 h-4 text-[#76543A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="attractions-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.common.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#164A35]/20 text-sm text-[#0D3529] placeholder:text-[#0D3529]/45"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  category === cat.id
                    ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                    : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/35'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {scope !== 'city' && (
            <p className="text-xs text-[#76543A] leading-relaxed">
              {t.attractions.regionalNote}
            </p>
          )}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-14 py-16 text-center bg-white rounded-xl border border-[#164A35]/10">
            <p className="text-base text-[#0D3529]/75">{t.common.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setCategory('all');
                setQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-md bg-[#164A35] text-white text-sm font-medium cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {filtered.map((item) => {
              const saved = itinerary.some((s) => s.attractionId === item.id);
              const dirUrl = buildGoogleMapsDirectionsUrl(item.name.en, item.coordinates);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden border border-[#164A35]/10 flex flex-col hover:shadow-md transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedAttractionId(item.id)}
                    className="aspect-[4/3] w-full overflow-hidden block cursor-pointer text-left"
                  >
                    <MediaPlate
                      src={item.image}
                      alt={tText(item.name, lang)}
                      plateCode={item.plateCode}
                      plateTone={item.plateTone}
                      captionHint={tText(item.subtitle, lang)}
                      className="w-full h-full hover:scale-[1.03] transition-transform duration-500"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#76543A]">
                      <span className={item.isRegional ? 'font-medium text-[#76543A]' : 'font-medium text-[#164A35]'}>
                        {item.isRegional ? t.common.regionalAttraction : t.common.dambullaCity}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">~{item.distanceFromDambullaKm} km</span>
                    </div>

                    <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0D3529]">
                      <button
                        type="button"
                        onClick={() => setSelectedAttractionId(item.id)}
                        className="text-left hover:text-[#164A35] cursor-pointer"
                      >
                        {tText(item.name, lang)}
                      </button>
                    </h2>

                    <p className="mt-2 text-sm text-[#0D3529]/75 leading-relaxed line-clamp-3">
                      {tText(item.description, lang)}
                    </p>

                    <div className="mt-auto pt-5 border-t border-[#164A35]/10 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedAttractionId(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A35] hover:text-[#76543A] cursor-pointer"
                      >
                        {t.common.viewDetails}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={dirUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.common.directions}: ${tText(item.name, lang)}`}
                          className="p-2 rounded-md border border-[#164A35]/18 text-[#0D3529] hover:bg-[#164A35]/6 transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => addToItinerary(item.id)}
                          aria-label={`${t.common.addToPlanner}: ${tText(item.name, lang)}`}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                            saved
                              ? 'bg-[#164A35] text-white'
                              : 'bg-[#EFEAD9] text-[#0D3529] hover:bg-[#D6A84B]'
                          }`}
                        >
                          {saved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                          {saved ? (lang === 'si' ? 'සුරැකිණි' : 'Saved') : (lang === 'si' ? 'එක් කරන්න' : 'Plan')}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
