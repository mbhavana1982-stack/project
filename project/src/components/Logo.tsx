interface LogoProps {
  className?: string;
  compact?: boolean;
}

export function Logo({ className = '', compact = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        className={compact ? 'h-9 w-9' : 'h-11 w-11'}
        role="img"
        aria-label="Psychic Veera logo"
      >
        <defs>
          <linearGradient id="pv-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e5c878" />
            <stop offset="55%" stopColor="#d4af5e" />
            <stop offset="100%" stopColor="#96712e" />
          </linearGradient>
        </defs>
        {/* zodiac ring */}
        <circle cx="32" cy="32" r="29" fill="none" stroke="url(#pv-gold)" strokeWidth="1.4" opacity="0.85" />
        <circle cx="32" cy="32" r="25.5" fill="none" stroke="url(#pv-gold)" strokeWidth="0.7" opacity="0.5" />
        {/* stars on the ring */}
        <circle cx="32" cy="4.5" r="1.3" fill="url(#pv-gold)" />
        <circle cx="56" cy="18" r="1" fill="url(#pv-gold)" opacity="0.8" />
        <circle cx="56" cy="46" r="1" fill="url(#pv-gold)" opacity="0.8" />
        <circle cx="32" cy="59.5" r="1.3" fill="url(#pv-gold)" />
        <circle cx="8" cy="46" r="1" fill="url(#pv-gold)" opacity="0.8" />
        <circle cx="8" cy="18" r="1" fill="url(#pv-gold)" opacity="0.8" />
        {/* crescent moon */}
        <path
          d="M40.5 20a14.5 14.5 0 1 0 0 24 16.5 16.5 0 0 1 0-24z"
          fill="url(#pv-gold)"
          opacity="0.95"
        />
        {/* mystical eye */}
        <path
          d="M32 26c4.6 0 8.4 3.1 10 6-1.6 2.9-5.4 6-10 6s-8.4-3.1-10-6c1.6-2.9 5.4-6 10-6z"
          fill="#060b1c"
          stroke="url(#pv-gold)"
          strokeWidth="1.6"
        />
        <circle cx="32" cy="32" r="3.1" fill="url(#pv-gold)" />
        <circle cx="33.1" cy="30.9" r="1" fill="#060b1c" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.22em] gold-text">
            PSYCHIC VEERA
          </span>
          <span className="mt-1 text-[9px] tracking-[0.42em] text-gold-400/80 uppercase">
            Astrology &amp; Spiritual Guidance
          </span>
        </span>
      )}
    </span>
  );
}
