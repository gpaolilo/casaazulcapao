import { NAV_ITEMS, SITE_LINKS, type SectionId } from './types';

interface NavbarProps {
  activeSection: SectionId;
  isScrolled: boolean;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (id: SectionId) => void;
}

export default function Navbar({
  activeSection,
  isScrolled,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}: NavbarProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Navegação principal"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-sand-dark/60 py-3'
          : 'bg-gradient-to-b from-black/50 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer group"
          >
            <img
              src={SITE_LINKS.logo}
              alt="Casa Azul Capão"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover ring-2 ring-white/40 shadow-sm group-hover:scale-105 transition-transform"
            />
            <span
              className={`font-serif text-base sm:text-lg md:text-xl font-semibold tracking-tight transition-colors ${
                isScrolled ? 'text-casa' : 'text-white'
              }`}
            >
              Casa Azul Capão
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-casa text-white shadow-sm'
                      : isScrolled
                      ? 'text-gray-700 hover:text-casa hover:bg-casa-light'
                      : 'text-white/95 hover:bg-white/15'
                  }`}
                >
                  <i className={`${item.icon} text-base`}></i>
                  <span>{item.label}</span>
                </button>
              );
            })}

            <a
              href={SITE_LINKS.airbnb}
              target="_blank"
              rel="noopener noreferrer"
              className={`ml-2 flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap ${
                isScrolled
                  ? 'bg-casa hover:bg-casa-dark text-white'
                  : 'bg-white text-casa hover:bg-sand'
              }`}
            >
              <i className="ri-calendar-check-line text-base"></i>
              <span>Reservar</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`lg:hidden p-2 rounded-xl transition-colors cursor-pointer ${
              isScrolled
                ? 'text-casa hover:bg-casa-light'
                : 'text-white hover:bg-white/15'
            }`}
          >
            <i
              className={`${
                isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'
              } text-2xl`}
            ></i>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 bg-white rounded-2xl shadow-2xl border border-sand-dark overflow-hidden">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-casa text-white'
                      : 'text-gray-700 hover:bg-sand'
                  } ${index !== 0 ? 'border-t border-gray-100' : ''}`}
                >
                  <i className={`${item.icon} text-lg`}></i>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}

            <a
              href={SITE_LINKS.airbnb}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-5 py-4 bg-casa-dark text-white hover:bg-casa-deeper transition-colors border-t border-white/15"
            >
              <i className="ri-calendar-check-line text-lg"></i>
              <span className="text-sm font-semibold">Reservar no Airbnb</span>
              <i className="ri-external-link-line text-sm ml-auto"></i>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

