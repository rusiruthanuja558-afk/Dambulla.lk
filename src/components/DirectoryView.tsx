import { useMemo, useState } from 'react';
import { ExternalLink, Info, Navigation, Search } from 'lucide-react';
import { useCity } from '../context/CityContext';
import type { DirectoryGroup } from '../types/city';
import {
  buildGoogleMapsDirectionsUrl,
  filterDirectoryListings,
  isSafeHttpUrl,
  tText,
} from '../utils/cityHelpers';
import { MediaPlate } from './MediaPlate';

const HOTEL_CATS = [
  { id: 'all', en: 'All', si: 'සියල්ල' },
  { id: 'luxury', en: 'Luxury Hotels', si: 'සුඛෝපභෝගී හෝටල්' },
  { id: 'boutique', en: 'Boutique Hotels', si: 'බුටික් හෝටල්' },
  { id: 'resort', en: 'Resorts', si: 'නිවාඩු නිකේතන' },
  { id: 'guesthouse', en: 'Guest Houses', si: 'ආගන්තුක නිවාස' },
  { id: 'budget', en: 'Budget Accommodation', si: 'අඩු වියදම් නවාතැන්' },
  { id: 'ecolodge', en: 'Eco Lodges', si: 'පරිසර හිතකාමී නවාතැන්' },
];

const DINING_CATS = [
  { id: 'all', en: 'All', si: 'සියල්ල' },
  { id: 'srilankan', en: 'Sri Lankan Restaurants', si: 'ශ්‍රී ලාංකේය අවන්හල්' },
  { id: 'traditional', en: 'Traditional Food', si: 'සාම්ප්‍රදායික ආහාර' },
  { id: 'cafe', en: 'Local Cafes', si: 'කැෆේ' },
  { id: 'family', en: 'Family Restaurants', si: 'පවුලේ අවන්හල්' },
  { id: 'juicebar', en: 'Juice Bars', si: 'පලතුරු බීම හල්' },
  { id: 'village', en: 'Traditional Village Food', si: 'ගැමි ආහාර' },
];

const BUSINESS_CATS = [
  { id: 'all', en: 'All', si: 'සියල්ල' },
  { id: 'hotels', en: 'Hotels', si: 'හෝටල්' },
  { id: 'restaurants', en: 'Restaurants', si: 'අවන්හල්' },
  { id: 'shops', en: 'Shops', si: 'වෙළඳසැල්' },
  { id: 'supermarkets', en: 'Markets & Supermarkets', si: 'වෙළඳපොල හා සුපිරි වෙළඳසැල්' },
  { id: 'hospitals', en: 'Hospitals', si: 'රෝහල්' },
  { id: 'medical', en: 'Medical Centres', si: 'වෛද්‍ය මධ්‍යස්ථාන' },
  { id: 'pharmacies', en: 'Pharmacies', si: 'ෆාමසි' },
  { id: 'banks', en: 'Banks', si: 'බැංකු' },
  { id: 'atms', en: 'ATMs', si: 'ATM යන්ත්‍ර' },
  { id: 'fuel', en: 'Fuel Stations', si: 'ඉන්ධන පිරවුම්හල්' },
  { id: 'vehicle', en: 'Vehicle Services', si: 'වාහන සේවා' },
  { id: 'education', en: 'Education', si: 'අධ්‍යාපන' },
  { id: 'professional', en: 'Professional & Civic', si: 'වෘත්තීය හා පොදු සේවා' },
  { id: 'tourist', en: 'Tourist & Transit Services', si: 'සංචාරක හා ප්‍රවාහන' },
];

export function DirectoryView() {
  const { lang, t, directory, directoryTab, setDirectoryTab, navigate } = useCity();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const handleGroupChange = (group: DirectoryGroup) => {
    setDirectoryTab(group);
    setCategory('all');
  };

  const activeCategories =
    directoryTab === 'accommodation'
      ? HOTEL_CATS
      : directoryTab === 'dining'
        ? DINING_CATS
        : BUSINESS_CATS;

  const filtered = useMemo(
    () =>
      filterDirectoryListings(directory, {
        group: directoryTab,
        category,
        query,
      }),
    [directory, directoryTab, category, query],
  );

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.directory}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.directory.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.directory.subtitle}
          </p>
        </header>

        {/* Accuracy Standard Notice */}
        <div className="mt-6 p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/20 flex items-start gap-3 text-xs md:text-sm text-[#0D3529]">
          <Info className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t.directory.accuracyNotice}</p>
        </div>

        {/* Group Tabs & Search */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div role="tablist" className="inline-flex p-1 rounded-lg bg-[#EFEAD9] border border-[#164A35]/10 self-start">
            {[
              { id: 'accommodation' as const, label: t.directory.tabHotels },
              { id: 'dining' as const, label: t.directory.tabDining },
              { id: 'business' as const, label: t.directory.tabBusiness },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={directoryTab === tab.id}
                type="button"
                onClick={() => handleGroupChange(tab.id)}
                className={`px-4 py-2 rounded-md text-xs md:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  directoryTab === tab.id
                    ? 'bg-[#164A35] text-white'
                    : 'text-[#0D3529]/80 hover:text-[#0D3529]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="directory-search" className="sr-only">
              {t.common.searchPlaceholder}
            </label>
            <Search className="w-4 h-4 text-[#76543A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#164A35]/20 text-sm text-[#0D3529]"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="mt-5 flex flex-wrap gap-2">
          {activeCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                category === cat.id
                  ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                  : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/35'
              }`}
            >
              {lang === 'si' ? cat.si : cat.en}
            </button>
          ))}
        </div>

        {/* Listings */}
        {filtered.length === 0 ? (
          <div className="mt-10 p-12 text-center bg-white rounded-xl border border-[#164A35]/10">
            <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
              {t.directory.emptySubmitTitle}
            </h2>
            <p className="mt-2 text-sm text-[#0D3529]/75 max-w-lg mx-auto leading-relaxed">
              {t.directory.emptySubmitDesc}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-medium hover:bg-[#0D3529] cursor-pointer"
              >
                {t.common.submitListing}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-md border border-[#164A35]/20 text-[#0D3529] text-sm font-medium cursor-pointer"
              >
                {t.common.resetFilters}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => {
              const dirUrl = buildGoogleMapsDirectionsUrl(
                item.name.en,
                item.coordinates,
              );
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden border border-[#164A35]/10 flex flex-col"
                >
                  {item.image && (
                    <div className="aspect-[16/9] overflow-hidden">
                      <MediaPlate
                        src={item.image}
                        alt={tText(item.name, lang)}
                        plateCode="DIR"
                        className="w-full h-full"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#76543A]">
                      <span className="capitalize">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.verificationStatus === 'verified-public'
                          ? lang === 'si'
                            ? 'පොදු ආයතනය'
                            : 'Public Institution'
                          : lang === 'si'
                            ? 'සම්බන්ධතා තහවුරු කරන්න'
                            : 'Verify contact directly'}
                      </span>
                    </div>

                    <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#0D3529]">
                      {tText(item.name, lang)}
                    </h2>

                    <p className="mt-1 text-xs text-[#164A35] font-medium">
                      {tText(item.location, lang)}
                    </p>

                    <p className="mt-3 text-sm text-[#0D3529]/75 leading-relaxed">
                      {tText(item.description, lang)}
                    </p>

                    <dl className="mt-5 pt-4 border-t border-[#164A35]/10 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#76543A]">{t.directory.contactLabel}</dt>
                        <dd className="text-right text-[#0D3529] font-medium">
                          {item.contactPhone ?? t.common.informationComingSoon}
                        </dd>
                      </div>
                      {item.group === 'accommodation' && (
                        <div className="flex justify-between gap-3">
                          <dt className="text-[#76543A]">{t.directory.priceLabel}</dt>
                          <dd className="text-right text-[#0D3529]">
                            {item.priceNote ? tText(item.priceNote, lang) : t.common.informationComingSoon}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-auto pt-5 flex flex-wrap gap-2">
                      <a
                        href={dirUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#164A35] text-white text-xs font-medium hover:bg-[#0D3529] transition-colors"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        {t.common.directions}
                      </a>

                      {item.websiteUrl && isSafeHttpUrl(item.websiteUrl) && (
                        <a
                          href={item.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#164A35]/20 text-[#0D3529] text-xs font-medium hover:bg-[#164A35]/6"
                        >
                          {t.directory.websiteLabel}
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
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
