import { useEffect, useState } from 'react';
import { Film, X } from 'lucide-react';
import { useCity } from '../context/CityContext';
import type { GalleryItem } from '../types/city';
import { tText } from '../utils/cityHelpers';
import { MediaPlate } from './MediaPlate';

const GALLERY_CATS = [
  { id: 'all', en: 'All', si: 'සියල්ල' },
  { id: 'heritage', en: 'Heritage', si: 'උරුමය' },
  { id: 'nature', en: 'Nature', si: 'සොබාදහම' },
  { id: 'wildlife', en: 'Wildlife', si: 'වනජීවී' },
  { id: 'temples', en: 'Temples', si: 'විහාරස්ථාන' },
  { id: 'culture', en: 'Culture', si: 'සංස්කෘතිය' },
  { id: 'city', en: 'City Life', si: 'නගර ජීවිතය' },
  { id: 'agriculture', en: 'Agriculture', si: 'කෘෂිකර්මය' },
  { id: 'events', en: 'Events', si: 'උත්සව' },
];

export function GalleryView() {
  const { lang, t, gallery, navigate } = useCity();
  const [category, setCategory] = useState('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visibleItems = gallery.filter(
    (g) => g.published && (category === 'all' || g.category === category),
  );

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.gallery}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.gallery.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </header>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {GALLERY_CATS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                category === cat.id
                  ? 'bg-[#164A35] text-white'
                  : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/40'
              }`}
            >
              {lang === 'si' ? cat.si : cat.en}
            </button>
          ))}
        </div>

        {/* Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 p-12 text-center bg-white rounded-xl border border-[#164A35]/10">
            <p className="text-sm text-[#0D3529]/75">{t.common.noResults}</p>
            <button
              type="button"
              onClick={() => setCategory('all')}
              className="mt-4 px-4 py-2 rounded-md bg-[#164A35] text-white text-xs font-medium cursor-pointer"
            >
              {t.common.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleItems.map((item) => (
              <figure key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="w-full text-left cursor-pointer block"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E8D9B9]/40">
                    <MediaPlate
                      src={item.image}
                      alt={tText(item.title, lang)}
                      plateCode={item.plateCode}
                      plateTone={item.plateTone}
                      captionHint={tText(item.caption, lang)}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="text-xs text-[#76543A]">
                      {item.plateCode} · {item.category}
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-semibold text-[#0D3529]">
                      {tText(item.title, lang)}
                    </h2>
                    <p className="mt-1 text-xs text-[#0D3529]/70 leading-relaxed line-clamp-2">
                      {tText(item.caption, lang)}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        )}

        {/* Video Gallery Reference Slots */}
        <section className="mt-20 p-8 md:p-10 rounded-xl bg-[#EFEAD9] border border-[#164A35]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#76543A] mb-2">
                <Film className="w-4 h-4" />
                <span>Media Archive</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
                {t.gallery.videoSectionTitle}
              </h2>
              <p className="mt-2 text-sm text-[#0D3529]/75 leading-relaxed">
                {t.gallery.videoSectionDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-medium hover:bg-[#0D3529] whitespace-nowrap cursor-pointer"
            >
              {lang === 'si' ? 'ඡායාරූප / වීඩියෝ එවන්න' : 'Contribute Verified Media'}
            </button>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={tText(activeItem.title, lang)}
        >
          <button
            type="button"
            aria-label={t.common.close}
            onClick={() => setActiveItem(null)}
            className="absolute inset-0 bg-[#0D3529]/85 backdrop-blur-xs cursor-pointer"
          />
          <div className="relative z-10 max-w-4xl w-full bg-[#F8F6EF] rounded-xl overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label={t.common.close}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-[#0D3529]/80 text-white hover:bg-[#0D3529] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] bg-[#0D3529]">
              <MediaPlate
                src={activeItem.image}
                alt={tText(activeItem.title, lang)}
                plateCode={activeItem.plateCode}
                plateTone={activeItem.plateTone}
                className="w-full h-full"
              />
            </div>
            <div className="p-6 md:p-7">
              <p className="text-xs text-[#76543A]">
                {activeItem.plateCode} · {activeItem.category} · {t.gallery.creditLabel}: {activeItem.credit}
              </p>
              <h2 className="mt-1 font-display text-2xl md:text-3xl font-semibold text-[#0D3529]">
                {tText(activeItem.title, lang)}
              </h2>
              <p className="mt-2 text-sm text-[#0D3529]/80 leading-relaxed">
                {tText(activeItem.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
