import { Seo } from '@/components/Seo';
import { CosmicBackground, SectionHeading } from '@/components/decor';
import { ServiceCard } from '@/components/ServiceCard';
import { CtaBanner } from '@/components/FindUs';
import { SERVICES } from '@/data/services';
import { motion } from 'framer-motion';

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Our Services | 21 Astrology & Spiritual Consultations | Psychic Veera"
        description="Explore all 21 services from Psychic Veera — palm reading, astrology, love and relationship guidance, spiritual cleansing, black magic removal and more. Each with a dedicated page."
        path="/services"
      />

      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
            Our <span className="gold-text">Services</span>
          </h1>
          <div className="mt-6 flex justify-center">
            <span className="font-serif text-2xl text-gold-400">✦</span>
          </div>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ivory/70">
            Twenty-one consultation services across love, family, livelihood, cleansing and
            protection. Every service has its own dedicated page — explore any card to read the full
            article and enquire personally.
          </p>
        </div>
      </section>

      <section className="relative pb-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(61,28,110,0.3), transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

export function WhyChooseUsPage() {
  const features = [
    {
      symbol: '👤',
      title: 'Personal Attention',
      text: 'A welcoming consultation experience with attention to individual enquiries.',
    },
    {
      symbol: '✧',
      title: 'Range of Services',
      text: 'Explore different astrology and spiritual consultation options.',
    },
    {
      symbol: '🔒',
      title: 'Private Communication',
      text: 'A respectful approach to personal questions and enquiries.',
    },
    {
      symbol: '☎',
      title: 'Convenient Consultation',
      text: 'Connect easily through WhatsApp and telephone.',
    },
    {
      symbol: '♡',
      title: 'Client Focused',
      text: 'A professional and approachable experience for every customer.',
    },
  ];

  return (
    <>
      <Seo
        title="Why Choose Us | Psychic Veera"
        description="Discover a welcoming space for astrology and spiritual consultation — personal attention, a range of services, private communication and a professional experience for every enquiry."
        path="/why-choose-us"
      />

      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <CosmicBackground />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold tracking-wide text-ivory sm:text-5xl lg:text-6xl">
            WHY CHOOSE <span className="gold-text">US</span>
          </h1>
          <div className="mt-6 flex justify-center">
            <span className="font-serif text-2xl text-gold-400">✦</span>
          </div>
          <p className="mx-auto mt-6 max-w-3xl leading-relaxed text-ivory/70">
            Discover a welcoming space for astrology, spiritual exploration and personal consultation.
            Our focus is on respectful communication, a personalised approach and a professional
            experience for every enquiry.
          </p>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="group flex flex-col items-center"
              >
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-gold-500/50 bg-gradient-to-b from-gold-500/10 to-transparent shadow-[0_0_28px_rgba(212,175,94,0.2)] transition-all duration-500 group-hover:shadow-[0_0_44px_rgba(212,175,94,0.45)]">
                  <div className="absolute inset-1.5 rounded-full border border-gold-500/30" />
                  <span className="font-serif text-4xl text-gold-400 transition-transform duration-500 group-hover:scale-110">
                    {f.symbol}
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-xl font-semibold text-ivory">{f.title}</h2>
                <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-ivory/65">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading
            kicker="Our Promise"
            title="A Professional Experience, Every Time"
            subtitle="Every enquiry receives personal attention and a respectful, private response. Connect easily by WhatsApp or telephone — or send a message through the contact page."
          />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
