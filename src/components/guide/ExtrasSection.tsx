import { buildWhatsAppUrl, SITE_LINKS } from './types';

const FIREWOOD_OPTIONS = [
  {
    icon: 'ri-fire-line',
    title: 'Madeira para Forno e Fogueira',
    weight: '10 KG',
    price: 'R$ 99',
    description:
      'Madeira de qualidade para uso no forno de pizza e fogueira. Quantidade ideal para preparar pizzas deliciosas e manter a fogueira acesa.',
    highlight: 'Ideal para forno de pizza e fogueira',
    headerBg: 'from-terracotta to-terracotta-dark',
    buttonBg: 'bg-terracotta hover:bg-terracotta-dark',
    whatsappMessage:
      'Olá! Gostaria de solicitar uma carga adicional de Madeira para Forno e Fogueira (10 KG - R$ 99) na Casa Azul.',
  },
  {
    icon: 'ri-fire-fill',
    title: 'Madeira para Lareira',
    weight: '5 KG',
    price: 'R$ 70',
    description:
      'Madeira selecionada para lareira interna. Perfeita para criar um ambiente aconchegante nas noites mais frias da Chapada.',
    highlight: 'Especial para lareira interna',
    headerBg: 'from-casa to-casa-deeper',
    buttonBg: 'bg-casa hover:bg-casa-dark',
    whatsappMessage:
      'Olá! Gostaria de solicitar uma carga adicional de Madeira para Lareira (5 KG - R$ 70) na Casa Azul.',
  },
];

const AMENITIES = [
  { icon: 'ri-restaurant-2-line', label: 'Cozinha Completa' },
  { icon: 'ri-fire-line', label: 'Lareira' },
  { icon: 'ri-goblet-line', label: 'Churrasqueira' },
  { icon: 'ri-tv-line', label: 'TV Smart' },
  { icon: 'ri-shirt-line', label: 'Máquina de Lavar' },
  { icon: 'ri-temp-hot-line', label: 'Chuveiro Quente' },
  { icon: 'ri-gamepad-line', label: 'Jogos de Tabuleiro' },
  { icon: 'ri-table-line', label: 'Mesa de Trabalho' },
  { icon: 'ri-battery-charge-line', label: 'Nobreak' },
  { icon: 'ri-windy-line', label: 'Ventiladores' },
];

export default function ExtrasSection() {
  return (
    <section
      id="extras"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-sand"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Conforto & Serviços
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-casa mb-4">
            Torne sua Estadia Ainda Melhor
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto mb-5"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Serviços adicionais e todas as comodidades incluídas na Casa Azul.
          </p>
        </div>

        {/* Informação sobre Lenha Inicial */}
        <div className="bg-casa-light/70 border border-casa/20 p-6 sm:p-7 rounded-2xl mb-12">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-casa rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <i className="ri-fire-line text-2xl text-white"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-900">
                Lenha para Fogueira, Lareira e Forno de Pizza
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2">
                Disponibilizamos apenas uma carga inicial de lenha, destinada
                exclusivamente à fogueira. Essa quantidade não é suficiente para
                o uso do forno de pizza.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Cargas adicionais de lenha, bem como qualquer utilização do
                forno de pizza, são cobradas à parte mediante solicitação.
              </p>
            </div>
          </div>
        </div>

        {/* Cargas Adicionais de Madeira (Fixed full-bleed headers + working CTAs) */}
        <div className="mb-14">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-8 text-gray-900 text-center flex items-center justify-center gap-3">
            <i className="ri-fire-fill text-terracotta"></i>
            Cargas Adicionais de Madeira
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            {FIREWOOD_OPTIONS.map((option) => (
              <div
                key={option.title}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-sand-dark overflow-hidden transition-all duration-300 flex flex-col"
              >
                <div
                  className={`bg-gradient-to-br ${option.headerBg} p-6 sm:p-7 text-white`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className={`${option.icon} text-2xl sm:text-3xl`}></i>
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-semibold leading-snug">
                          {option.title}
                        </h4>
                        <p className="text-white/80 text-xs sm:text-sm font-medium mt-0.5">
                          {option.weight}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
                        {option.price}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-sm sm:text-base text-gray-600 mb-5 leading-relaxed">
                      {option.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-700 font-medium mb-6">
                      <i className="ri-checkbox-circle-line text-cerrado text-lg"></i>
                      <span>{option.highlight}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={buildWhatsAppUrl(
                        '5571999452989',
                        option.whatsappMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 ${option.buttonBg} text-white py-3 px-6 rounded-full text-sm sm:text-base font-semibold transition-colors shadow-sm`}
                    >
                      <i className="ri-whatsapp-line text-lg"></i>
                      <span>Solicitar pelo WhatsApp</span>
                    </a>
                    <a
                      href={SITE_LINKS.airbnb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-gray-500 hover:text-casa py-1.5 transition-colors"
                    >
                      <span>Ou enviar mensagem pelo Airbnb</span>
                      <i className="ri-external-link-line"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comodidades Incluídas (Balanced 2x5 desktop grid, square circles, uniform icons) */}
        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-sm border border-sand-dark">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-8 text-gray-900 text-center">
            Comodidades Incluídas
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
            {AMENITIES.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center p-3 rounded-xl hover:bg-sand/70 transition-colors"
              >
                <div className="w-14 h-14 bg-casa-light rounded-2xl flex items-center justify-center mb-3 text-casa">
                  <i className={`${item.icon} text-2xl`}></i>
                </div>
                <p className="text-gray-700 font-medium text-xs sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

