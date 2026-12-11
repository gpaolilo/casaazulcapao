import { SITE_LINKS } from './types';

const HIGHLIGHTS = [
  {
    icon: 'ri-leaf-line',
    title: 'Imersão na Natureza',
    description:
      'Cercada pelo verde da Chapada Diamantina, onde o silêncio, o canto dos pássaros e o vento fazem parte da rotina.',
  },
  {
    icon: 'ri-wifi-line',
    title: 'Pronta para Trabalho Remoto',
    description:
      'Internet de fibra óptica de 200 Mbps estável, mesa de trabalho e nobreak para trabalhar com tranquilidade no vale.',
  },
  {
    icon: 'ri-shield-star-line',
    title: 'Conforto & Superhost',
    description:
      'Cozinha equipada, quartos aconchegantes e a hospitalidade de Gabriel e Maoma, com avaliações excepcionais.',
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

        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-10 sm:mb-12">
          <div className="relative">
            <img
              src={SITE_LINKS.interiorImage}
              alt="Interior acolhedor da Casa Azul Capão"
              className="rounded-2xl shadow-xl w-full h-72 sm:h-80 md:h-[440px] object-cover"
            />
          </div>

          <div className="space-y-4 sm:space-y-5">
            <p className="text-base sm:text-lg leading-relaxed text-gray-700">
              A Casa Azul é um cantinho cheio de encanto, cercado por verde e
              banhado pela luz suave da Chapada Diamantina. Fica a apenas{' '}
              <strong className="text-gray-900">
                10 minutos da Vila do Capão
              </strong>
              , mas parece estar em outro tempo — onde o silêncio, o canto dos
              pássaros e o som do vento fazem parte da rotina.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-gray-700">
              É o lugar ideal para quem quer desacelerar, se conectar com a
              natureza e, ao mesmo tempo, manter o ritmo do{' '}
              <strong className="text-gray-900">trabalho remoto</strong>. A{' '}
              <strong className="text-gray-900">
                internet de fibra óptica de 200 Mbps
              </strong>{' '}
              garante uma conexão estável para trabalhar com tranquilidade
              enquanto aproveita o clima sereno e inspirador do vale.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-gray-700">
              Com cozinha equipada, quartos aconchegantes e todo o conforto
              necessário, a Casa Azul é um refúgio para quem busca paz, natureza
              e equilíbrio entre trabalho e descanso.
            </p>

            <div className="bg-white border border-casa/15 p-4 sm:p-5 rounded-xl shadow-sm flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-casa-light text-casa flex items-center justify-center flex-shrink-0">
                <i className="ri-hotel-bed-line text-xl"></i>
              </div>
              <p className="text-casa font-semibold text-sm sm:text-base">
                4 camas • 2 sofás-cama
              </p>
            </div>
          </div>
        </div>

        {/* O Espaço — Natureza Selvagem */}
        <div className="bg-white border border-cerrado/25 rounded-2xl p-6 sm:p-7 mb-10 sm:mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cerrado-light text-cerrado flex items-center justify-center flex-shrink-0">
              <i className="ri-plant-line text-2xl"></i>
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                O Espaço &amp; Natureza Selvagem
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                A casa está situada em meio à natureza selvagem da Chapada
                Diamantina, uma região onde o silêncio e a tranquilidade
                prevalecem. Como em toda área preservada, são necessários
                cuidados redobrados com{' '}
                <strong>cobras, escorpiões, aranhas e mosquitos</strong>. Você
                estará no habitat natural desses animais — respeite a natureza e
                ela também respeitará você.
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
