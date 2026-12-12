import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, ArrowRight, CheckCircle2, Sparkles, Compass, Eye } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CosmicBackground, GoldDivider } from '@/components/decor';
import { FaqList, ServiceCard } from '@/components/ServiceCard';
import { CtaBanner } from '@/components/FindUs';
import { DISCLAIMER_NOTE, getService, relatedServices, serviceEnquiryMessage } from '@/data/services';
import { SITE, waEnquiryLink } from '@/data/site';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  if (!service) return <Navigate to="/services" replace />;

  const related = relatedServices(service.slug, 3);
  const enquiryHref = serviceEnquiryMessage(service);

  return (
    <>
      <Seo
        title={`${service.title} | Psychic Veera`}
        description={service.short}
        path={`/services/${service.slug}`}
        image={service.image}
        type="article"
      />

      {/* HERO */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pb-14 pt-32">
        <img
          src={service.image}
          alt={service.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4,6,15,0.75) 0%, rgba(6,11,28,0.72) 45%, rgba(6,11,28,0.97) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-5 text-xs uppercase tracking-[0.2em] text-gold-400/80"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-gold-300">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/services" className="hover:text-gold-300">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-ivory/70">{service.title}</span>
          </motion.nav>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl"
          >
            {service.title}
          </motion.h1>
          <div className="mt-6">
            <GoldDivider label="x" />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl leading-relaxed text-ivory/80"
          >
            {service.intro}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <MessageCircle size={18} /> Enquire on WhatsApp
            </a>
            <Link to="/contact" className="btn-outline-gold w-full sm:w-auto">
              Contact Us <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ARTICLE */}
      <section className="relative py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(61,28,110,0.28), transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <article className="space-y-12">
            {service.article.map((section, i) => (
              <motion.div
                key={section.heading}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-serif text-3xl font-semibold text-gold-300">{section.heading}</h2>
                <div className="mt-5 space-y-4 leading-relaxed text-ivory/75">
                  {section.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </article>

          {/* INVOLVES / HOW / EXPECT */}
          <div className="mt-16 grid gap-6">
            {[
              { icon: Sparkles, title: 'What the Service Involves', items: service.involves },
              { icon: Compass, title: 'How a Consultation Works', items: service.howItWorks },
              { icon: Eye, title: 'What You Can Expect', items: service.expectations },
            ].map(({ icon: Icon, title, items }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="card-glass p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                    <Icon className="h-4.5 w-4.5 text-gold-400" size={18} />
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-ivory">{title}</h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ivory/70">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <p className="mt-10 rounded-xl border border-gold-600/25 bg-gold-500/5 p-5 text-sm leading-relaxed text-ivory/60">
            {DISCLAIMER_NOTE}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-16" aria-labelledby="faq-heading">
        <CosmicBackground variant="plain" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            id="faq-heading"
            className="text-center font-serif text-3xl font-semibold text-ivory sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <GoldDivider label="x" />
          </div>
          <div className="mt-10">
            <FaqList faqs={service.faqs} />
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <MessageCircle size={18} /> Enquire on WhatsApp
            </a>
            <a href={SITE.telUrl} className="btn-outline-gold w-full sm:w-auto">
              <Phone size={18} /> Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="relative py-16" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="related-heading"
            className="text-center font-serif text-3xl font-semibold text-ivory sm:text-4xl"
          >
            Related Services
          </h2>
          <div className="mt-6">
            <GoldDivider label="x" />
          </div>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
