import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import type { Service } from '@/data/services';
import { serviceEnquiryMessage } from '@/data/services';

export function ServiceCard({ service }: { service: Service }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 8 });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s ease-out',
        }}
        className="group h-full overflow-hidden rounded-2xl border border-gold-600/25 bg-midnight-800/70 shadow-[0_0_0_rgba(212,175,94,0)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/70 hover:shadow-[0_0_36px_rgba(212,175,94,0.25)]"
      >
        <Link to={`/services/${service.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        <div className="flex h-[calc(100%-13rem)] flex-col p-6">
          <h3 className="font-serif text-2xl font-semibold leading-snug text-ivory transition-colors group-hover:text-gold-300">
            <Link to={`/services/${service.slug}`}>{service.title}</Link>
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/65">{service.short}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to={`/services/${service.slug}`}
              className="btn-gold flex-1 !px-4 !py-2.5 text-center text-sm"
            >
              Read More
            </Link>
            <a
              href={serviceEnquiryMessage(service)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold flex-1 !px-4 !py-2.5 text-center text-sm"
            >
              <MessageCircle size={15} /> Enquire Now
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <FaqItem key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
      ))}
    </div>
  );
}

function FaqItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-xl border border-gold-600/25 bg-midnight-800/60">
      <button
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-medium text-ivory">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-gold-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <p className="border-t border-gold-600/15 px-5 py-4 text-sm leading-relaxed text-ivory/70">{a}</p>
      )}
    </div>
  );
}
