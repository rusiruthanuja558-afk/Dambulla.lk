import { useState } from 'react';
import { Calendar, Info } from 'lucide-react';
import { useCity } from '../context/CityContext';
import { tText } from '../utils/cityHelpers';

export function EventsNewsView() {
  const { lang, t, events, navigate } = useCity();
  const [filter, setFilter] = useState<'all' | 'calendar' | 'announcement'>('all');

  const visible = events.filter((ev) => {
    if (!ev.published) return false;
    if (filter === 'calendar') return ev.isAnnualCalendar;
    if (filter === 'announcement') return !ev.isAnnualCalendar;
    return true;
  });

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.events}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.events.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.events.subtitle}
          </p>
        </header>

        <div className="mt-6 p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/20 flex items-start gap-3 text-xs md:text-sm text-[#0D3529]">
          <Info className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
          <p>{t.events.honestyNotice}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-lg bg-[#EFEAD9] border border-[#164A35]/10">
            {[
              { id: 'all' as const, label: t.common.all },
              { id: 'calendar' as const, label: t.events.calendarLabel },
              { id: 'announcement' as const, label: t.events.announcementLabel },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs md:text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  filter === tab.id ? 'bg-[#164A35] text-white' : 'text-[#0D3529]/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate('admin')}
            className="text-xs font-semibold text-[#164A35] hover:underline cursor-pointer"
          >
            {lang === 'si' ? 'පරිපාලක පුවරුවේ දැන්වීමක් එක් කරන්න →' : 'Publish announcement in Admin Demo →'}
          </button>
        </div>

        <div className="mt-8 divide-y divide-[#164A35]/15 border-y border-[#164A35]/15">
          {visible.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#0D3529]/70">
              {t.common.noResults}
            </p>
          ) : (
            visible.map((ev) => (
              <article key={ev.id} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                <div className="md:col-span-3 space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164A35]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.isAnnualCalendar ? t.events.calendarLabel : t.events.announcementLabel}</span>
                  </div>
                  <p className="text-xs text-[#76543A]">{tText(ev.dateLabel, lang)}</p>
                  <p className="text-[11px] text-[#0D3529]/55 tabular-nums">
                    {t.events.publishedOn}: {ev.publishedDate}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#0D3529]">
                    {tText(ev.title, lang)}
                  </h2>
                  <p className="text-sm md:text-base text-[#0D3529]/80 leading-relaxed max-w-3xl">
                    {tText(ev.summary, lang)}
                  </p>
                  <p className="text-xs text-[#76543A]">
                    {t.common.source}: {ev.source}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
