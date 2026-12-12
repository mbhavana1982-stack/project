import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { CosmicBackground, SectionHeading, GoldDivider } from '@/components/decor';
import { SITE, waEnquiryLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export function FindUs() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24" aria-labelledby="find-us-heading">
      <CosmicBackground variant="plain" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Location"
          title="Find Us"
          subtitle="Connect in person or from anywhere in the world. Remote consultations are available by telephone and WhatsApp."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
          <div className="card-glass flex flex-col justify-between gap-8 p-8 sm:p-10">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
                <div>
                  <h3 className="font-serif text-xl text-ivory">Business Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/65">
                    {SITE.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
                <div>
                  <h3 className="font-serif text-xl text-ivory">Telephone</h3>
                  <a
                    href={SITE.telUrl}
                    className="mt-1 block text-sm text-ivory/70 transition-colors hover:text-gold-300"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <WhatsAppIcon size={20} className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
                <div>
                  <h3 className="font-serif text-xl text-ivory">WhatsApp</h3>
                  <a
                    href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-ivory/70 transition-colors hover:text-gold-300"
                  >
                    {SITE.whatsapp}
                  </a>
                </div>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=United+Kingdom"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold w-fit"
            >
              Get Directions <ArrowRight size={16} />
            </a>
          </div>
          <div className="card-glass flex min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
              <MapPin className="h-7 w-7 text-gold-400" />
            </div>
            <h3 className="font-serif text-2xl text-ivory">United Kingdom</h3>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/60">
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
            <GoldDivider />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-16" aria-label="Contact call to action">
      <CosmicBackground variant="plain" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-4xl">
          Begin Your Conversation
        </h2>
        <p className="mt-4 leading-relaxed text-ivory/70">
          Every enquiry receives personal attention. Reach out by WhatsApp or telephone to discuss
          what you are looking for.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full sm:w-auto"
          >
            <WhatsAppIcon size={18} /> Chat With Us on WhatsApp
          </a>
          <Link to="/contact" className="btn-outline-gold w-full sm:w-auto">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
