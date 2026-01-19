import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// Hooks
import useMousePosition from './hooks/useMousePosition';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import CalendlyEmbed from './components/CalendlyEmbed';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

// Enterprise Components
import LoadingScreen from './components/LoadingScreen';
import ThemeToggle from './components/ThemeToggle';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import CookieConsent from './components/CookieConsent';
import WhatsAppButton from './components/WhatsAppButton';
import SocialProof from './components/SocialProof';
import SEO from './components/SEO';
import ParticlesBackground from './components/ParticlesBackground';
import { AnimatedSection, fadeInUp } from './components/Animations';

// Integrations (uncomment when credentials are added)
// import { useAnalytics } from './utils/analytics';
// import { useTawkTo } from './utils/livechat';
// import { useHotjar } from './utils/hotjar';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize mouse position tracking for glass effect
  useMousePosition();

  // Initialize integrations (uncomment when credentials are added)
  // useAnalytics();  // Google Analytics
  // useTawkTo();     // Tawk.to Live Chat
  // useHotjar();     // Hotjar Heatmaps

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <SEO />

      <AnimatePresence>
        {isLoading && <LoadingScreen isLoading={isLoading} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Background Effects */}
          <ParticlesBackground />
          <div className="bg-grid"></div>
          <div className="bg-glow bg-glow-1"></div>
          <div className="bg-glow bg-glow-2"></div>

          {/* UI Controls */}
          <ScrollProgress />
          <ThemeToggle />
          <BackToTop />
          <WhatsAppButton />
          <CookieConsent />
          <SocialProof />

          <Navbar />
          <main>
            <AnimatedSection>
              <Hero />
            </AnimatedSection>

            <AnimatedSection variants={fadeInUp}>
              <ClientLogos />
            </AnimatedSection>

            <AnimatedSection>
              <About />
            </AnimatedSection>

            <AnimatedSection>
              <Services />
            </AnimatedSection>

            <AnimatedSection>
              <Portfolio />
            </AnimatedSection>

            <AnimatedSection>
              <Process />
            </AnimatedSection>

            <AnimatedSection>
              <Team />
            </AnimatedSection>

            <AnimatedSection>
              <Testimonials />
            </AnimatedSection>

            <AnimatedSection>
              <FAQ />
            </AnimatedSection>

            <AnimatedSection>
              <CalendlyEmbed />
            </AnimatedSection>

            <AnimatedSection>
              <Contact />
            </AnimatedSection>

            <AnimatedSection variants={fadeInUp}>
              <div className="container">
                <Newsletter />
              </div>
            </AnimatedSection>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
