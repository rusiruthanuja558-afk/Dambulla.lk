import { useState } from 'react';
import {
  AlertTriangle,
  Download,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useCity } from '../context/CityContext';
import type { DirectoryGroup, EventCategory, GalleryCategory } from '../types/city';
import { slugifyId, tText } from '../utils/cityHelpers';

type AdminTab =
  | 'overview'
  | 'attractions'
  | 'directory'
  | 'events'
  | 'gallery'
  | 'settings'
  | 'inquiries'
  | 'config';

export function AdminDashboardView() {
  const {
    lang,
    t,
    attractions,
    directory,
    events,
    gallery,
    inquiries,
    siteSettings,
    updateAttraction,
    addDirectoryListing,
    deleteDirectoryListing,
    addEvent,
    updateEvent,
    deleteEvent,
    addGalleryItem,
    deleteGalleryItem,
    updateSiteSettings,
    resetAllToDefaults,
  } = useCity();

  const [tab, setTab] = useState<AdminTab>('overview');

  // New event form state
  const [evTitleEn, setEvTitleEn] = useState('');
  const [evTitleSi, setEvTitleSi] = useState('');
  const [evSummaryEn, setEvSummaryEn] = useState('');
  const [evDateLabel, setEvDateLabel] = useState('');
  const [evSource, setEvSource] = useState('');
  const [evCategory, setEvCategory] = useState<EventCategory>('announcement');

  // New directory form state
  const [dirNameEn, setDirNameEn] = useState('');
  const [dirNameSi, setDirNameSi] = useState('');
  const [dirGroup, setDirGroup] = useState<DirectoryGroup>('business');
  const [dirCategory, setDirCategory] = useState('shops');
  const [dirLocation, setDirLocation] = useState('');
  const [dirDesc, setDirDesc] = useState('');
  const [dirPhone, setDirPhone] = useState('');

  // New gallery form state
  const [galTitleEn, setGalTitleEn] = useState('');
  const [galCaptionEn, setGalCaptionEn] = useState('');
  const [galCat, setGalCat] = useState<GalleryCategory>('heritage');
  const [galCredit, setGalCredit] = useState('');

  // Site settings draft
  const [settingsDraft, setSettingsDraft] = useState(siteSettings);

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      mode: 'local-demo-preview',
      attractions,
      directory,
      events,
      gallery,
      siteSettings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dambulla-digital-city-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitleEn.trim() || !evSummaryEn.trim() || !evSource.trim()) return;
    addEvent({
      id: `evt-${slugifyId(evTitleEn)}-${Date.now()}`,
      title: { en: evTitleEn.trim(), si: evTitleSi.trim() || evTitleEn.trim() },
      summary: { en: evSummaryEn.trim(), si: evSummaryEn.trim() },
      category: evCategory,
      dateLabel: { en: evDateLabel.trim() || 'Date TBC', si: evDateLabel.trim() || 'දිනය තහවුරු කරන්න' },
      publishedDate: new Date().toISOString().slice(0, 10),
      source: evSource.trim(),
      isAnnualCalendar: false,
      published: true,
    });
    setEvTitleEn('');
    setEvTitleSi('');
    setEvSummaryEn('');
    setEvDateLabel('');
    setEvSource('');
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dirNameEn.trim() || !dirLocation.trim()) return;
    addDirectoryListing({
      id: `dir-${slugifyId(dirNameEn)}-${Date.now()}`,
      name: { en: dirNameEn.trim(), si: dirNameSi.trim() || dirNameEn.trim() },
      group: dirGroup,
      category: dirCategory as never,
      description: {
        en: dirDesc.trim() || 'Submitted via local preview admin.',
        si: dirDesc.trim() || 'දේශීය පරිපාලක පෙරදසුනෙන් එක් කරන ලදී.',
      },
      location: { en: dirLocation.trim(), si: dirLocation.trim() },
      contactPhone: dirPhone.trim() || null,
      websiteUrl: null,
      bookingUrl: null,
      priceNote: null,
      verificationStatus: 'community-submitted',
      featured: false,
      published: true,
    });
    setDirNameEn('');
    setDirNameSi('');
    setDirLocation('');
    setDirDesc('');
    setDirPhone('');
  };

  const handleCreateGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitleEn.trim()) return;
    addGalleryItem({
      id: `gal-${Date.now()}`,
      title: { en: galTitleEn.trim(), si: galTitleEn.trim() },
      caption: {
        en: galCaptionEn.trim() || 'Archival record added in demo mode.',
        si: galCaptionEn.trim() || 'ආදර්ශන ප්‍රකාරයේ එක් කළ සටහනකි.',
      },
      category: galCat,
      plateCode: `DM-${gallery.length + 1}`,
      plateTone: 'emerald',
      credit: galCredit.trim() || 'Community Submission',
      published: true,
    });
    setGalTitleEn('');
    setGalCaptionEn('');
    setGalCredit('');
  };

  const navTabs: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: t.admin.tabOverview },
    { id: 'attractions', label: t.admin.tabAttractions },
    { id: 'directory', label: t.admin.tabDirectory },
    { id: 'events', label: t.admin.tabEvents },
    { id: 'gallery', label: t.admin.tabGallery },
    { id: 'settings', label: t.admin.tabSettings },
    { id: 'inquiries', label: `${t.admin.tabInquiries} (${inquiries.length})` },
    { id: 'config', label: t.admin.tabConfig },
  ];

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="pb-6 border-b border-[#164A35]/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-[#76543A] mb-2">
              {t.nav.admin}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-[#0D3529]">
              {t.admin.title}
            </h1>
            <p className="mt-2 text-sm text-[#0D3529]/75">{t.admin.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#164A35]/20 bg-white text-xs font-medium text-[#0D3529] hover:bg-[#164A35]/5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {t.admin.exportJson}
            </button>
            <button
              type="button"
              onClick={resetAllToDefaults}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#76543A]/30 bg-white text-xs font-medium text-[#76543A] hover:bg-[#76543A]/8 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.admin.resetDefaults}
            </button>
          </div>
        </header>

        {/* Honest Firebase Unconfigured Banner */}
        <div className="mt-6 p-5 rounded-xl bg-[#EFEAD9] border border-[#76543A]/30 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#76543A] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs md:text-sm text-[#0D3529]">
            <p className="font-semibold">{t.admin.demoBannerTitle}</p>
            <p className="text-[#0D3529]/80 leading-relaxed">{t.admin.demoBannerBody}</p>
          </div>
        </div>

        {/* Admin Sub-Nav */}
        <div className="mt-6 flex flex-wrap gap-2 pb-4 border-b border-[#164A35]/12">
          {navTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                tab === item.id
                  ? 'bg-[#164A35] text-white'
                  : 'bg-white border border-[#164A35]/15 text-[#0D3529]/80 hover:border-[#164A35]/40'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: t.admin.tabAttractions, count: attractions.length, sub: `${attractions.filter((a) => a.published).length} published` },
              { label: t.admin.tabDirectory, count: directory.length, sub: `${directory.filter((d) => d.published).length} published` },
              { label: t.admin.tabEvents, count: events.length, sub: `${events.filter((e) => e.published).length} published` },
              { label: t.admin.tabInquiries, count: inquiries.length, sub: 'Local preview inbox' },
            ].map((stat) => (
              <div key={stat.label} className="p-6 bg-white rounded-xl border border-[#164A35]/12">
                <p className="text-xs uppercase tracking-wider text-[#76543A]">{stat.label}</p>
                <p className="mt-2 font-display text-4xl font-semibold text-[#0D3529] tabular-nums">
                  {stat.count}
                </p>
                <p className="mt-1 text-xs text-[#0D3529]/60">{stat.sub}</p>
              </div>
            ))}
          </div>
        )}

        {/* Attractions Management */}
        {tab === 'attractions' && (
          <div className="mt-8 overflow-x-auto bg-white rounded-xl border border-[#164A35]/12">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#EFEAD9]/60 border-b border-[#164A35]/12 text-xs uppercase tracking-wider text-[#76543A]">
                  <th className="py-3 px-5">Attraction</th>
                  <th className="py-3 px-5">Scope</th>
                  <th className="py-3 px-5">Featured</th>
                  <th className="py-3 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#164A35]/10">
                {attractions.map((att) => (
                  <tr key={att.id}>
                    <td className="py-3.5 px-5 font-medium text-[#0D3529]">
                      {tText(att.name, lang)}
                    </td>
                    <td className="py-3.5 px-5 text-xs text-[#76543A]">
                      {att.isRegional ? 'Regional' : 'Dambulla City'}
                    </td>
                    <td className="py-3.5 px-5">
                      <button
                        type="button"
                        onClick={() => updateAttraction({ ...att, featured: !att.featured })}
                        className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                          att.featured
                            ? 'bg-[#D6A84B] text-[#0D3529]'
                            : 'bg-[#EFEAD9] text-[#0D3529]/70'
                        }`}
                      >
                        {att.featured ? t.admin.featured : 'Standard'}
                      </button>
                    </td>
                    <td className="py-3.5 px-5">
                      <button
                        type="button"
                        onClick={() => updateAttraction({ ...att, published: !att.published })}
                        className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                          att.published
                            ? 'bg-[#164A35] text-white'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {att.published ? t.admin.published : t.admin.draft}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Directory Management */}
        {tab === 'directory' && (
          <div className="mt-8 space-y-8">
            <form onSubmit={handleCreateListing} className="p-6 bg-white rounded-xl border border-[#164A35]/12 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
                {t.admin.addListingTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="Business Name (EN)"
                  value={dirNameEn}
                  onChange={(e) => setDirNameEn(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  placeholder="Name (Sinhala optional)"
                  value={dirNameSi}
                  onChange={(e) => setDirNameSi(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <select
                  value={dirGroup}
                  onChange={(e) => setDirGroup(e.target.value as DirectoryGroup)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                >
                  <option value="accommodation">Accommodation</option>
                  <option value="dining">Dining / Restaurant</option>
                  <option value="business">Business Directory</option>
                </select>
                <input
                  placeholder="Category (e.g. shops, ecolodge)"
                  value={dirCategory}
                  onChange={(e) => setDirCategory(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  required
                  placeholder="Verified Location"
                  value={dirLocation}
                  onChange={(e) => setDirLocation(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  placeholder="Verified Phone (optional)"
                  value={dirPhone}
                  onChange={(e) => setDirPhone(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
              </div>
              <input
                placeholder="Short factual description"
                value={dirDesc}
                onChange={(e) => setDirDesc(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#164A35] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Listing
              </button>
            </form>

            <div className="divide-y divide-[#164A35]/10 bg-white rounded-xl border border-[#164A35]/12">
              {directory.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm text-[#0D3529]">{tText(item.name, lang)}</p>
                    <p className="text-xs text-[#76543A]">
                      {item.group} · {item.category} · {tText(item.location, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteDirectoryListing(item.id)}
                    aria-label={`Delete ${item.name.en}`}
                    className="p-2 rounded border border-[#76543A]/20 text-[#76543A] hover:bg-[#76543A]/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Events & News Management */}
        {tab === 'events' && (
          <div className="mt-8 space-y-8">
            <form onSubmit={handleCreateEvent} className="p-6 bg-white rounded-xl border border-[#164A35]/12 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
                {t.admin.addEventTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="Title (English) *"
                  value={evTitleEn}
                  onChange={(e) => setEvTitleEn(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  placeholder="Title (Sinhala optional)"
                  value={evTitleSi}
                  onChange={(e) => setEvTitleSi(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  placeholder="Date / Period Label"
                  value={evDateLabel}
                  onChange={(e) => setEvDateLabel(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <input
                  required
                  placeholder="Verified Source *"
                  value={evSource}
                  onChange={(e) => setEvSource(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
              </div>
              <select
                value={evCategory}
                onChange={(e) => setEvCategory(e.target.value as EventCategory)}
                className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              >
                <option value="announcement">Announcement</option>
                <option value="cultural">Cultural</option>
                <option value="religious">Religious</option>
                <option value="tourism">Tourism Update</option>
                <option value="community">Community</option>
              </select>
              <textarea
                required
                rows={3}
                placeholder="Summary / verified details *"
                value={evSummaryEn}
                onChange={(e) => setEvSummaryEn(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#164A35] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Publish Notice
              </button>
            </form>

            <div className="divide-y divide-[#164A35]/10 bg-white rounded-xl border border-[#164A35]/12">
              {events.map((ev) => (
                <div key={ev.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm text-[#0D3529]">{tText(ev.title, lang)}</p>
                    <p className="text-xs text-[#76543A]">
                      {ev.publishedDate} · {ev.source}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateEvent({ ...ev, published: !ev.published })}
                      className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                        ev.published ? 'bg-[#164A35] text-white' : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      {ev.published ? t.admin.published : t.admin.draft}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteEvent(ev.id)}
                      aria-label={`Delete ${ev.title.en}`}
                      className="p-2 rounded border border-[#76543A]/20 text-[#76543A] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery */}
        {tab === 'gallery' && (
          <div className="mt-8 space-y-6">
            <form onSubmit={handleCreateGallery} className="p-6 bg-white rounded-xl border border-[#164A35]/12 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
                {t.admin.addGalleryTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="Title *"
                  value={galTitleEn}
                  onChange={(e) => setGalTitleEn(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
                <select
                  value={galCat}
                  onChange={(e) => setGalCat(e.target.value as GalleryCategory)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                >
                  <option value="heritage">Heritage</option>
                  <option value="nature">Nature</option>
                  <option value="wildlife">Wildlife</option>
                  <option value="temples">Temples</option>
                  <option value="culture">Culture</option>
                  <option value="city">City</option>
                  <option value="agriculture">Agriculture</option>
                </select>
                <input
                  placeholder="Credit / License"
                  value={galCredit}
                  onChange={(e) => setGalCredit(e.target.value)}
                  className="px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
              </div>
              <input
                placeholder="Caption"
                value={galCaptionEn}
                onChange={(e) => setGalCaptionEn(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#164A35] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Plate
              </button>
            </form>

            <div className="divide-y divide-[#164A35]/10 bg-white rounded-xl border border-[#164A35]/12">
              {gallery.map((g) => (
                <div key={g.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm text-[#0D3529]">
                      {g.plateCode} · {tText(g.title, lang)}
                    </p>
                    <p className="text-xs text-[#76543A]">{g.category} · {g.credit}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteGalleryItem(g.id)}
                    aria-label={`Delete ${g.title.en}`}
                    className="p-2 rounded border border-[#76543A]/20 text-[#76543A] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Site Settings */}
        {tab === 'settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateSiteSettings(settingsDraft);
            }}
            className="mt-8 p-6 md:p-8 bg-white rounded-xl border border-[#164A35]/12 space-y-5 max-w-3xl"
          >
            <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
              Bilingual Hero Content
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Hero Title (EN)</label>
                <input
                  value={settingsDraft.heroTitle.en}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      heroTitle: { ...settingsDraft.heroTitle, en: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Hero Title (SI)</label>
                <input
                  value={settingsDraft.heroTitle.si}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      heroTitle: { ...settingsDraft.heroTitle, si: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Hero Subtitle (EN)</label>
              <input
                value={settingsDraft.heroSubtitle.en}
                onChange={(e) =>
                  setSettingsDraft({
                    ...settingsDraft,
                    heroSubtitle: { ...settingsDraft.heroSubtitle, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Hero Description (EN)</label>
              <textarea
                rows={3}
                value={settingsDraft.heroDescription.en}
                onChange={(e) =>
                  setSettingsDraft({
                    ...settingsDraft,
                    heroDescription: { ...settingsDraft.heroDescription, en: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded border border-[#164A35]/20 text-sm bg-[#F8F6EF]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-semibold cursor-pointer"
            >
              {t.admin.saveBtn}
            </button>
          </form>
        )}

        {/* Inquiries Inbox */}
        {tab === 'inquiries' && (
          <div className="mt-8 bg-white rounded-xl border border-[#164A35]/12 divide-y divide-[#164A35]/10">
            {inquiries.length === 0 ? (
              <p className="p-10 text-center text-sm text-[#0D3529]/70">
                No inquiries submitted in this browser session yet. Submit a test message from the Contact page.
              </p>
            ) : (
              inquiries.map((inq) => (
                <article key={inq.id} className="p-6 space-y-1.5">
                  <p className="text-xs text-[#76543A]">
                    {inq.type} · {inq.submittedAt} · {inq.email}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#0D3529]">
                    {inq.subject}
                  </h3>
                  <p className="text-xs font-medium text-[#164A35]">
                    {inq.name}
                    {inq.organization ? ` (${inq.organization})` : ''}
                  </p>
                  <p className="text-sm text-[#0D3529]/80 leading-relaxed pt-1">{inq.message}</p>
                </article>
              ))
            )}
          </div>
        )}

        {/* Database Configuration Screen */}
        {tab === 'config' && (
          <div className="mt-8 p-7 bg-white rounded-xl border border-[#164A35]/12 space-y-5 max-w-3xl text-sm text-[#0D3529]/80 leading-relaxed">
            <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
              Production Firebase Configuration Checklist
            </h2>
            <p>
              To transition this platform from local browser preview mode to a secure live multi-user CMS:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Enable Firebase Authentication (Google Sign-In provider) and Cloud Firestore in a Firebase project.</li>
              <li>Create collections: <code>attractions</code>, <code>directory</code>, <code>events</code>, <code>gallery</code>, <code>settings</code>, <code>inquiries</code>, and <code>admins</code>.</li>
              <li>Deploy strict Firestore Security Rules restricting all write operations to verified administrator UIDs and allowing public read only for documents where <code>published == true</code>.</li>
              <li>Use Firebase Storage with MIME-type and file-size rules for authorized heritage photography uploads.</li>
              <li>Never embed service-account keys or hardcode admin passwords inside frontend React code.</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
