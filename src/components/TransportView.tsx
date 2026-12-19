import { useState } from 'react';
import { AlertTriangle, Bus, Car, Navigation, Train } from 'lucide-react';
import { useCity } from '../context/CityContext';
import { TRANSPORT_ROUTES } from '../data/seedData';
import { tText } from '../utils/cityHelpers';

const DESTINATIONS = [
  { id: 'dambulla', en: 'Dambulla Cave Temple', si: 'දඹුල්ල රජමහා විහාරය' },
  { id: 'sigiriya', en: 'Sigiriya Rock Fortress', si: 'සීගිරිය' },
  { id: 'kandy', en: 'Kandy', si: 'මහනුවර' },
  { id: 'colombo', en: 'Colombo', si: 'කොළඹ' },
  { id: 'anuradhapura', en: 'Anuradhapura', si: 'අනුරාධපුර' },
  { id: 'polonnaruwa', en: 'Polonnaruwa', si: 'පොළොන්නරුව' },
  { id: 'habarana', en: 'Habarana Railway Station', si: 'හබරණ දුම්රිය ස්ථානය' },
  { id: 'minneriya', en: 'Minneriya National Park', si: 'මින්නේරිය වනෝද්‍යානය' },
];

export function TransportView() {
  const { lang, t } = useCity();
  const [origin, setOrigin] = useState('colombo');
  const [destination, setDestination] = useState('dambulla');

  const originName = DESTINATIONS.find((d) => d.id === origin)?.en || 'Colombo';
  const destName = DESTINATIONS.find((d) => d.id === destination)?.en || 'Dambulla';
  const googleRouteUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    `${originName}, Sri Lanka`,
  )}&destination=${encodeURIComponent(`${destName}, Sri Lanka`)}`;

  const modes = [
    {
      icon: Bus,
      title: lang === 'si' ? 'බස් සේවා (A6 / A9)' : 'Bus Transportation (A6 / A9)',
      body:
        lang === 'si'
          ? 'දඹුල්ල ප්‍රධාන බස් නැවතුම්පොළ කොළඹ, මහනුවර, අනුරාධපුර, පොළොන්නරුව හා ත්‍රිකුණාමලය යා කරයි. ලංගම හා පෞද්ගලික බස් සේවා ක්‍රියාත්මක වේ.'
          : 'Dambulla Central Bus Stand links intercity SLTB and private buses along the A6 and A9 highways connecting Colombo, Kandy, Anuradhapura, Polonnaruwa, and Trincomalee.',
    },
    {
      icon: Train,
      title: lang === 'si' ? 'දුම්රිය සම්බන්ධතා' : 'Railway Connections',
      body:
        lang === 'si'
          ? 'දඹුල්ල නගරයට ඍජු දුම්රිය මාර්ගයක් නොමැත. ආසන්නතම දුම්රිය ස්ථාන වන්නේ හබරණ (ඊසාන දෙසින් කි.මී. 24), මාතලේ සහ කුරුණෑගලයි.'
          : 'Dambulla does not have a direct railway station. Nearest rail links are Habarana (~24 km northeast), Matale (south via A9), and Kurunegala (southwest via A6), continuing onward by bus or taxi.',
    },
    {
      icon: Car,
      title: lang === 'si' ? 'කුලී රථ, ත්‍රිරෝද රථ හා වාහන කුලියට දීම්' : 'Taxis, Tuk-Tuks & Car Rentals',
      body:
        lang === 'si'
          ? 'නගරය ඇතුළත කෙටි ගමන් සඳහා ත්‍රිරෝද රථ සහ සීගිරිය, කණ්ඩලම හා මින්නේරිය සඳහා කුලී රථ භාවිතා කළ හැකිය. ගමන ආරම්භ කිරීමට පෙර ගාස්තුව එකඟ වන්න.'
          : 'Tuk-tuks cover short town journeys while private hires and self-drive/chauffeured rentals connect regional attractions. Always confirm fares in advance before departing.',
    },
  ];

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.transport}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.transport.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.transport.subtitle}
          </p>
        </header>

        <div className="mt-6 p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/20 flex items-start gap-3 text-xs md:text-sm text-[#0D3529]">
          <AlertTriangle className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
          <p>{t.transport.scheduleNotice}</p>
        </div>

        {/* Route Finder */}
        <section className="mt-8 p-7 md:p-9 rounded-xl bg-white border border-[#164A35]/12">
          <h2 className="font-display text-3xl font-semibold text-[#0D3529] mb-6">
            {t.transport.routeFinderTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            <div className="md:col-span-4">
              <label htmlFor="route-origin" className="block text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-2">
                {t.transport.originLabel}
              </label>
              <select
                id="route-origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#164A35]/20 bg-[#F8F6EF] text-sm text-[#0D3529]"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {lang === 'si' ? d.si : d.en}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4">
              <label htmlFor="route-dest" className="block text-xs font-semibold uppercase tracking-wider text-[#76543A] mb-2">
                {t.transport.destLabel}
              </label>
              <select
                id="route-dest"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#164A35]/20 bg-[#F8F6EF] text-sm text-[#0D3529]"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {lang === 'si' ? d.si : d.en}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-4">
              <a
                href={googleRouteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#164A35] text-white text-sm font-semibold hover:bg-[#0D3529] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                {t.transport.openDirections}
              </a>
            </div>
          </div>
        </section>

        {/* Transport Modes */}
        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-[#0D3529] mb-6">
            {t.transport.modesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modes.map((m) => (
              <article key={m.title} className="p-6 bg-white rounded-xl border border-[#164A35]/10">
                <m.icon className="w-6 h-6 text-[#164A35] mb-4" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-[#0D3529] mb-2">
                  {m.title}
                </h3>
                <p className="text-sm text-[#0D3529]/75 leading-relaxed">{m.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Major Highway Corridors Table */}
        <section className="mt-12">
          <div className="overflow-x-auto bg-white rounded-xl border border-[#164A35]/12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#164A35]/15 bg-[#EFEAD9]/60 text-xs uppercase tracking-wider text-[#76543A]">
                  <th className="py-3.5 px-5 font-semibold">{lang === 'si' ? 'මාර්ගය' : 'Route'}</th>
                  <th className="py-3.5 px-5 font-semibold">{lang === 'si' ? 'ප්‍රධාන මාර්ග අංකය' : 'Corridor'}</th>
                  <th className="py-3.5 px-5 font-semibold">{lang === 'si' ? 'ආසන්න දුර' : 'Approx. Distance'}</th>
                  <th className="py-3.5 px-5 font-semibold">{lang === 'si' ? 'උපදෙස්' : 'Travel Guidance'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#164A35]/10 text-sm">
                {TRANSPORT_ROUTES.map((rt) => (
                  <tr key={rt.id} className="align-top">
                    <td className="py-4 px-5 font-semibold text-[#0D3529] whitespace-nowrap">
                      {tText(rt.origin, lang)} → {tText(rt.destination, lang)}
                    </td>
                    <td className="py-4 px-5 text-[#164A35] font-medium whitespace-nowrap">
                      {rt.corridor}
                    </td>
                    <td className="py-4 px-5 text-[#76543A] tabular-nums whitespace-nowrap">
                      ~{rt.approxDistanceKm} km
                    </td>
                    <td className="py-4 px-5 text-[#0D3529]/75 leading-relaxed min-w-[260px]">
                      {tText(rt.guidance, lang)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
