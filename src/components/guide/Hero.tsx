import { SITE_LINKS, type SectionId } from './types';

interface HeroProps {
  onNavigate: (id: SectionId) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20 pb-24">
      <div className="absolute inset-0">
        <img
          src={SITE_LINKS.heroImage}
          alt="Casa Azul Capão cercada pelo verde da Chapada Diamantina"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="mb-5 sm:mb-6 flex justify-center">
          <img
            src={SITE_LINKS.logo}
            alt="Logo Casa Azul Capão"
            className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full object-cover ring-4 ring-white/30 shadow-2xl"
          />
        </div>

        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-white/15 backdrop-blur-md border border-white/25 rounded-full px-4 py-1.5 mb-5 text-xs sm:text-sm font-medium text-white/95">
          <span className="inline-flex items-center gap-1.5">
            <i className="ri-map-pin-line"></i>
            Vale do Capão • Chapada Diamantina
          </span>
          <span className="text-white/40 hidden sm:inline">|</span>
          <span className="inline-flex items-center gap-1 text-amber-200">
            <i className="ri-star-fill"></i>
            4.89 • Superhost
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium mb-4 sm:mb-6 tracking-tight leading-tight drop-shadow-sm">
          Bem-vindo à Casa Azul Capão
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 font-light text-white/90 max-w-2xl mx-auto leading-relaxed">
          Tudo o que você precisa para uma estadia tranquila e inesquecível em Caeté-Açu
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('informacoes')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-casa hover:bg-casa-dark text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-navigation-line text-lg sm:text-xl"></i>
            <span>Como Chegar</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('boas-vindas')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white px-7 py-3.5 sm:py-4 rounded-full text-base font-medium transition-all duration-300 whitespace-nowrap cursor-pointer"
          >
            <span>Explorar o Guia</span>
            <i className="ri-arrow-down-line text-lg"></i>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onNavigate('boas-vindas')}
        aria-label="Rolar para o guia de boas-vindas"
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white animate-bounce transition-colors cursor-pointer"
      >
        <i className="ri-arrow-down-line text-xl sm:text-2xl"></i>
      </button>
    </section>
  );
}

