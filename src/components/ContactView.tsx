import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCity } from '../context/CityContext';
import { validateInquiryForm, type ValidationErrors } from '../utils/cityHelpers';

export function ContactView() {
  const { t, submitInquiry, siteSettings, lang, navigate } = useCity();
  const [formType, setFormType] = useState<'general' | 'tourism' | 'business' | 'community'>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm({ name, email, subject, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    submitInquiry({
      type: formType,
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setOrganization('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8">
        <header className="max-w-3xl pb-8 border-b border-[#164A35]/15">
          <p className="text-xs tracking-widest uppercase text-[#76543A] mb-3">
            {t.nav.contact}
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold text-[#0D3529]">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-base text-[#0D3529]/80 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <section className="p-7 rounded-xl bg-[#EFEAD9] border border-[#164A35]/12 space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#0D3529]">
                {t.contact.aboutSiteTitle}
              </h2>
              <p className="text-sm text-[#0D3529]/80 leading-relaxed">
                {t.contact.aboutSiteBody}
              </p>
              <p className="pt-2 text-xs text-[#76543A]">
                {siteSettings.projectDisclaimer[lang]}
              </p>
            </section>

            <section className="p-7 rounded-xl bg-white border border-[#164A35]/12 space-y-3 text-sm">
              <h3 className="font-display text-xl font-semibold text-[#0D3529]">
                {lang === 'si' ? 'සම්බන්ධතා ප්‍රතිපත්තිය' : 'Verification & Community Guidelines'}
              </h3>
              <ul className="space-y-2 text-[#0D3529]/75 text-xs md:text-sm leading-relaxed list-disc pl-5">
                <li>
                  {lang === 'si'
                    ? 'ව්‍යාපාර ලියාපදිංචි ඉල්ලීම් සඳහා සත්‍ය ලිපිනය හා නිල වෙබ් අඩවි සබැඳි සඳහන් කරන්න.'
                    : 'Business listing requests should include verifiable physical location details and official website links where available.'}
                </li>
                <li>
                  {lang === 'si'
                    ? 'ප්‍රජා ඡායාරූප හෝ ඓතිහාසික සටහන් සඳහා හිමිකම් තොරතුරු හා මූලාශ්‍ර සඳහන් කරන්න.'
                    : 'Community photo or historical contributions should include copyright attribution and primary source references.'}
                </li>
                <li>
                  {lang === 'si'
                    ? 'මෙම ආකෘතියෙන් යවන පණිවිඩ දේශීය පරිපාලක පුවරුවේ පෙරදසුනක් ලෙස සුරැකේ.'
                    : 'Submissions in this preview session appear immediately inside the local Admin Dashboard Inbox.'}
                </li>
              </ul>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="pt-2 text-xs font-semibold text-[#164A35] hover:underline cursor-pointer"
              >
                {lang === 'si' ? 'පරිපාලක පුවරුව විවෘත කරන්න →' : 'Open Admin Inbox (Demo Mode) →'}
              </button>
            </section>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#164A35]/12 p-7 md:p-9">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#164A35] mx-auto" />
                <h2 className="font-display text-3xl font-semibold text-[#0D3529]">
                  {t.contact.successTitle}
                </h2>
                <p className="text-sm text-[#0D3529]/75 max-w-md mx-auto leading-relaxed">
                  {t.contact.successBody}
                </p>
                <div className="pt-3 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-md bg-[#164A35] text-white text-sm font-medium cursor-pointer"
                  >
                    {t.contact.submitAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap gap-2 pb-4 border-b border-[#164A35]/12">
                  {[
                    { id: 'general' as const, label: t.contact.tabGeneral },
                    { id: 'tourism' as const, label: t.contact.tabTourism },
                    { id: 'business' as const, label: t.contact.tabBusiness },
                    { id: 'community' as const, label: t.contact.tabCommunity },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFormType(tab.id)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                        formType === tab.id
                          ? 'bg-[#164A35] text-white'
                          : 'bg-[#EFEAD9] text-[#0D3529]/85 hover:bg-[#D6A84B]/50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#0D3529] mb-1.5">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#164A35]/20 bg-[#F8F6EF] text-sm"
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0D3529] mb-1.5">
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#164A35]/20 bg-[#F8F6EF] text-sm"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-org" className="block text-xs font-semibold text-[#0D3529] mb-1.5">
                    {t.contact.orgLabel}
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#164A35]/20 bg-[#F8F6EF] text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0D3529] mb-1.5">
                    {t.contact.subjectLabel} *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#164A35]/20 bg-[#F8F6EF] text-sm"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-red-700">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0D3529] mb-1.5">
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#164A35]/20 bg-[#F8F6EF] text-sm"
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-md bg-[#164A35] text-white text-sm font-semibold hover:bg-[#0D3529] transition-colors cursor-pointer"
                >
                  {t.contact.sendButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
