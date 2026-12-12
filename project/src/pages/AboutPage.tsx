import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, ArrowRight, Hand, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, SectionHeading, GoldDivider } from '@/components/decor';
import { CtaBanner } from '@/components/FindUs';
import { SERVICES } from '@/data/services';
import { SITE, waEnquiryLink } from '@/data/site';

const pageImage =
  'https://images.pexels.com/photos/11814657/pexels-photo-11814657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const approachImage =
  'https://images.pexels.com/photos/6931870/pexels-photo-6931870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Psychic Veera | A Personal Approach to Astrology"
        description="Learn about Psychic Veera — a welcoming practice for astrology and spiritual guidance serving the UK and international clients with respectful, personalised consultation."
        path="/about"
      />

      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl"
          >
            About <span className="gold-text">Psychic Veera</span>
          </motion.h1>
          <div className="mt-6">
            <GoldDivider label="x" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 text-lg leading-relaxed text-champagne/90"
          >
            A Personal Approach to Astrology and Spiritual Guidance
          </motion.p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-2xl border border-gold-600/30 shadow-[0_0_40px_rgba(212,175,94,0.15)]"
          >
            <img
              src={pageImage}
              alt="A purple-hued Milky Way galaxy in a vast night sky"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              align="left"
              kicker="Our Story of Practice"
              title="Welcome to a Space of Calm and Clarity"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-ivory/70">
              <p>
                Psychic Veera offers astrology and spiritual consultation to clients across the United
                Kingdom and internationally. The practice exists for a simple reason: life brings
                questions that are hard to untangle alone — about love, family, livelihood, protection
                and direction — and a calm, outside perspective can make all the difference.
              </p>
              <p>
                The services offered span twenty-one areas of consultation, from traditional palmistry
                and full horoscope readings to support with relationships, family matters, spiritual
                cleansing and protection. Each is offered in the same spirit: honest, respectful and
                personal.
              </p>
              <p>
                You will find no theatre here and no promises that cannot be kept. What you will find is
                a welcoming space, careful attention and guidance offered with integrity — whatever your
                background and whatever you bring.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="relative py-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 55% at 80% 40%, rgba(61,28,110,0.3), transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <SectionHeading align="left" kicker="Our Approach" title="Honest Guidance, Gently Given" />
            <div className="mt-6 space-y-4 leading-relaxed text-ivory/70">
              <p>
                Every consultation begins with listening. Before any card is drawn or chart is opened,
                the time is taken to understand what you are actually asking — which is often deeper
                than the first question.
              </p>
              <p>
                Readings and rituals are then offered in the traditional way, with the meaning explained
                plainly in English as the work proceeds. You are never left guessing what is happening
                or why.
              </p>
              <p>
                And honesty governs everything: if a situation calls for a doctor, a counsellor, a
                solicitor or simply patience, you will be told so directly. Guidance is offered for your
                benefit, not for booking the next session.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <img
              src={approachImage}
              alt="A mystical figure surrounded by celestial light and astrological symbols"
              loading="lazy"
              className="w-full rounded-2xl border border-gold-600/30 object-cover shadow-[0_0_40px_rgba(212,175,94,0.15)]"
            />
          </motion.div>
        </div>
      </section>

      {/* CONSULTATION SERVICES */}
      <section className="relative py-16" aria-labelledby="about-services">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Consultation Services"
            title="Twenty-One Ways to Find Your Answer"
            subtitle="From astrology and palmistry to relationship guidance, cleansing and protection — each service has its own dedicated page."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Hand, t: 'Traditional Readings', d: 'Palmistry, Indian psychic reading and full horoscope readings, offered in the classical manner.' },
              { icon: HeartHandshake, t: 'Love & Family', d: 'Guidance for couples, marriages and families — reconciliation approached with honesty and care for everyone involved.' },
              { icon: ShieldCheck, t: 'Cleansing & Protection', d: 'Traditional cleansing of people, homes and businesses, with protections that hold and aftercare that empowers.' },
            ].map(({ icon: Icon, t, d }, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="card-glass p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <Icon className="h-5 w-5 text-gold-400" />
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ivory">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{d}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="btn-gold">
              Browse All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="relative py-16" aria-labelledby="commitment">
        <CosmicBackground variant="plain" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            kicker="Our Commitment to Clients"
            title="What You Can Always Expect"
          />
          <div className="mt-10 grid gap-5 text-left sm:grid-cols-2">
            {[
              { t: 'Honesty first', d: 'No invented problems, no guaranteed outcomes, no fear-selling — ever.' },
              { t: 'Absolute privacy', d: 'Everything discussed remains between you and Psychic Veera.' },
              { t: 'Respect for your beliefs', d: 'All faiths and none are welcomed, honoured and accommodated.' },
              { t: 'No pressure', d: 'You will never be pushed into sessions that do not genuinely serve you.' },
              { t: 'Professional care alongside', d: 'Qualified medical, legal and financial professionals are always encouraged where relevant.' },
              { t: 'Personal attention', d: 'Every enquiry is answered by Psychic Veera personally.' },
            ].map((c) => (
              <div key={c.t} className="flex gap-4 rounded-xl border border-gold-600/20 bg-white/5 p-5">
                <span className="font-serif text-xl text-gold-400">✦</span>
                <div>
                  <h3 className="font-semibold text-ivory">{c.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/65">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GET IN TOUCH */}
      <section className="relative py-16" aria-labelledby="about-contact">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading
            kicker="Get in Touch"
            title="Start With a Conversation"
            subtitle="Enquiries are welcomed by WhatsApp or telephone. Share what you are looking for and a personal reply will follow."
          />
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={waEnquiryLink('Hello Psychic Veera, I would like to make an enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <MessageCircle size={18} /> WhatsApp Enquiry
            </a>
            <a href={SITE.telUrl} className="btn-outline-gold w-full sm:w-auto">
              <Phone size={18} /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
