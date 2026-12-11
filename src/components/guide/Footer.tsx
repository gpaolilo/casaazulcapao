import { SITE_LINKS } from './types';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-casa via-casa-dark to-casa-deeper text-white py-14 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <img
            src={SITE_LINKS.logo}
            alt="Logo Casa Azul Capão"
            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover mx-auto mb-5 ring-4 ring-white/25 shadow-lg"
          />
          <h3 className="font-serif text-2xl sm:text-3xl mb-2">
            Casa Azul Capão
          </h3>
          <p className="text-white/80 text-base sm:text-lg mb-6">
            Seu refúgio na Chapada Diamantina
          </p>

          <a
            href={SITE_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 px-6 py-2.5 rounded-full transition-colors"
          >
            <i className="ri-instagram-line text-xl"></i>
            <span className="text-sm sm:text-base font-medium">
              @casa.azulvaledocapao
            </span>
          </a>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-12">
          <a
            href={SITE_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3.5">
              <i className="ri-map-pin-line text-2xl"></i>
            </div>
            <h4 className="font-semibold text-base mb-1.5">Localização</h4>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
              Caeté-Açu, Vale do Capão
              <br />
              Chapada Diamantina, BA
            </p>
          </a>

          <a
            href={SITE_LINKS.airbnb}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3.5">
              <i className="ri-calendar-check-line text-2xl"></i>
            </div>
            <h4 className="font-semibold text-base mb-1.5">Reservas</h4>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
              Disponível no Airbnb
              <br />
              airbnb.com.br/h/casaazulcapao
            </p>
          </a>

          <div className="text-center p-5 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3.5">
              <i className="ri-star-fill text-2xl text-amber-300"></i>
            </div>
            <h4 className="font-semibold text-base mb-1.5">Avaliação</h4>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
              ★ 4.89 • Superhost
              <br />
              Avaliações Excepcionais
            </p>
          </div>
        </div>

        <div className="border-t border-white/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-white/75 text-xs sm:text-sm">
              Aproveite cada momento da sua estadia. Estamos aqui para ajudar!
            </p>
            <p className="text-white/50 text-xs mt-1">
              © 2026 Casa Azul Capão. Todos os direitos reservados.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <i className="ri-arrow-up-line"></i>
            <span>Voltar ao topo</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

