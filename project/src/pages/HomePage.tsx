import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, ZodiacWheel, SectionHeading } from '@/components/decor';
import { ServiceCard } from '@/components/ServiceCard';
import { FindUs } from '@/components/FindUs';
import { SERVICES } from '@/data/services';
import { waEnquiryLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const featured = SERVICES.slice(0, 6);

export function HomePage() {
  const { scrollY } = useScroll();
  const wheelY = useTransform(scrollY, [0, 800], [0, 140]);
  const textY = useTransform(scrollY, [0, 600], [0, 60]);

  return (
    <>
      <Seo
        title="Psychic Veera | Astrology & Spiritual Consultation in the UK"
        description="Discover guidance, clarity and spiritual understanding with Psychic Veera. Personal astrology readings and spiritual consultation by phone and WhatsApp across the UK and worldwide."
        path="/"
      />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <CosmicBackground />
        <motion.div style={{ y: wheelY }} className="absolute inset-0" aria-hidden="true">
          <ZodiacWheel className="absolute left-1/2 top-1/2 aspect-square w-[130vw] -translate-x-1/2 -translate-y-1/2 opacity-70 sm:w-[110vw] lg:w-[62vw]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30, scale: 0.96 }}
          animate={{ opacity: 0.92, x: 0, scale: 1 }}
          transition={{ delay: 0.55, duration: 1 }}
          className="absolute left-5 top-1/2 z-[1] hidden w-44 -translate-y-1/2 overflow-hidden rounded-[2rem] border border-gold-500/40 bg-midnight-950/40 p-1 shadow-[0_0_40px_rgba(212,175,94,0.2)] lg:block xl:left-14 xl:w-52"
        >
          <img
            src="https://images.pexels.com/photos/39986985/pexels-photo-39986985.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Nataraja statue representing cosmic movement"
            className="h-[25rem] w-full rounded-[1.75rem] object-cover"
          />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="relative z-10 mx-auto max-w-4xl px-4 pt-24 pb-20 text-center sm:px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/5 shadow-[0_0_40px_rgba(212,175,94,0.3)]"
          >
            <span className="font-serif text-3xl text-gold-400">✦</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xs font-medium uppercase tracking-[0.45em] text-gold-500 sm:text-sm"
          >
            Welcome to
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9 }}
            className="mt-4 font-serif text-4xl font-semibold leading-[1.15] text-ivory sm:text-6xl lg:text-7xl"
          >
            Psychic <span className="gold-text">Veera</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="mt-6 font-serif text-2xl font-medium leading-snug text-champagne sm:text-3xl lg:text-4xl"
          >
            Discover Guidance, Clarity &amp; Spiritual Understanding
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="mt-4 text-base uppercase tracking-[0.2em] text-gold-400/90"
          >
            Astrology, Personal Readings &amp; Spiritual Consultation
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl leading-relaxed text-ivory/70"
          >
            Explore a welcoming space for astrology and spiritual consultation. Discover our range of
            services and connect with Psychic Veera for a personalised enquiry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.92, duration: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link to="/services" className="btn-gold w-full sm:w-auto">
              Explore Our Services <ArrowRight size={18} />
            </Link>
            <a
              href={waEnquiryLink('Hello Psychic Veera, I found your website and would like to chat.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold w-full sm:w-auto"
            >
              <WhatsAppIcon size={18} /> Chat With Us on WhatsApp
            </a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#home-services"
          aria-label="Scroll down to explore"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold-400"
        >
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <ChevronDown size={22} />
          </motion.span>
        </motion.a>
      </section>

      {/* INTRO */}
      <section className="relative py-20 sm:py-24" aria-labelledby="intro-heading">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            kicker="A Personal Welcome"
            title="Astrology with Heart, Depth and Discretion"
            subtitle="People arrive with questions about love, family, livelihood and direction. Every consultation offers a calm, private space to explore them — with honest guidance, never empty promises."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { t: 'Personal Attention', d: 'Every enquiry is answered personally and given genuine care.' },
              { t: 'A Range of Services', d: 'Twenty-one consultation options across love, family, protection and more.' },
              { t: 'Private by Default', d: 'What is discussed stays between you and Psychic Veera.' },
            ].map((item) => (
              <div key={item.t} className="card-glass p-7">
                <span className="font-serif text-2xl text-gold-400">✦</span>
                <h3 className="mt-3 font-serif text-xl text-ivory">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section id="home-services" className="relative py-20 sm:py-24" aria-labelledby="services-heading">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(61,28,110,0.35), transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Services"
            title="Explore Our Range of Consultations"
            subtitle="Twenty-one services, each with its own dedicated page and personal approach."
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="btn-gold">
              View All 21 Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US teaser */}
      <section className="relative py-20 sm:py-24" aria-labelledby="why-heading">
        <CosmicBackground variant="plain" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            kicker="Why Choose Us"
            title="Respectful, Personal, Professional"
            subtitle="A welcoming space for astrology and spiritual exploration — focused on respectful communication, a personalised approach and a professional experience for every enquiry."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {['Personal Attention', 'Range of Services', 'Private Communication', 'Convenient Consultation', 'Client Focused'].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-gold-600/40 bg-white/5 px-5 py-2.5 text-sm text-gold-300"
                >
                  {t}
                </span>
              ),
            )}
          </div>
          <div className="mt-10">
            <Link to="/why-choose-us" className="btn-outline-gold">
              Why Choose Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <FindUs />
    </>
  );
}
