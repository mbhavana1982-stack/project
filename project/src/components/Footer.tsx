import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronDown, Instagram, Facebook, Twitter } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS, SITE, UK_LOCATIONS, waEnquiryLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { POPULAR_SERVICE_SLUGS, getService } from '@/data/services';

const popular = POPULAR_SERVICE_SLUGS.map((s) => getService(s)!).filter(Boolean);

export function Footer() {
  const [locationsOpen, setLocationsOpen] = useState(false);

  return (
    <footer className="relative border-t border-gold-600/25 bg-midnight-950">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(61,28,110,0.5), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/65">
              A welcoming space for astrology, spiritual exploration and personal consultation —
              serving the United Kingdom and international clients.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram (coming soon)' },
                { icon: Facebook, label: 'Facebook (coming soon)' },
                { icon: Twitter, label: 'X / Twitter (coming soon)' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  title={label}
                  className="cursor-pointer rounded-full border border-gold-600/40 p-2 text-gold-500 transition-colors hover:border-gold-400 hover:text-gold-300"
                >
                  <Icon size={15} />
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold-400">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) =>
                link.label === 'Locations' ? (
                  <li key={link.to}>
                    <button
                      type="button"
                      onClick={() => setLocationsOpen((value) => !value)}
                      aria-expanded={locationsOpen}
                      className="flex items-center gap-2 text-sm text-ivory/70 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                      <ChevronDown size={14} className={`transition-transform ${locationsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {locationsOpen && (
                      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-gold-600/25 bg-white/5 p-3 sm:grid-cols-3">
                        {UK_LOCATIONS.map((location) => (
                          <span key={location} className="flex items-center gap-1.5 text-xs text-ivory/65">
                            <MapPin size={12} className="shrink-0 text-gold-500" />
                            {location}
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-ivory/70 transition-colors hover:text-gold-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <nav aria-label="Popular services">
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold-400">
              Popular Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {popular.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-serif text-lg font-semibold tracking-wide text-gold-400">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/70">
              <li>
                <a href={SITE.telUrl} className="flex items-center gap-2.5 transition-colors hover:text-gold-300">
                  <Phone size={15} className="shrink-0 text-gold-500" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold-300"
                >
                  <WhatsAppIcon size={15} className="shrink-0 text-gold-500" /> {SITE.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="shrink-0 text-gold-500" /> {SITE.email}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold-500" /> {SITE.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-gold-600/20 pt-7 text-center">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.14em]">
            <li>
              <Link to="/privacy-policy" className="text-ivory/60 transition-colors hover:text-gold-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="text-ivory/60 transition-colors hover:text-gold-300">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/disclaimer" className="text-ivory/60 transition-colors hover:text-gold-300">
                Disclaimer
              </Link>
            </li>
          </ul>
          <p className="text-xs text-ivory/45">
            © {new Date().getFullYear()} Psychic Veera. All rights reserved. Spiritual consultation is
            offered for guidance and reflection only.
          </p>
        </div>
      </div>
    </footer>
  );
}
