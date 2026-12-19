import { ArrowUp } from 'lucide-react';
import { useCity } from '../context/CityContext';

export function Footer() {
  const { lang, setLang, t, navigate, setSelectedAttractionId, attractions } = useCity();

  const keyLandmarks = attractions.filter((a) => a.published && a.featured).slice(0, 5);

  return (
    <footer className="bg-[#0D3529] text-[#F8F6EF] mt-20">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-3xl font-semibold tracking-[0.14em] text-[#E8D9B9] cursor-pointer"
            >
              {t.brandWordmark}
            </button>
            <p className="text-sm text-[#E8D9B9]/90 leading-relaxed max-w-sm">
              {t.tagline}
            </p>
            <p className="text-xs text-[#F8F6EF]/65 leading-relaxed max-w-sm">
              {t.common.independentNotice}
            </p>
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLang('si')}
                className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                  lang === 'si'
                    ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                    : 'border border-white/25 text-white/85 hover:bg-white/10'
                }`}
              >
                සිංහල
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                    : 'border border-white/25 text-white/85 hover:bg-white/10'
                }`}
              >
                ENGLISH
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs tracking-widest uppercase text-[#D6A84B] font-semibold">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6EF]/80">
              <li><button type="button" onClick={() => navigate('home')} className="hover:text-white cursor-pointer">{t.nav.home}</button></li>
              <li><button type="button" onClick={() => navigate('about')} className="hover:text-white cursor-pointer">{t.nav.about}</button></li>
              <li><button type="button" onClick={() => navigate('attractions')} className="hover:text-white cursor-pointer">{t.nav.attractions}</button></li>
              <li><button type="button" onClick={() => navigate('map')} className="hover:text-white cursor-pointer">{t.nav.map}</button></li>
              <li><button type="button" onClick={() => navigate('planner')} className="hover:text-white cursor-pointer">{t.nav.planner}</button></li>
              <li><button type="button" onClick={() => navigate('gallery')} className="hover:text-white cursor-pointer">{t.nav.gallery}</button></li>
            </ul>
          </div>

          {/* Key Landmarks */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs tracking-widest uppercase text-[#D6A84B] font-semibold">
              {t.footer.destinations}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6EF]/80">
              {keyLandmarks.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('attractions');
                      setSelectedAttractionId(item.id);
                    }}
                    className="text-left hover:text-white cursor-pointer"
                  >
                    {item.name[lang] || item.name.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* City Guide & Directory */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs tracking-widest uppercase text-[#D6A84B] font-semibold">
              {t.footer.citySections}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F8F6EF]/80">
              <li><button type="button" onClick={() => navigate('city-guide', { guideTab: 'nature' })} className="hover:text-white cursor-pointer">{t.nav.nature}</button></li>
              <li><button type="button" onClick={() => navigate('city-guide', { guideTab: 'agriculture' })} className="hover:text-white cursor-pointer">{t.nav.agriculture}</button></li>
              <li><button type="button" onClick={() => navigate('directory', { directoryTab: 'accommodation' })} className="hover:text-white cursor-pointer">{t.nav.hotels}</button></li>
              <li><button type="button" onClick={() => navigate('directory', { directoryTab: 'business' })} className="hover:text-white cursor-pointer">{t.nav.businesses}</button></li>
              <li><button type="button" onClick={() => navigate('transport')} className="hover:text-white cursor-pointer">{t.nav.transport}</button></li>
              <li><button type="button" onClick={() => navigate('contact')} className="hover:text-white cursor-pointer">{t.nav.contact}</button></li>
              <li><button type="button" onClick={() => navigate('admin')} className="text-[#E8D9B9]/85 hover:text-white cursor-pointer">{t.nav.admin}</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F8F6EF]/65">
          <div className="space-y-1 max-w-3xl">
            <p className="text-[#F8F6EF]/85">{t.footer.copyright}</p>
            <p className="leading-relaxed">{t.footer.disclaimer}</p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 self-start md:self-center text-[#E8D9B9] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            {t.common.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
