import { useEffect, useMemo, useState } from 'react';
import SeoJsonLd from '../../components/SeoJsonLd';
import EssentialInfoSection from '../../components/guide/EssentialInfoSection';
import ExtrasSection from '../../components/guide/ExtrasSection';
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
  SITE_LINKS,
  type LightboxImage,
  type SectionId,
} from '../../components/guide/types';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>('boas-vindas');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://casaazulcapao.com';

  const jsonLdData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LodgingBusiness',
          '@id': `${siteUrl}/#lodging`,
          name: 'Casa Azul Capão',
          description:
            'Refúgio na natureza da Chapada Diamantina, a 10 minutos da Vila do Capão. Equilíbrio perfeito entre descanso e trabalho remoto, com internet de fibra óptica de 200 Mbps, 4 camas e 2 sofás-cama.',
          image: [SITE_LINKS.heroImage, SITE_LINKS.interiorImage],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Caeté-Açu',
            addressLocality: 'Vale do Capão',
            addressRegion: 'BA',
            addressCountry: 'BR',
            postalCode: '46900-000',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: -12.53,
            longitude: -41.48,
          },
          url: siteUrl,
          telephone: '+5571999452989',
          priceRange: '$$',
          starRating: {
            '@type': 'Rating',
            ratingValue: '4.89',
            bestRating: '5',
          },
          amenityFeature: [
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Wi-Fi Fibra Óptica',
              value: '200 Mbps',
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Estacionamento Gratuito',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Cozinha Completa',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Forno de Pizza',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Lareira',
              value: true,
            },
            {
              '@type': 'LocationFeatureSpecification',
              name: 'Jardim Privado',
              value: true,
            },
          ],
          petsAllowed: false,
          smokingAllowed: false,
        },
        {
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          url: siteUrl,
          name: 'Casa Azul Capão',
          description:
            'Guia completo de hospedagem para Casa Azul Capão no Vale do Capão, Chapada Diamantina',
          publisher: {
            '@type': 'Organization',
            name: 'Casa Azul Capão',
            logo: {
              '@type': 'ImageObject',
              url: SITE_LINKS.logo,
            },
          },
          inLanguage: 'pt-BR',
        },
        {
          '@type': 'FAQPage',
          '@id': `${siteUrl}/#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Qual o horário de check-in e check-out?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Check-in após 15h e check-out até 11h. Você receberá as instruções de acesso por mensagem antes da sua chegada.',
              },
            },
            {
              '@type': 'Question',
              name: 'A Casa Azul tem Wi-Fi?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sim! Temos internet de fibra óptica de 200 Mbps, estável e ideal para trabalho remoto e streaming. Nome da rede: CasaAzulCapao (sem senha).',
              },
            },
            {
              '@type': 'Question',
              name: 'Qual a configuração de camas da Casa Azul?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A Casa Azul conta com 4 camas e 2 sofás-cama, além de cozinha equipada e quartos aconchegantes.',
              },
            },
            {
              '@type': 'Question',
              name: 'Como chegar à Casa Azul Capão?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Saindo de Palmeiras, pegue a estrada de asfalto para o Vale do Capão (40 min). Após a Pousada Lagoa das Cores, ande 900m e dobre à esquerda sentido trilha das Águas Claras. Continue por 500m, dobre à esquerda novamente, siga 100m e a Casa Azul estará no final da estrada do lado esquerdo.',
              },
            },
            {
              '@type': 'Question',
              name: 'Animais de estimação são permitidos?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Não, animais de estimação não são permitidos na Casa Azul Capão.',
              },
            },
            {
              '@type': 'Question',
              name: 'Quais trilhas ficam próximas à casa?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A Cachoeira da Fumaça fica a 5 minutos de carro, o Riachinho de Lençóis a 30 minutos de caminhada, e a Lagoa dos Patos a 15 minutos de carro. Recomendamos contratar guias locais.',
              },
            },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${siteUrl}/#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: siteUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Boas-vindas',
              item: `${siteUrl}#boas-vindas`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Informações',
              item: `${siteUrl}#informacoes`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: 'Regras',
              item: `${siteUrl}#regras`,
            },
            {
              '@type': 'ListItem',
              position: 5,
              name: 'Dicas Locais',
              item: `${siteUrl}#dicas-locais`,
            },
          ],
        },
        {
          '@type': 'TouristAttraction',
          name: 'Cachoeira da Fumaça',
          description:
            'A trilha mais famosa da região onde aventureiros encontrarão uma cachoeira incrível e uma vista de tirar o fôlego. A entrada fica a 5 minutos da Casa Azul.',
          image:
            'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/6516ec2841c510a6c633c675179528bf.webp',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: -12.52,
            longitude: -41.47,
          },
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Vale do Capão',
            addressRegion: 'BA',
            addressCountry: 'BR',
          },
        },
        {
          '@type': 'Restaurant',
          name: 'Bistrô Pimenta Rosa',
          description:
            'Comida afetiva no Vale do Capão no bairro dos Campos. Uma experiência gastronômica única com ingredientes locais.',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Bairro dos Campos',
            addressLocality: 'Vale do Capão',
            addressRegion: 'BA',
            addressCountry: 'BR',
          },
          servesCuisine: 'Brasileira',
        },
      ],
    }),
    [siteUrl]
  );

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
      <SeoJsonLd data={jsonLdData} />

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
      </main>

      <Footer />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
