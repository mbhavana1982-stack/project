
import { Phone } from 'lucide-react';
import { SITE } from '@/data/site';

export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp button - Bottom Right */}
      <a
        href={SITE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-5 right-5 z-50 flex items-center"
      >
        <span className="pointer-events-none mr-3 hidden rounded-full bg-midnight-800/95 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ivory opacity-0 shadow-lg ring-1 ring-gold-500/40 transition-all duration-300 group-hover:opacity-100 sm:block">
          Chat With Us
        </span>

        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_24px_rgba(37,211,102,0.55)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_36px_rgba(37,211,102,0.75)]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            width="29"
            height="29"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32 101.5 32 1.9 131.6 1.9 254c0 39.2 10.2 77.5 29.6 111.2L0 480l117.6-30.9c32.4 17.7 68.9 27 106.2 27h.1c122.3 0 222-99.6 222-222 0-59.3-23.1-115.1-65-157zm-157 341.1h-.1c-33.2 0-65.8-8.9-94.2-25.7l-6.8-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.5-28.2-63.5-28.2-98.3C39 146.7 122.8 63 224 63c49 0 95 19.1 129.6 53.7 34.6 34.6 53.7 80.6 53.7 129.6-.1 101.3-82.8 183.9-183.4 183.9zm101.1-138.1c-5.5-2.8-32.8-16.2-37.9-18.1-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.5-14.3 18.1-17.5 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.4-8.6-44.5-27.4-16.5-14.7-27.6-32.8-30.8-38.3-3.2-5.5-.3-8.5 2.4-11.2 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.5 5.5-9.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.5-19.4 19-19.4 46.3s19.9 53.7 22.7 57.4c2.8 3.7 39.1 59.7 94.7 83.7 13.2 5.7 23.5 9.1 31.5 11.6 13.2 4.2 25.2 3.6 34.7 2.2 10.6-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.4-2.3-5.1-3.7-10.6-6.5z" />
          </svg>
        </span>
      </a>

      {/* Call button - Bottom Left */}
      <a
        href={SITE.telUrl}
        aria-label="Call Psychic Veera"
        className="group fixed bottom-5 right-5 z-50 flex items-center translate-y-[-68px]"
      >
        <span className="pointer-events-none ml-3 hidden rounded-full bg-midnight-800/95 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ivory opacity-0 shadow-lg ring-1 ring-gold-500/40 transition-all duration-300 group-hover:opacity-100 sm:block">
          Call Psychic Veera
        </span>

        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-[0_0_20px_rgba(31,170,83,0.5)] transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_32px_rgba(31,170,83,0.7)]">
          <Phone size={22} fill="currentColor" strokeWidth={0} />
        </span>
      </a>
    </>
  );
}
