import { AlertTriangle, ExternalLink } from 'lucide-react';
import { useCity } from '../context/CityContext';
import {
  AGRICULTURE_IMAGE,
  CAVE_INTERIOR_IMAGE,
  KANDALAMA_IMAGE,
  MINNERIYA_IMAGE,
  PUBLIC_SERVICES,
} from '../data/seedData';
import { tText } from '../utils/cityHelpers';

export function CityGuideView() {
  const { lang, t, guideTab, setGuideTab, navigate } = useCity();

  const tabs = [
    { id: 'nature' as const, label: t.cityGuide.tabNature },
    { id: 'culture' as const, label: t.cityGuide.tabCulture },
    { id: 'agriculture' as const, label: t.cityGuide.tabAgriculture },
    { id: 'services' as const, label: t.cityGuide.tabServices },
  ];

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.cityGuide}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.cityGuide.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.cityGuide.subtitle}
          </p>
        </header>

        {/* Sub-section Tabs */}
        <div
          role="tablist"
          aria-label="City guide sections"
          className="mt-8 flex flex-wrap gap-2 border-b border-[#164A35]/15 pb-4"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={guideTab === tab.id}
              type="button"
              onClick={() => setGuideTab(tab.id)}
              className={`px-4 py-2.5 rounded-md text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                guideTab === tab.id
                  ? 'bg-[#164A35] text-white'
                  : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* NATURE & WILDLIFE */}
        {guideTab === 'nature' && (
          <div className="mt-10 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 rounded-xl overflow-hidden min-h-[300px]">
                <img
                  src={KANDALAMA_IMAGE}
                  alt="Kandalama reservoir lake framed by hills and morning mist"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0D3529]">
                  {lang === 'si' ? 'වැව්, වනාන්තර හා ජෛව විවිධත්වය' : 'Reservoirs, Forests & Biodiversity'}
                </h2>
                <p className="text-sm md:text-base text-[#0D3529]/80 leading-relaxed">
                  {lang === 'si'
                    ? 'දඹුල්ල පිහිටා ඇත්තේ ශ්‍රී ලංකාවේ වියළි කලාපීය සදාහරිත වනාන්තර හා මධ්‍යම කඳුකරයේ පහත් කඳු පාමුල මායිමේය. කණ්ඩලම වැව, කළුදිය පොකුණ සහ ආසන්න හුරුළු, මින්නේරිය හා කවුඩුල්ල වනෝද්‍යාන වන අලින්, දේශීය පක්ෂීන් සහ ජලජ පරිසර පද්ධති ආරක්ෂා කරයි.'
                    : 'Dambulla sits in the transitional dry-zone forest belt beneath the northern Matale foothills. Man-made reservoirs such as Kandalama Lake sustain aquatic habitats and waterbirds, while regional corridors link Hurulu Biosphere Reserve with Minneriya and Kaudulla National Parks.'}
                </p>
                <p className="text-xs text-[#76543A]">
                  {t.common.source}: Department of Wildlife Conservation &amp; Forest Department Sri Lanka
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: lang === 'si' ? 'වන අලි සංරක්ෂණ කලාප' : 'Elephant Corridors',
                  text:
                    lang === 'si'
                      ? 'මෝසම් වැසි රටාවන්ට අනුව මින්නේරිය, කවුඩුල්ල සහ හුරුළු රක්ෂිත අතර වන අලින් සංක්‍රමණය වේ.'
                      : 'Seasonal water availability guides wild Sri Lankan elephant movement across the interconnected Minneriya, Kaudulla, and Hurulu reserves.',
                },
                {
                  title: lang === 'si' ? 'පක්ෂි නැරඹුම් හා ජෛව විවිධත්වය' : 'Birdlife & Habitats',
                  text:
                    lang === 'si'
                      ? 'කණ්ඩලම වැව ආශ්‍රිතව හිමිදිරි කාලයේදී දේශීය හා සංක්‍රමණික ජලජ පක්ෂීන් දැකගත හැකිය.'
                      : 'Early mornings along Kandalama Lake and forest margins offer peaceful habitats for wetland herons, eagles, and dry-zone woodland birds.',
                },
                {
                  title: lang === 'si' ? 'වගකිවයුතු සංචාරක පුරුදු' : 'Responsible Tourism',
                  text:
                    lang === 'si'
                      ? 'ප්ලාස්ටික් භාවිතය අවම කරන්න, වන සතුන්ගෙන් ආරක්ෂිත දුරක් රඳවා ගන්න, සතුන්ට ආහාර දීමෙන් වළකින්න.'
                      : 'Minimize single-use plastics, maintain safe quiet distances from wildlife, avoid feeding animals, and support authorized conservation trackers.',
                },
              ].map((card) => (
                <article key={card.title} className="p-6 bg-white rounded-lg border border-[#164A35]/10">
                  <h3 className="font-display text-2xl font-semibold text-[#0D3529] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#0D3529]/75 leading-relaxed">{card.text}</p>
                </article>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-[#0D3529] text-white">
              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-center">
                <h3 className="font-display text-3xl font-semibold text-[#E8D9B9]">
                  {lang === 'si' ? 'කලාපීය වනජීවී රක්ෂිත' : 'Explore Regional Wildlife Sanctuaries'}
                </h3>
                <p className="mt-3 text-sm text-[#F8F6EF]/80 leading-relaxed">
                  {lang === 'si'
                    ? 'මින්නේරිය, කවුඩුල්ල සහ හුරුළු පරිසර උද්‍යාන දඹුල්ල නගර සීමාවෙන් පිටත කි.මී. 27–55 අතර දුරින් පිහිටා ඇත.'
                    : 'Minneriya, Kaudulla, and Hurulu Eco Park are located outside Dambulla town limits (approx. 27–55 km northeast). Always check current park guidelines before visiting.'}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => navigate('attractions')}
                    className="px-5 py-2.5 rounded-md bg-[#D6A84B] text-[#0D3529] font-semibold text-sm hover:bg-[#E8D9B9] cursor-pointer"
                  >
                    {t.nav.attractions}
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 min-h-[240px]">
                <img
                  src={MINNERIYA_IMAGE}
                  alt="Wild Sri Lankan elephants near a dry-zone reservoir"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* CULTURE & RELIGION */}
        {guideTab === 'culture' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 rounded-xl overflow-hidden min-h-[340px]">
              <img
                src={CAVE_INTERIOR_IMAGE}
                alt="Traditional Buddhist cave murals and statues"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0D3529]">
                {lang === 'si' ? 'බෞද්ධ උරුමය, කලාව හා සම්ප්‍රදායන්' : 'Buddhist Heritage, Arts & Living Traditions'}
              </h2>
              <p className="text-sm md:text-base text-[#0D3529]/80 leading-relaxed">
                {lang === 'si'
                  ? 'රංගිරි දඹුල්ල රජමහා විහාරය ශ්‍රී ලංකාවේ බෞද්ධ කලාවේ, මූර්ති ශිල්පයේ හා මහනුවර යුගයේ චිත්‍ර සම්ප්‍රදායේ ජීවමාන සාක්ෂියකි. මාසික පුර පසළොස්වක පෝය දිනයන්හි දන්සල්, ශීල භාවනා හා බෝධි පූජා වැඩසටහන් පැවැත්වේ.'
                  : 'Dambulla’s cultural heart centers on the living Rangiri Dambulla Cave Temple, where continuous pilgrimage merges seamlessly with Kandyan mural artistry, sculpture, and monthly Full Moon Poya observances.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  {
                    t: lang === 'si' ? 'පෝය දින සම්ප්‍රදායන්' : 'Full Moon Poya Observances',
                    d:
                      lang === 'si'
                        ? 'සෑම පුර පසළොස්වක පෝය දිනකම බැතිමතුන් සුදු වතින් සැරසී ආගමික වතාවත්වල නිරත වේ.'
                        : 'Each monthly Poya day brings devotees dressed in white for meditation, alms-giving, and temple rituals across the city.',
                  },
                  {
                    t: lang === 'si' ? 'මහනුවර සිතුවම් කලාව' : 'Kandyan Mural Artistry',
                    d:
                      lang === 'si'
                        ? 'ස්වාභාවික වර්ණ භාවිතයෙන් බෞද්ධ ජාතක කතා හා ඓතිහාසික සිදුවීම් ලෙන් වියන් මත සිතුවම් කර ඇත.'
                        : 'Traditional mineral pigments depict Jataka tales, Buddha motifs, and historical kings across expansive granite cave ceilings.',
                  },
                  {
                    t: lang === 'si' ? 'සිංහල හා දෙමළ අලුත් අවුරුද්ද' : 'Sinhala & Tamil New Year',
                    d:
                      lang === 'si'
                        ? 'අප්‍රේල් මස අස්වනු සමයත් සමඟ සාම්ප්‍රදායික කෑම, චාරිත්‍ර හා ප්‍රජා ක්‍රීඩා පැවැත්වේ.'
                        : 'Celebrated in mid-April with traditional auspicious times, heritage sweetmeats, and village gatherings reflecting agrarian roots.',
                  },
                  {
                    t: lang === 'si' ? 'ආගමික ගෞරවය' : 'Respectful Temple Visits',
                    d:
                      lang === 'si'
                        ? 'සෑම ආගමික ස්ථානයකදීම සංවර ඇඳුම් ඇඳීම, පාවහන් ඉවත් කිරීම හා නිශ්ශබ්දතාවය රැකීම වැදගත්ය.'
                        : 'Dress modestly covering shoulders and knees, remove footwear before temple courtyards, and follow photography notices.',
                  },
                ].map((item) => (
                  <div key={item.t} className="p-5 bg-white rounded-lg border border-[#164A35]/10">
                    <h3 className="font-display text-xl font-semibold text-[#0D3529]">{item.t}</h3>
                    <p className="mt-1.5 text-xs md:text-sm text-[#0D3529]/75 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AGRICULTURE & ECONOMY */}
        {guideTab === 'agriculture' && (
          <div className="mt-10 space-y-10">
            <div className="p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/25 text-xs md:text-sm text-[#0D3529] flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
              <p>{t.cityGuide.decNotice}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 rounded-xl overflow-hidden min-h-[320px]">
                <img
                  src={AGRICULTURE_IMAGE}
                  alt="Fresh Sri Lankan highland vegetables and produce in woven baskets"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
                <p className="text-xs tracking-widest uppercase text-[#76543A]">
                  {lang === 'si' ? 'පිහිටුවීම: 1999 · A6 / A9 මංසන්ධිය' : 'Established 1999 · A6 / A9 Junction'}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#0D3529]">
                  {lang === 'si'
                    ? 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය'
                    : 'Dambulla Dedicated Economic Centre'}
                </h2>
                <p className="text-sm md:text-base text-[#0D3529]/80 leading-relaxed">
                  {lang === 'si'
                    ? 'දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය ශ්‍රී ලංකාවේ ප්‍රධානතම තොග එළවළු හා පලතුරු බෙදාහැරීමේ මධ්‍යස්ථානයයි. රටේ විවිධ දිස්ත්‍රික්කවල ගොවි නිෂ්පාදන මෙහිදී එක්රැස් වී දිවයින පුරා බෙදා හරිනු ලැබේ.'
                    : 'Serving as Sri Lanka’s principal wholesale agricultural hub, the Dedicated Economic Centre connects farmers from the central highlands, dry-zone plains, and northern districts with traders distributing produce islandwide.'}
                </p>
                <p className="text-sm text-[#0D3529]/75 leading-relaxed">
                  {lang === 'si'
                    ? 'ප්‍රධාන භෝග අතර රතු ලූනු, විශාල ලූනු, වට්ටක්කා, අමු මිරිස්, තක්කාලි, කොළ වර්ග සහ දේශීය පලතුරු ඇතුළත් වේ.'
                    : 'Common seasonal regional crops traded across the corridor include red and big onions, pumpkins, chilies, tomatoes, leafy greens, and tropical orchard fruits.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EDUCATION & PUBLIC SERVICES */}
        {guideTab === 'services' && (
          <div className="mt-10 space-y-8">
            <div className="p-4 rounded-lg bg-[#EFEAD9] border border-[#76543A]/25 text-xs md:text-sm text-[#0D3529] flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-[#76543A] shrink-0 mt-0.5" />
              <p>{t.cityGuide.emergencyWarning}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PUBLIC_SERVICES.map((svc) => (
                <article
                  key={svc.id}
                  className="p-6 bg-white rounded-lg border border-[#164A35]/10 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#76543A]">
                      {svc.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0D3529]">
                      {tText(svc.name, lang)}
                    </h3>
                    <p className="mt-2 text-sm text-[#0D3529]/75 leading-relaxed">
                      {tText(svc.detail, lang)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#164A35]/10 space-y-1.5">
                    <p className="text-lg font-semibold text-[#164A35] tabular-nums">
                      {svc.contact ?? t.common.informationComingSoon}
                    </p>
                    <p className="text-xs text-[#76543A] leading-relaxed">
                      {tText(svc.verifyNote, lang)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="pt-4 text-xs text-[#76543A] flex flex-wrap items-center gap-4">
              <a
                href="https://www.health.gov.lk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline hover:text-[#0D3529]"
              >
                Ministry of Health Sri Lanka
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.moe.gov.lk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline hover:text-[#0D3529]"
              >
                Ministry of Education Sri Lanka
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
