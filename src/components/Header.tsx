import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useCity } from '../context/CityContext';
import type { ViewId } from '../types/city';

export function Header() {
  const { lang, setLang, t, activeView, navigate } = useCity();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isHeroTop = activeView === 'home' && !scrolled && !menuOpen;

  const primaryLinks: { id: ViewId; label: string }[] = [
    { id: 'about', label: t.nav.heritage },
    { id: 'attractions', label: t.nav.attractions },
    { id: 'city-guide', label: t.nav.cityGuide },
    { id: 'map', label: t.nav.map },
    { id: 'planner', label: t.nav.planner },
  ];

  const handleNav = (
    id: ViewId,
    options?: Parameters<typeof navigate>[1],
  ) => {
    navigate(id, options);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isHeroTop
            ? 'bg-gradient-to-b from-[#0D3529]/80 to-transparent text-white border-b border-white/10'
            : 'bg-[#F8F6EF]/95 backdrop-blur-md text-[#0D3529] border-b border-[#164A35]/12 shadow-sm'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="font-display text-xl md:text-[26px] font-semibold tracking-[0.1em] md:tracking-[0.14em] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            aria-label={t.brandFull}
          >
            {t.brandWordmark}
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {primaryLinks.map((link) => {
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isHeroTop
                      ? isActive
                        ? 'text-[#E8D9B9]'
                        : 'text-white/90 hover:text-white'
                      : isActive
                        ? 'text-[#164A35] font-semibold'
                        : 'text-[#0D3529]/75 hover:text-[#0D3529]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D6A84B]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className={`flex items-center rounded-md border text-xs font-medium overflow-hidden ${
                isHeroTop
                  ? 'border-white/25 bg-[#0D3529]/45 text-white'
                  : 'border-[#164A35]/20 bg-white text-[#0D3529]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('si')}
                aria-pressed={lang === 'si'}
                className={`px-2.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  lang === 'si'
                    ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                    : 'hover:opacity-80'
                }`}
              >
                සිංහල
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'bg-[#D6A84B] text-[#0D3529] font-semibold'
                    : 'hover:opacity-80'
                }`}
              >
                ENGLISH
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.common.close : t.nav.menu}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                isHeroTop
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-[#164A35]/20 text-[#0D3529] hover:bg-[#164A35]/5'
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span className="hidden sm:inline">{t.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full Directory Slide-Over Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
        >
          <button
            type="button"
            aria-label={t.common.close}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#0D3529]/55 backdrop-blur-xs cursor-pointer"
          />
          <aside className="relative z-10 w-full max-w-md bg-[#F8F6EF] text-[#0D3529] h-full overflow-y-auto shadow-2xl flex flex-col justify-between p-7 md:p-9">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#164A35]/15">
                <span className="font-display text-2xl font-semibold tracking-[0.12em]">
                  {t.brandWordmark}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.common.close}
                  className="p-2 rounded-md hover:bg-[#164A35]/8 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
                    {t.footer.quickLinks}
                  </p>
                  <ul className="space-y-2.5 text-lg font-display font-medium">
                    {[
                      { label: t.nav.home, view: 'home' as ViewId },
                      { label: t.nav.about, view: 'about' as ViewId },
                      { label: t.nav.attractions, view: 'attractions' as ViewId },
                      { label: t.nav.map, view: 'map' as ViewId },
                      { label: t.nav.planner, view: 'planner' as ViewId },
                      { label: t.nav.gallery, view: 'gallery' as ViewId },
                      { label: t.nav.events, view: 'events' as ViewId },
                    ].map((item) => (
                      <li key={item.view}>
                        <button
                          type="button"
                          onClick={() => handleNav(item.view)}
                          className={`w-full text-left py-1 hover:text-[#164A35] hover:translate-x-1 transition-all cursor-pointer ${
                            activeView === item.view ? 'text-[#B6882E] font-semibold' : ''
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#164A35]/12 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <button
                    type="button"
                    onClick={() => handleNav('city-guide', { guideTab: 'nature' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.nature}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('city-guide', { guideTab: 'culture' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.culture}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('city-guide', { guideTab: 'agriculture' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.agriculture}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('city-guide', { guideTab: 'services' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.services}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('directory', { directoryTab: 'accommodation' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.hotels}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('directory', { directoryTab: 'dining' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.restaurants}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('directory', { directoryTab: 'business' })}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.businesses}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('transport')}
                    className="text-left text-[#0D3529]/80 hover:text-[#164A35] cursor-pointer"
                  >
                    {t.nav.transport}
                  </button>
                </div>

                <div className="pt-5 border-t border-[#164A35]/12 flex items-center gap-4 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => handleNav('contact')}
                    className="px-4 py-2 rounded-md bg-[#164A35] text-white hover:bg-[#0D3529] transition-colors cursor-pointer"
                  >
                    {t.nav.contact}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNav('admin')}
                    className="px-4 py-2 rounded-md border border-[#164A35]/25 text-[#0D3529] hover:bg-[#164A35]/8 transition-colors cursor-pointer"
                  >
                    {t.nav.admin}
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-8 pt-4 border-t border-[#164A35]/10 text-xs text-[#76543A] leading-relaxed">
              {t.common.independentNotice}
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
