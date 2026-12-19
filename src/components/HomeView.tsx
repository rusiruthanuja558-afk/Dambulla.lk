import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Compass, MapPin } from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  AGRICULTURE_IMAGE,
  HERO_IMAGE,
  KANDALAMA_IMAGE,
  MINNERIYA_IMAGE,
  VERIFIED_HERITAGE_FACTS,
} from '../data/seedData';
import { tText } from '../utils/cityHelpers';
import { MediaPlate } from './MediaPlate';

gsap.registerPlugin(ScrollTrigger);

export function HomeView() {
  const {
    lang,
    t,
    navigate,
    attractions,
    directory,
    events,
    siteSettings,
    setSelectedAttractionId,
  } = useCity();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.reveal-section', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.facts-strip',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const featuredAttractions = attractions
    .filter((a) => a.published && a.featured)
    .slice(0, 6);
  const recentEvents = events.filter((e) => e.published).slice(0, 3);
  const civicHighlights = directory.filter((d) => d.published && d.featured).slice(0, 3);

  return (
    <div ref={rootRef}>
      {/* Cinematic Full-Bleed Hero */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-end bg-[#0D3529] text-white overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Dambulla Royal Cave Temple and Golden Temple rising above lush Sri Lankan forest at sunrise"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Measured scrim for crisp WCAG AA readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D3529]/95 via-[#0D3529]/55 to-[#0D3529]/35"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-8 pt-32 pb-16 md:pb-24">
          <p className="hero-reveal text-xs md:text-sm tracking-[0.2em] uppercase text-[#E8D9B9] mb-4">
            {t.hero.kicker}
          </p>

          <h1 className="hero-reveal font-display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.94] font-semibold tracking-[0.06em] text-white">
            {tText(siteSettings.heroTitle, lang)}
          </h1>

          <p className="hero-reveal mt-4 font-display text-2xl md:text-4xl text-[#E8D9B9] font-normal max-w-2xl leading-snug">
            {tText(siteSettings.heroSubtitle, lang)}
          </p>

          {lang === 'en' && (
            <p className="hero-reveal mt-2 text-sm md:text-base text-[#F8F6EF]/85 font-medium">
              {t.hero.sinhalaLine}
            </p>
          )}

          <p className="hero-reveal mt-6 text-base md:text-lg text-[#F8F6EF]/90 max-w-2xl leading-relaxed">
            {tText(siteSettings.heroDescription, lang)}
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('attractions')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D6A84B] text-[#0D3529] font-semibold text-sm hover:bg-[#E8D9B9] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.hero.ctaExplore}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/40 bg-[#0D3529]/35 backdrop-blur-xs text-white font-medium text-sm hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.hero.ctaHeritage}
            </button>
            <button
              type="button"
              onClick={() => navigate('map')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[#E8D9B9] hover:text-white font-medium text-sm underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" />
              {t.hero.ctaAttractions}
            </button>
          </div>

          <div className="mt-14 hidden md:flex items-center gap-2 text-xs text-[#E8D9B9]/75 tracking-widest uppercase">
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
            <span>{t.hero.scrollLabel}</span>
          </div>
        </div>
      </section>

      {/* Verified Heritage Facts Counter Strip */}
      <section className="facts-strip bg-[#0D3529] text-[#F8F6EF] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/12">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#E8D9B9]">
                {t.home.factsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#F8F6EF]/75 max-w-2xl">
                {t.home.factsSubtitle}
              </p>
            </div>
            <p className="text-xs text-[#E8D9B9]/70 whitespace-nowrap">
              UNESCO World Heritage Ref. 561
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-9">
            {VERIFIED_HERITAGE_FACTS.map((fact) => (
              <div key={fact.label.en} className="reveal-section space-y-1.5">
                <p className="font-display text-4xl md:text-5xl font-semibold text-[#D6A84B] tabular-nums">
                  {fact.value}
                  <span className="text-2xl ml-0.5">{fact.suffix}</span>
                </p>
                <p className="text-sm font-semibold text-white">
                  {tText(fact.label, lang)}
                </p>
                <p className="text-xs text-[#F8F6EF]/70 leading-relaxed">
                  {tText(fact.context, lang)} · {fact.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Destinations */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#164A35]/15">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0D3529]">
              {t.home.featuredTitle}
            </h2>
            <p className="mt-2.5 text-base text-[#0D3529]/75 leading-relaxed">
              {t.home.featuredSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('attractions')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#164A35] hover:text-[#76543A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.home.viewAllAttractions}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {featuredAttractions.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedAttractionId(item.id)}
                className="text-left w-full cursor-pointer flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E8D9B9]/40">
                  <MediaPlate
                    src={item.image}
                    alt={tText(item.name, lang)}
                    plateCode={item.plateCode}
                    plateTone={item.plateTone}
                    captionHint={tText(item.subtitle, lang)}
                    className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#76543A]">
                  <span>
                    {item.isRegional ? t.common.regionalAttraction : t.common.dambullaCity}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    ~{item.distanceFromDambullaKm} km
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0D3529] group-hover:text-[#164A35] transition-colors">
                  {tText(item.name, lang)}
                </h3>
                <p className="mt-2 text-sm text-[#0D3529]/75 leading-relaxed line-clamp-3">
                  {tText(item.description, lang)}
                </p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A35]">
                  {t.common.viewDetails}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* The Living City — Nature, Culture & Agriculture Split Band */}
      <section className="bg-[#EFEAD9] border-y border-[#164A35]/10">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0D3529]">
              {t.home.cityPillarsTitle}
            </h2>
            <p className="mt-2.5 text-base text-[#0D3529]/75 leading-relaxed">
              {t.home.cityPillarsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {[
              {
                title: t.nav.nature,
                body:
                  lang === 'si'
                    ? 'කණ්ඩලම වැව, වියළි කලාපීය වනාන්තර, පක්ෂි විශේෂ සහ මින්නේරිය–කවුඩුල්ල වන අලි සංරක්ෂණ කලාපය.'
                    : 'Reservoirs, dry-zone evergreen canopies, migratory waterbirds, and the elephant corridors linking Hurulu, Minneriya, and Kaudulla.',
                image: KANDALAMA_IMAGE,
                tab: 'nature' as const,
                meta: lang === 'si' ? 'පරිසරය හා ජෛව විවිධත්වය' : 'Ecosystems & Biodiversity',
              },
              {
                title: t.nav.agriculture,
                body:
                  lang === 'si'
                    ? 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය හරහා දිවයින පුරා එළවළු හා පලතුරු බෙදාහරින මධ්‍යම කෘෂිකාර්මික කේන්ද්‍රය.'
                    : 'Centered on the Dambulla Dedicated Economic Centre, connecting highland and dry-zone farming communities across Sri Lanka.',
                image: AGRICULTURE_IMAGE,
                tab: 'agriculture' as const,
                meta: lang === 'si' ? 'කෘෂිකර්මය හා වෙළඳපොල' : 'Dedicated Economic Centre',
              },
              {
                title: lang === 'si' ? 'වනජීවී සංරක්ෂණය' : 'Responsible Wildlife',
                body:
                  lang === 'si'
                    ? 'වන සතුන්ට ගරු කරමින්, නියමිත මාර්ග ඔස්සේ වගකිවයුතු සංචාරක පුරුදු අනුගමනය කිරීම.'
                    : 'Observing Sri Lankan wildlife from respectful distances with Department of Wildlife Conservation guidance and low-impact travel.',
                image: MINNERIYA_IMAGE,
                tab: 'nature' as const,
                meta: lang === 'si' ? 'වගකිවයුතු සංචාරය' : 'Conservation & Etiquette',
              },
            ].map((pillar) => (
              <button
                key={pillar.title}
                type="button"
                onClick={() => navigate('city-guide', { guideTab: pillar.tab })}
                className="group text-left bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#76543A] mb-1.5">{pillar.meta}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#0D3529]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#0D3529]/75 leading-relaxed">
                    {pillar.body}
                  </p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A35]">
                    {t.common.learnMore}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Civic Anchors + Cultural Updates Asymmetric Band */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left: Cultural Calendar */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 pb-5 border-b border-[#164A35]/15">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
                  {t.home.updatesTitle}
                </h2>
                <p className="mt-1.5 text-sm text-[#0D3529]/75 max-w-xl">
                  {t.home.updatesSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="text-xs font-semibold text-[#164A35] hover:text-[#76543A] whitespace-nowrap cursor-pointer"
              >
                {t.home.viewAllUpdates} →
              </button>
            </div>

            <div className="divide-y divide-[#164A35]/12">
              {recentEvents.map((ev) => (
                <article key={ev.id} className="py-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#76543A]">
                    <span>
                      {ev.isAnnualCalendar
                        ? t.events.calendarLabel
                        : t.events.announcementLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{tText(ev.dateLabel, lang)}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0D3529]">
                    {tText(ev.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-[#0D3529]/75 leading-relaxed">
                    {tText(ev.summary, lang)}
                  </p>
                  <p className="mt-2 text-xs text-[#0D3529]/55">
                    {t.common.source}: {ev.source}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right: Civic Directory Preview */}
          <div className="lg:col-span-5">
            <div className="pb-5 border-b border-[#164A35]/15">
              <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
                {t.home.directoryPreviewTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[#0D3529]/75">
                {t.home.directoryPreviewSubtitle}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {civicHighlights.map((item) => (
                <div
                  key={item.id}
                  className="p-5 bg-white rounded-lg border border-[#164A35]/10"
                >
                  <p className="text-xs text-[#76543A]">
                    {tText(item.location, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0D3529]">
                    {tText(item.name, lang)}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#0D3529]/75 leading-relaxed">
                    {tText(item.description, lang)}
                  </p>
                  <p className="mt-2.5 text-xs text-[#76543A]">
                    {t.directory.contactLabel}:{' '}
                    {item.contactPhone ?? t.common.informationComingSoon}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('directory')}
                className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-medium hover:bg-[#0D3529] transition-colors cursor-pointer"
              >
                {t.home.openDirectory}
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-5 py-2.5 rounded-md border border-[#164A35]/25 text-[#0D3529] text-sm font-medium hover:bg-[#164A35]/6 transition-colors cursor-pointer"
              >
                {t.common.submitListing}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Planner Callout Band */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pb-6">
        <div className="rounded-xl bg-[#164A35] text-[#F8F6EF] p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#D6A84B] mb-2">
              {t.nav.planner}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white">
              {t.home.plannerBannerTitle}
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#F8F6EF]/80 leading-relaxed">
              {t.home.plannerBannerSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('planner')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D6A84B] text-[#0D3529] font-semibold text-sm hover:bg-[#E8D9B9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              {t.home.openPlanner}
            </button>
            <button
              type="button"
              onClick={() => navigate('transport')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.nav.transport}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
