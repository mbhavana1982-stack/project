import { useMemo } from 'react';

interface Star {
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
}

interface CosmicBackgroundProps {
  variant?: 'nebula' | 'plain';
  children?: React.ReactNode;
}

export function CosmicBackground({ variant = 'nebula' }: CosmicBackgroundProps) {
  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        top: `${(i * 37.3) % 100}%`,
        left: `${(i * 61.7) % 100}%`,
        size: (i % 3) + 1,
        delay: `${(i % 7) * 0.9}s`,
        duration: `${3 + (i % 5)}s`,
        opacity: 0.25 + ((i * 13) % 10) / 16,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'nebula'
              ? 'radial-gradient(ellipse 80% 55% at 20% 25%, rgba(85,42,145,0.4), transparent 65%), radial-gradient(ellipse 65% 50% at 80% 70%, rgba(61,28,110,0.45), transparent 70%), radial-gradient(ellipse 55% 45% at 60% 15%, rgba(184,146,63,0.12), transparent 70%), linear-gradient(180deg, #04060f 0%, #0a1228 55%, #060b1c 100%)'
              : 'linear-gradient(180deg, #04060f 0%, #0a1228 60%, #060b1c 100%)',
        }}
      />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-champagne animate-glowPulse"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </div>
  );
}

export function ZodiacWheel({ className = '' }: { className?: string }) {
  const symbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  return (
    <div className={`pointer-events-none relative ${className}`} aria-hidden="true">
      <div
        className="absolute inset-0 [transform:rotateX(56deg)_rotateZ(-8deg)]"
        style={{ transformStyle: 'preserve-3d', perspective: '900px' }}
      >
        <div className="absolute inset-0 animate-spin-slow" style={{ transformStyle: 'preserve-3d' }}>
        {symbols.map((sym, i) => (
          <span
            key={sym}
            className="absolute left-1/2 top-1/2 text-gold-500/70"
            style={{
              transform: `rotate(${i * 30}deg) translateY(calc(-50% * 1)) translateY(min(-42vw, -420px)) translate(50%, 50%)`,
              fontSize: 'clamp(1.2rem, 2.6vw, 2rem)',
              fontFamily: 'serif',
            }}
          >
            {sym}
          </span>
        ))}
        </div>
      </div>
      <div
        className="absolute inset-[12%] rounded-full border border-gold-600/25 animate-spin-slower [transform:rotateX(56deg)_rotateZ(-8deg)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <span className="absolute -top-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-400" />
        <span className="absolute top-1/2 -right-1 h-1 w-1 -translate-y-1/2 rounded-full bg-gold-400" />
        <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-400" />
        <span className="absolute top-1/2 -left-1 h-1 w-1 -translate-y-1/2 rounded-full bg-gold-400" />
      </div>
      <div className="absolute inset-[28%] rounded-full border border-gold-500/15" />
      <div className="absolute inset-[44%] rounded-full bg-gold-500/10 blur-2xl" />
    </div>
  );
}

export function GoldDivider({ label }: { label?: string }) {
  return (
    <div className="divider-ornament" aria-hidden={label ? undefined : true}>
      {label && (
        <span className="font-serif text-2xl text-gold-400" aria-hidden="true">
          ✦
        </span>
      )}
    </div>
  );
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'center',
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  const alignCls = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <div className={`flex flex-col gap-4 ${alignCls}`}>
      {kicker && (
        <span className="text-xs font-medium uppercase tracking-[0.35em] text-gold-500">{kicker}</span>
      )}
      <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <GoldDivider label={align === 'center' ? 'x' : undefined} />
      {subtitle && <p className="max-w-2xl leading-relaxed text-ivory/70">{subtitle}</p>}
    </div>
  );
}
