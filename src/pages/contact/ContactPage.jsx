import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Instagram, Linkedin, MessageCircle, X, Music2, AtSign } from 'lucide-react';
import { socials, phones, whatsappUrl } from '../../data/company';
import ArrowLink from '../../components/ui/ArrowLink';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../../components/ui/italicize';

// lucide has no TikTok or Threads logo, so the closest icons stand in
const socialIcons = { linkedin: Linkedin, instagram: Instagram, tiktok: Music2, threads: AtSign };

const inputClass = 'w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm sm:text-base text-[#0f0f11] placeholder:text-zinc-400 transition focus:border-[#1649FF] focus:outline-none focus:ring-4 focus:ring-[#1649FF]/10';

function Field({ label, as: Tag = 'input', ...props }) {
  const { lang } = useLanguage();
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[#0f0f11]">{italicize(label, lang)}</span>
      <Tag className={`${inputClass} ${Tag === 'textarea' ? 'resize-none' : ''}`} {...props} />
    </label>
  );
}

// One way to reach us: icon, small label, then the details
function Channel({ icon: Icon, label, children }) {
  const { lang } = useLanguage();
  return (
    <li className="flex items-start gap-4 py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#eef2ff] text-[#1649FF]">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-zinc-500">{italicize(label, lang)}</p>
        {children}
      </div>
    </li>
  );
}

export default function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const prefilled = searchParams.get('package') || '';
  const { t, lang } = useLanguage();
  const cp = t.contactPage;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: prefilled
      ? `${cp.prefillMsgPrefix} ${prefilled}.`
      : ''
  });
  const bind = (key) => ({
    value: formData[key],
    onChange: (e) => setFormData({ ...formData, [key]: e.target.value }),
  });

  // Opens a WhatsApp chat with the form already typed out; the visitor presses send
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, email, message } = formData;
    const details = [
      [cp.nameLabel, name.trim()],
      ['Email', email],
      [cp.phone, phone],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    const text = `${message}\n\n${details.join('\n')}`;
    window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const clearPrefill = () => {
    searchParams.delete('package');
    setSearchParams(searchParams);
    setFormData((prev) => ({
      ...prev,
      message: ''
    }));
  };

  const link = 'block font-semibold text-[#0f0f11] transition-colors hover:text-[#1649FF]';

  return (
    <div className="bg-white pt-32 sm:pt-40 md:pt-44 pb-20 sm:pb-28 text-[#0f0f11]">
      <div className="section-container grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        {/* Left: heading and direct channels */}
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08]">
            {italicize(cp.heading, lang)}
          </h1>
          <ul className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
            <Channel icon={MessageCircle} label="WhatsApp">
              {phones.map(({ display, whatsapp }) => (
                <a key={whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${link} w-fit`}>
                  {display}
                </a>
              ))}
            </Channel>
            <Channel icon={Mail} label={cp.directEmailLabel}>
              <a href="mailto:sumaralabs@gmail.com" className={`${link} break-all`}>sumaralabs@gmail.com</a>
            </Channel>
            <Channel icon={MapPin} label={cp.officeHubsLabel}>
              <p className="font-semibold">Alam Sutera, Tangerang</p>
            </Channel>
          </ul>

          <div className="mt-8 flex gap-2.5">
              {socials.map(({ id, label, href }) => {
                const Icon = socialIcons[id];
                return (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-[#1649FF] hover:text-[#1649FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
          </div>
        </div>

        {/* Right: message form */}
        <div className="self-start rounded-2xl bg-[#f3f4f6] p-3 sm:p-4">
          <div className="rounded-xl bg-white p-6 sm:p-9 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)]">
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{italicize(cp.formTitle, lang)}</h2>

              {/* Shown when the visitor came from a package button */}
              {prefilled && (
                <div className="flex items-center justify-between gap-3 rounded-lg bg-[#eef2ff] px-4 py-2.5 text-sm text-[#1649FF]">
                  <span>
                    {italicize(cp.selectedPackageLabel, lang)} <strong>{prefilled}</strong>
                  </span>
                  <button type="button" onClick={clearPrefill} className="rounded p-0.5 hover:text-blue-800" title={cp.clearSelectionTitle}>
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <Field label={cp.name} type="text" required placeholder={cp.namePlaceholder} {...bind('name')} />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label={cp.phone} type="tel" placeholder="+62 812..." {...bind('phone')} />
                <Field label={cp.email} type="email" required placeholder={cp.emailPlaceholder} {...bind('email')} />
              </div>
              <Field label={cp.howCanWeHelp} as="textarea" required rows={4} placeholder={cp.messagePlaceholder} {...bind('message')} />

              <ArrowLink type="submit" size="lg" block arrow>{cp.submit}</ArrowLink>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
