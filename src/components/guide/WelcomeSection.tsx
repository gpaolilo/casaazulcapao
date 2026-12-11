import { SITE_LINKS } from './types';

const HIGHLIGHTS = [
  {
    icon: 'ri-eye-line',
    title: 'Vistas Deslumbrantes',
    description:
      'Aprecie vistas incríveis da montanha e do vale durante toda a sua estadia.',
  },
  {
    icon: 'ri-wifi-line',
    title: 'Wi-Fi Rápido',
    description:
      'Conexão de 263 Mbps, perfeita para trabalho remoto e entretenimento.',
  },
  {
    icon: 'ri-shield-star-line',
    title: 'Superhost',
    description:
      'Gabriel e Maoma são anfitriões experientes, com avaliações excepcionais.',
  },
];

export default function WelcomeSection() {
  return (
    <section
      id="boas-vindas"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-sand"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Guia do Hóspede
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-casa mb-4">
            Seja Bem-vindo!
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-12 sm:mb-16">
          <div className="relative">
            <img
              src={SITE_LINKS.interiorImage}
              alt="Interior acolhedor da Casa Azul Capão"
              className="rounded-2xl shadow-xl w-full h-72 sm:h-80 md:h-[420px] object-cover"
            />
          </div>

          <div className="space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-gray-700">
              A Casa Azul é um cantinho cheio de encanto, cercado por verde e
              banhado pela luz suave da Chapada Diamantina. Fica a apenas 15
              minutos de carro da Vila do Capão, oferecendo o equilíbrio
              perfeito entre tranquilidade e conveniência.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-gray-700">
              Nossa casa foi projetada para proporcionar momentos inesquecíveis
              em meio à natureza, com todo o conforto que você merece.
              Prepare-se para relaxar, reconectar e criar memórias especiais.
            </p>

            <div className="bg-white border border-casa/15 p-4 sm:p-5 rounded-xl shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-casa-light text-casa flex items-center justify-center flex-shrink-0">
                <i className="ri-home-4-line text-xl"></i>
              </div>
              <p className="text-casa font-semibold text-sm sm:text-base">
                Espaço inteiro para até 7 hóspedes • 3 quartos • 4 camas • 2
                banheiros
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-lg border border-sand-dark/70 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-casa-light rounded-2xl flex items-center justify-center mb-5">
                <i className={`${item.icon} text-2xl sm:text-3xl text-casa`}></i>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2.5 text-gray-900">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

