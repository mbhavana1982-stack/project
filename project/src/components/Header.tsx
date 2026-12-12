
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NAV_LINKS, SITE, UK_LOCATIONS } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setLocationsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-midnight-950/90 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md border-b border-gold-600/20'
          : 'bg-gradient-to-b from-midnight-950/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Psychic Veera — Home" className="shrink-0">
          <Logo compact={scrolled} />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const isLocations =
              link.to === '/locations' ||
              link.label.toLowerCase() === 'locations';

            if (isLocations) {
              return (
                <div key={link.to} className="relative">
                  <button
                    type="button"
                    onClick={() => setLocationsOpen((v) => !v)}
                    aria-expanded={locationsOpen}
                    className="flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.14em] text-ivory/80 transition-colors duration-200 hover:text-gold-300"
                  >
                    LOCATIONS
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        locationsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {locationsOpen && (
                    <div className="absolute left-1/2 top-full z-50 mt-5 w-[480px] -translate-x-1/2 rounded-xl border border-gold-600/30 bg-midnight-950 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.55)]">
                      <div className="mb-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
                          Our Locations
                        </h3>
                        <p className="mt-1 text-xs text-ivory/60">
                          We provide our services across these UK locations.
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        {UK_LOCATIONS.map((city) => (
                          <div
                            key={city}
                            className="flex items-center gap-1.5 text-xs text-ivory/80"
                          >
                            <MapPin
                              size={13}
                              className="shrink-0 text-gold-400"
                            />
                            {city}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive
                      ? 'text-gold-400'
                      : 'text-ivory/80 hover:text-gold-300'
                  } after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full ${
                    isActive ? 'after:w-full' : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Contact Buttons */}
        <div className="hidden items-center gap-2 sm:flex">
          <a
            href={SITE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="rounded-full border border-gold-600/40 p-2.5 text-gold-400 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10 hover:shadow-[0_0_16px_rgba(212,175,94,0.35)]"
          >
            <WhatsAppIcon size={18} />
          </a>

          <a
            href={SITE.telUrl}
            aria-label={`Call ${SITE.phoneDisplay}`}
            className="rounded-full border border-gold-600/40 p-2.5 text-gold-400 transition-all duration-300 hover:border-gold-400 hover:bg-gold-500/10 hover:shadow-[0_0_16px_rgba(212,175,94,0.35)]"
          >
            <Phone size={18} />
          </a>

          <Link to="/contact" className="btn-gold ml-1 !px-5 !py-2.5 text-sm">
            Book a Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="rounded-md p-2 text-gold-400 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          className="border-t border-gold-600/20 bg-midnight-950/95 px-6 py-6 backdrop-blur-md lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isLocations =
                link.to === '/locations' ||
                link.label.toLowerCase() === 'locations';

              return (
                <li key={link.to}>
                  {isLocations ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setLocationsOpen((v) => !v)}
                        aria-expanded={locationsOpen}
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-[0.14em] text-ivory/85 transition-colors hover:bg-white/5 hover:text-gold-300"
                      >
                        LOCATIONS
                        <ChevronDown
                          size={17}
                          className={`transition-transform duration-200 ${
                            locationsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {locationsOpen && (
                        <div className="mx-2 mb-3 rounded-lg border border-gold-600/25 bg-midnight-900/80 p-4">
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold-400">
                            Our UK Locations
                          </p>

                          <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                            {UK_LOCATIONS.map((city) => (
                              <div
                                key={city}
                                className="flex items-center gap-1.5 text-xs text-ivory/80"
                              >
                                <MapPin
                                  size={13}
                                  className="shrink-0 text-gold-400"
                                />
                                {city}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `block rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-[0.14em] transition-colors ${
                          isActive
                            ? 'bg-gold-500/10 text-gold-400'
                            : 'text-ivory/85 hover:bg-white/5 hover:text-gold-300'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center gap-3 border-t border-gold-600/20 pt-5">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex-1 text-sm"
            >
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
            <a
              href={SITE.telUrl}
              className="btn-outline-gold flex-1 text-sm"
            >
              <Phone size={16} /> Call Now
            </a>
          </div>

          <Link to="/contact" className="btn-gold mt-3 w-full text-sm">
            Book a Consultation
          </Link>
        </nav>
      )}
    </header>
  );
}
