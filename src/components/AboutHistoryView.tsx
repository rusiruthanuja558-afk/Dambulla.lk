import { ExternalLink } from 'lucide-react';
import { useCity } from '../context/CityContext';
import { CAVE_INTERIOR_IMAGE, INITIAL_TIMELINE } from '../data/seedData';
import { tText } from '../utils/cityHelpers';

export function AboutHistoryView() {
  const { lang, t, navigate } = useCity();

  const pillars = [
    {
      title: t.about.introTitle,
      body:
        lang === 'si'
          ? 'දඹුල්ල යනු මධ්‍යම පළාතේ මාතලේ දිස්ත්‍රික්කයේ පිහිටි ඓතිහාසික වශයෙන් වැදගත් නගරයකි. රංගිරි දඹුල්ල ලෙන් විහාරය, පුරාණ වැව් පද්ධති සහ විශේෂිත ආර්ථික මධ්‍යස්ථානය හේතුවෙන් ආගමික, සංස්කෘතික හා ආර්ථික කේන්ද්‍රස්ථානයක් ලෙස සුවිශේෂී ස්ථානයක් හිමි කර ගනී.'
          : 'Dambulla sits in the northern Matale District of Sri Lanka’s Central Province. Known globally for the UNESCO-listed Rangiri Dambulla Cave Temple, the city simultaneously acts as the southern gateway to Sri Lanka’s Cultural Triangle and one of the island’s primary agricultural distribution hubs.',
    },
    {
      title: t.about.geographyTitle,
      body:
        lang === 'si'
          ? 'කොළඹ සිට A6 මාර්ගය හරහා ආසන්න වශයෙන් කි.මී. 150ක් ද, මහනුවරට උතුරින් A9 මාර්ගය ඔස්සේ කි.මී. 72ක් ද දුරින් පිහිටා ඇත. මෙම භූගෝලීය පිහිටීම අනුරාධපුරය, පොළොන්නරුව, සීගිරිය හා ත්‍රිකුණාමලය යා කරන ප්‍රධාන සන්ධිස්ථානයකි.'
          : 'Positioned at the intersection of the A6 (Colombo–Trincomalee) and A9 (Kandy–Jaffna) highways, Dambulla bridges Sri Lanka’s dry-zone plains and central hills. It connects Kandy, Anuradhapura, Polonnaruwa, Sigiriya, and the eastern coast via a single historic crossroads.',
    },
    {
      title: t.about.cultureTitle,
      body:
        lang === 'si'
          ? 'ක්‍රි.පූ. 1 වන සියවසේ සිට අඛණ්ඩව පවතින බෞද්ධ වන්දනා සම්ප්‍රදාය, පුරාණ සිතුවම් කලාව සහ මහනුවර යුගයේ චිත්‍ර ශිල්පය දඹුල්ලේ සංස්කෘතික අනන්‍යතාවය හැඩගස්වා ඇත.'
          : 'Living Buddhist ritual, ancient rock-shelter monastic architecture, Kandyan-era mural traditions, and Sinhala & Tamil seasonal festivals form the cultural backbone of daily life in Dambulla.',
    },
    {
      title: t.about.lifestyleTitle,
      body:
        lang === 'si'
          ? 'විහාරස්ථාන වන්දනා පරිසරයට සමගාමීව හිමිදිරි පාන්දර සිටම ගොවීන්, වෙළඳුන් හා ප්‍රවාහන සේවකයින්ගේ ක්‍රියාශීලී දෛනික ජීවිතය දඹුල්ල නගරයට සුවිශේෂී ජීවයක් ලබා දෙයි.'
          : 'Everyday life balances temple serenity with the energetic rhythm of dry-zone farming families, dawn produce traders, educators, and hospitality hosts welcoming pilgrims and travelers from around the world.',
    },
  ];

  const sources = [
    {
      name: 'UNESCO World Heritage Centre — Rangiri Dambulla Cave Temple (Ref. 561)',
      url: 'https://whc.unesco.org/en/list/561/',
    },
    {
      name: 'UNESCO World Heritage Centre — Ancient City of Sigiriya (Ref. 202)',
      url: 'https://whc.unesco.org/en/list/202/',
    },
    {
      name: 'Department of Archaeology, Sri Lanka',
      url: 'https://www.archaeology.gov.lk/',
    },
    {
      name: 'Central Cultural Fund, Sri Lanka',
      url: 'https://www.ccf.gov.lk/',
    },
    {
      name: 'Department of Wildlife Conservation, Sri Lanka',
      url: 'https://www.dwc.gov.lk/',
    },
  ];

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        {/* Header band */}
        <header className="max-w-3xl pb-12 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.about}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529] leading-tight">
            {t.about.title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#0D3529]/80 leading-relaxed">
            {t.about.subtitle}
          </p>
        </header>

        {/* Feature editorial split */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-xl overflow-hidden bg-[#0D3529] min-h-[340px]">
            <img
              src={CAVE_INTERIOR_IMAGE}
              alt="Ancient ceiling murals and Buddha sculptures inside Dambulla cave temple"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((p) => (
              <article
                key={p.title}
                className="p-6 bg-white rounded-lg border border-[#164A35]/10 flex flex-col"
              >
                <h2 className="font-display text-2xl font-semibold text-[#0D3529] mb-2.5">
                  {p.title}
                </h2>
                <p className="text-sm text-[#0D3529]/75 leading-relaxed">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Historical Timeline */}
        <section className="mt-20 pt-14 border-t border-[#164A35]/15">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0D3529]">
              {t.about.timelineTitle}
            </h2>
            <p className="mt-2 text-sm md:text-base text-[#0D3529]/75 leading-relaxed">
              {t.about.timelineSubtitle}
            </p>
          </div>

          <ol className="divide-y divide-[#164A35]/15 border-y border-[#164A35]/15">
            {INITIAL_TIMELINE.map((entry, idx) => (
              <li
                key={entry.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="text-xs tracking-widest uppercase text-[#76543A] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[#164A35]">
                    {tText(entry.era, lang)}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-display text-2xl font-semibold text-[#0D3529]">
                    {tText(entry.title, lang)}
                  </h3>
                  <p className="text-sm md:text-base text-[#0D3529]/80 leading-relaxed max-w-3xl">
                    {tText(entry.detail, lang)}
                  </p>
                  <p className="text-xs text-[#76543A]">
                    {t.common.source}: {entry.source}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Source Bibliography */}
        <section className="mt-16 p-8 rounded-xl bg-[#EFEAD9] border border-[#164A35]/10">
          <h2 className="font-display text-2xl font-semibold text-[#0D3529] mb-4">
            {t.about.sourcesTitle}
          </h2>
          <ul className="space-y-2.5 text-sm">
            {sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#164A35] hover:text-[#76543A] underline underline-offset-4"
                >
                  {src.name}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('attractions')}
              className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-medium hover:bg-[#0D3529] cursor-pointer"
            >
              {t.nav.attractions}
            </button>
            <button
              type="button"
              onClick={() => navigate('map')}
              className="px-5 py-2.5 rounded-md border border-[#164A35]/25 text-[#0D3529] text-sm font-medium hover:bg-[#164A35]/6 cursor-pointer"
            >
              {t.nav.map}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
