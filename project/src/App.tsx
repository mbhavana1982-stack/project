import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingButtons } from '@/components/FloatingButtons';
import { Seo } from '@/components/Seo';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage, WhyChooseUsPage } from '@/pages/ServicesPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ReviewsPage } from '@/pages/ReviewsPage';
import { ContactPage } from '@/pages/ContactPage';
import { LocationsPage } from '@/pages/LocationsPage';
import { PrivacyPolicyPage, TermsPage, DisclaimerPage } from '@/pages/LegalPages';
import { CosmicBackground } from '@/components/decor';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <CosmicBackground />
      <div className="relative z-10 mx-auto max-w-xl px-4 text-center">
        <Seo
          title="Page Not Found | Psychic Veera"
          description="The page you are looking for could not be found. Explore our services or contact Psychic Veera directly."
          path="/404"
        />
        <p className="font-serif text-7xl gold-text">✦</p>
        <h1 className="mt-6 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 leading-relaxed text-ivory/70">
          The page you are looking for could not be found. Perhaps one of the links below will guide
          you where you need to go.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/" className="btn-gold">
            Return Home
          </Link>
          <Link to="/services" className="btn-outline-gold">
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
