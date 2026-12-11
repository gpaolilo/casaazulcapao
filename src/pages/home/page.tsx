import { useEffect, useState } from 'react';
import EssentialInfoSection from '../../components/guide/EssentialInfoSection';
import ExtrasSection from '../../components/guide/ExtrasSection';
import FaqSection from '../../components/guide/FaqSection';
import Footer from '../../components/guide/Footer';
import Hero from '../../components/guide/Hero';
import HouseRulesSection from '../../components/guide/HouseRulesSection';
import ImageLightbox from '../../components/guide/ImageLightbox';
import LocalTipsSection from '../../components/guide/LocalTipsSection';
import Navbar from '../../components/guide/Navbar';
import QuickAccessBar from '../../components/guide/QuickAccessBar';
import WelcomeSection from '../../components/guide/WelcomeSection';
import {
  NAV_ITEMS,
  type LightboxImage,
  type SectionId,
} from '../../components/guide/types';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>('boas-vindas');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  // Navbar background state on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy to keep active navbar item synced while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.15, 0.3],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand text-gray-800">
      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((open) => !open)}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero onNavigate={scrollToSection} />
        <QuickAccessBar onNavigate={scrollToSection} />
        <WelcomeSection />
        <EssentialInfoSection onOpenImage={setLightboxImage} />
        <HouseRulesSection />
        <LocalTipsSection />
        <ExtrasSection />
        <FaqSection />
      </main>

      <Footer />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
