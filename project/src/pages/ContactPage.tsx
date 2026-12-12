import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, ExternalLink } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, GoldDivider } from '@/components/decor';
import { SERVICES } from '@/data/services';
import { SITE, waEnquiryLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const errors: Record<string, string> = {
  name: 'Please enter your full name.',
  phone: 'Please enter your phone number.',
  email: 'Please enter a valid email address, or leave this blank.',
  service: 'Please select the service you are enquiring about.',
  message: 'Please enter a short message about your enquiry.',
};

export function ContactPage() {
  const [values, setValues] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touchedService, setTouchedService] = useState(false);

  function set<K extends keyof typeof values>(key: K, v: string) {
    setValues((prev) => ({ ...prev, [key]: v }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = errors.name;
    if (!values.phone.trim()) next.phone = errors.phone;
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = errors.email;
    if (!values.service) next.service = errors.service;
    if (!values.message.trim()) next.message = errors.message;

    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;

    const lines = [
      'NEW WEBSITE ENQUIRY – PSYCHIC VEERA',
      '',
      `Name: ${values.name.trim()}`,
      '',
      `Phone: ${values.phone.trim()}`,
      '',
      `Email: ${values.email.trim() || '—'}`,
      '',
      `Selected Service: ${values.service}`,
      '',
      `Message: ${values.message.trim()}`,
    ];
    window.open(waEnquiryLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  const inputCls =
    'mt-1.5 w-full rounded-lg border border-gold-600/40 bg-midnight-900/70 px-4 py-3 text-sm text-ivory placeholder:text-ivory/35 focus:border-gold-400 focus:outline-none';

  return (
    <>
      <Seo
        title="Contact Us | Psychic Veera — Astrology & Spiritual Guidance"
        description="Get in touch with Psychic Veera for astrology and spiritual guidance. Enquire by WhatsApp, telephone or the website enquiry form. UK and international clients welcome."
        path="/contact"
      />

      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
            Get in Touch <span className="gold-text">With Us!</span>
          </h1>
          <div className="mt-6 flex justify-center">
            <span className="font-serif text-2xl text-gold-400">✦</span>
          </div>
          <p className="mt-6 text-lg text-champagne/90">
            Consult Psychic Veera for Astrology and Spiritual Guidance
          </p>
        </div>
      </section>

      <section className="relative pb-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* LEFT: details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="overflow-hidden rounded-2xl border border-gold-600/30">
              <img
                src="https://images.pexels.com/photos/6944915/pexels-photo-6944915.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="A mystical scene featuring palm reading, tarot cards, candles and crystals"
                className="h-64 w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="card-glass space-y-5 p-7">
              <a href={SITE.telUrl} className="flex items-start gap-4 group">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <Phone size={17} className="text-gold-400" />
                </span>
                <span>
                  <span className="block font-serif text-lg text-ivory group-hover:text-gold-300">Telephone</span>
                  <span className="block text-sm text-ivory/65">{SITE.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <WhatsAppIcon size={17} className="text-gold-400" />
                </span>
                <span>
                  <span className="block font-serif text-lg text-ivory group-hover:text-gold-300">WhatsApp</span>
                  <span className="block text-sm text-ivory/65">{SITE.whatsapp}</span>
                </span>
              </a>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <Mail size={17} className="text-gold-400" />
                </span>
                <span>
                  <span className="block font-serif text-lg text-ivory">Email</span>
                  <span className="block text-sm text-ivory/65">{SITE.email}</span>
                </span>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <MapPin size={17} className="text-gold-400" />
                </span>
                <span>
                  <span className="block font-serif text-lg text-ivory">Address</span>
                  <span className="block text-sm text-ivory/65">{SITE.address}</span>
                </span>
              </div>
            </div>

            <div className="card-glass flex min-h-[200px] flex-col items-center justify-center gap-3 p-8 text-center">
              <MapPin className="h-8 w-8 text-gold-500" />
              <h2 className="font-serif text-xl text-ivory">United Kingdom</h2>
              <p className="max-w-xs text-xs leading-relaxed text-ivory/55">
                General service coverage across the United Kingdom.
              </p>
              <div className="w-full overflow-hidden rounded-xl border border-gold-600/25">
                <iframe
                  title="Map of the United Kingdom"
                  src="https://www.google.com/maps?q=United+Kingdom&output=embed"
                  className="h-44 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={submit} noValidate className="card-glass p-7 sm:p-9">
              <h2 className="font-serif text-3xl font-semibold text-ivory">Send an Enquiry</h2>
              <div className="mt-2">
                <GoldDivider />
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ivory/55">
                Completing this form opens WhatsApp with your enquiry pre-filled. You can review the
                message before it is sent — nothing is sent automatically.
              </p>

              <div className="mt-7 space-y-5">
                <label className="block">
                  <span className="text-sm text-ivory/80">Full Name *</span>
                  <input
                    type="text"
                    value={values.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={inputCls}
                    placeholder="Your full name"
                  />
                  {fieldErrors.name && <span className="mt-1 block text-xs text-red-300">{fieldErrors.name}</span>}
                </label>

                <label className="block">
                  <span className="text-sm text-ivory/80">Phone Number *</span>
                  <input
                    type="tel"
                    value={values.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className={inputCls}
                    placeholder="Your phone number"
                  />
                  {fieldErrors.phone && <span className="mt-1 block text-xs text-red-300">{fieldErrors.phone}</span>}
                </label>

                <label className="block">
                  <span className="text-sm text-ivory/80">Email Address (optional)</span>
                  <input
                    type="email"
                    value={values.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={inputCls}
                    placeholder="Your email address"
                  />
                  {fieldErrors.email && <span className="mt-1 block text-xs text-red-300">{fieldErrors.email}</span>}
                </label>

                <label className="block">
                  <span className="text-sm text-ivory/80">Select Service *</span>
                  <select
                    value={values.service}
                    onChange={(e) => {
                      set('service', e.target.value);
                      setTouchedService(true);
                    }}
                    className={`${inputCls} appearance-none ${values.service ? '' : 'text-ivory/40'}`}
                  >
                    <option value="" disabled>
                      {touchedService ? '— choose a service —' : 'Select Service'}
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title} className="bg-midnight-900 text-ivory">
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service && (
                    <span className="mt-1 block text-xs text-red-300">{fieldErrors.service}</span>
                  )}
                </label>

                <label className="block">
                  <span className="text-sm text-ivory/80">Message *</span>
                  <textarea
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    rows={5}
                    className={`${inputCls} resize-y`}
                    placeholder="Tell us briefly what you would like to discuss…"
                  />
                  {fieldErrors.message && (
                    <span className="mt-1 block text-xs text-red-300">{fieldErrors.message}</span>
                  )}
                </label>

                <button type="submit" className="btn-gold w-full">
                  <Send size={17} /> Send Enquiry via WhatsApp
                </button>
                <a
                  href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold w-full"
                >
                  <ExternalLink size={16} /> Or Open a Blank WhatsApp Chat
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
