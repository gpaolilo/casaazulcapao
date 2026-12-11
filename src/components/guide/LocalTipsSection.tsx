import { buildWhatsAppUrl, SITE_LINKS } from './types';

const RESTAURANTS = [
  {
    icon: 'ri-restaurant-2-line',
    name: 'Bistrô Pimenta Rosa',
    badge: 'Comida afetiva',
    description:
      'Comida afetiva no Vale do Capão, no bairro dos Campos. Uma experiência gastronômica única com ingredientes locais.',
    location: 'Bairro dos Campos',
  },
  {
    icon: 'ri-cake-3-line',
    name: 'Bistrô Orquídea Negra',
    badge: 'Pães & tortas',
    description:
      'Pães, tortas e comidas deliciosas no bairro dos Campos, bem próximo à Casa Azul.',
    location: 'Próximo à Casa Azul',
    instagram: {
      handle: '@bistro_orquideanegra',
      url: 'https://www.instagram.com/bistro_orquideanegra/',
    },
  },
  {
    icon: 'ri-restaurant-line',
    name: 'Gatto Sete Bistrô',
    badge: 'Na Vila',
    description:
      'Bistrô que serve comida muito boa em um lugar incrível! O restaurante fica agora na Vila principal. Recomendamos muito!',
    location: 'Vila do Capão',
  },
  {
    icon: 'ri-cake-2-line',
    name: 'Padaria Bela Vista',
    badge: 'Esfirras à noite',
    description:
      'Padaria deliciosa no bairro dos Campos, bem próximo à Casa Azul. Servem uma esfirra aberta maravilhosa todos os dias à noite.',
    location: 'Bairro dos Campos',
  },
];

const MARKETS = [
  {
    icon: 'ri-store-2-line',
    name: 'Feira na Vila',
    tag: 'Quintas e Domingos',
    description:
      'A feira é um evento cultural onde as pessoas se encontram para conversar e celebrar a vida. Domingo no Capão é dia de ir à feira!',
    accent: 'bg-cerrado text-white',
    surface: 'bg-cerrado-light/60 border-cerrado/20',
    tagColor: 'text-cerrado-dark bg-white/80',
  },
  {
    icon: 'ri-apple-line',
    name: 'Feirante Arlete',
    tag: 'Frutas todos os dias',
    description:
      'Frutas e verduras frescas todos os dias na varanda. Fica logo após a Pousada Tarumim na estrada principal Palmeiras–Capão, no bairro dos Campos.',
    accent: 'bg-casa text-white',
    surface: 'bg-casa-light/60 border-casa/20',
    tagColor: 'text-casa-dark bg-white/80',
  },
  {
    icon: 'ri-palette-line',
    name: 'Clube das Artes',
    tag: 'Sem glúten e lactose',
    description:
      'Vende pão Arin sem glúten e sem lactose. Possui um espaço intimista para shows — ótima opção no período de alta temporada.',
    accent: 'bg-terracotta text-white',
    surface: 'bg-terracotta-light/70 border-terracotta/20',
    tagColor: 'text-terracotta-dark bg-white/80',
  },
];

const TRAILS = [
  {
    name: 'Cachoeira da Fumaça',
    tag: 'Trilha mais famosa',
    image:
      'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/6516ec2841c510a6c633c675179528bf.webp',
    alt: 'Cachoeira da Fumaça no Vale do Capão',
    description:
      'A entrada da trilha fica bem próxima à Casa Azul, seguindo a estrada principal sentido Vila por 5 minutos. Vista inesquecível de tirar o fôlego.',
    tip: {
      icon: 'ri-alert-line',
      text: 'Recomendamos contratar guias locais na Associação dos Guias do Capão.',
      style: 'bg-amber-50 border-amber-400 text-amber-950',
      iconColor: 'text-amber-600',
    },
    meta: [
      { icon: 'ri-time-line', label: '4h (ida e volta)' },
      { icon: 'ri-car-line', label: '5 min da casa' },
    ],
  },
  {
    name: 'Riachinho de Lençóis',
    tag: 'Joia escondida',
    image:
      'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/c05db1c89c97b404d6191001cd555b21.jpeg',
    alt: 'Poço do Riachinho de Lençóis',
    description:
      'Pouco conhecido pelos viajantes, fica a cerca de 30 minutos de caminhada da Casa Azul. Siga pela estrada em frente ao condomínio sentido Campinas e mantenha-se à direita na bifurcação.',
    tip: {
      icon: 'ri-lightbulb-line',
      text: 'Para os mais aventureiros, siga um pouco mais adiante e aproveite o grande poço para nadar!',
      style: 'bg-casa-light/80 border-casa text-casa-deeper',
      iconColor: 'text-casa',
    },
    meta: [
      { icon: 'ri-walk-line', label: '30 min a pé' },
      { icon: 'ri-map-pin-line', label: '3 km da casa' },
    ],
  },
  {
    name: 'Lagoa dos Patos',
    tag: 'Vista do Morrão',
    image:
      'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/6ca4a01638c046ee313ead94a120708e.jpeg',
    alt: 'Lagoa dos Patos com vista para o Morrão',
    description:
      'Fica a cerca de 15 minutos de carro, sentido Palmeiras. Há placas sinalizando a trilha logo após a antena na estrada. Trilha leve de 30 minutos até o poço principal.',
    tip: {
      icon: 'ri-eye-line',
      text: 'Você poderá contemplar uma bela vista do Morrão e curtir um banho refrescante.',
      style: 'bg-cerrado-light/80 border-cerrado text-cerrado-dark',
      iconColor: 'text-cerrado',
    },
    meta: [
      { icon: 'ri-walk-line', label: '30 min trilha' },
      { icon: 'ri-car-line', label: '15 min de carro' },
    ],
  },
];

const IMPORTANT_TIPS = [
  {
    icon: 'ri-sun-line',
    title: 'Protetor Solar',
    description:
      'O sol é forte na região. Use protetor solar e chapéu nas trilhas.',
  },
  {
    icon: 'ri-t-shirt-line',
    title: 'Roupas Adequadas',
    description:
      'Traga roupas leves para o dia e um casaco para as noites mais frias.',
  },
  {
    icon: 'ri-footprint-line',
    title: 'Calçados',
    description:
      'Tênis ou botas de trilha são essenciais para explorar a região.',
  },
  {
    icon: 'ri-first-aid-kit-line',
    title: 'Farmácia',
    description:
      'A farmácia mais próxima fica na Vila do Capão, a 10 minutos de carro.',
  },
];

export default function LocalTipsSection() {
  const guideWhatsAppUrl = buildWhatsAppUrl(
    '5571999452989',
    'Olá! Estou hospedado(a) na Casa Azul e gostaria do contato do Guia Local Índio para agendar uma trilha.'
  );

  return (
    <section
      id="dicas-locais"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Explore a Chapada
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-casa mb-4">
            Dicas Locais
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto mb-5"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Nossos lugares, sabores e trilhas favoritos no Vale do Capão e
            arredores.
          </p>
        </div>

        {/* Vale do Capão — Destaque */}
        <div className="mb-14">
          <div className="bg-gradient-to-r from-casa to-casa-dark p-6 sm:p-8 md:p-10 rounded-2xl text-white shadow-lg">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-map-pin-2-line text-3xl"></i>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                    Vila do Capão
                  </h3>
                  <span className="bg-white/20 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium">
                    10 min de carro
                  </span>
                </div>
                <p className="text-white/90 leading-relaxed text-sm sm:text-base md:text-lg mb-4">
                  A Vila do Capão é o centro principal da região, onde você
                  encontra mercados, farmácias e ótimas opções de restaurantes.
                  Também oferece atividades culturais como feiras, rodas de
                  capoeira e shows no coreto — a cerca de 10 minutos de carro da
                  Casa Azul.
                </p>
                <div className="inline-flex items-center gap-2 text-white/80 text-xs sm:text-sm">
                  <i className="ri-user-heart-line"></i>
                  <span>Recomendado por moradores locais</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Onde Comer */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-casa-light text-casa flex items-center justify-center">
              <i className="ri-restaurant-line text-xl"></i>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-gray-900">
              Onde Comer
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {RESTAURANTS.map((place) => (
              <div
                key={place.name}
                className="bg-sand/50 hover:bg-white rounded-2xl p-6 sm:p-7 border border-sand-dark hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 bg-white border border-sand-dark rounded-2xl flex items-center justify-center flex-shrink-0 text-casa">
                        <i className={`${place.icon} text-2xl`}></i>
                      </div>
                      <div>
                        <h4 className="text-lg sm:text-xl font-semibold text-gray-900">
                          {place.name}
                        </h4>
                        <span className="inline-block text-xs font-semibold text-terracotta-dark bg-terracotta-light px-2.5 py-0.5 rounded-full mt-1">
                          {place.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
                    {place.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sand-dark/70 text-xs sm:text-sm text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="ri-map-pin-line text-casa"></i>
                    {place.location}
                  </span>
                  {place.instagram && (
                    <a
                      href={place.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-casa font-medium hover:underline"
                    >
                      <i className="ri-instagram-line"></i>
                      {place.instagram.handle}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compras e Mercados */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-cerrado-light text-cerrado flex items-center justify-center">
              <i className="ri-shopping-basket-line text-xl"></i>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-gray-900">
              Compras e Mercados
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {MARKETS.map((market) => (
              <div
                key={market.name}
                className={`p-6 rounded-2xl border flex flex-col justify-between ${market.surface}`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${market.accent}`}
                    >
                      <i className={`${market.icon} text-xl`}></i>
                    </div>
                    <h4 className="font-semibold text-lg text-gray-900">
                      {market.name}
                    </h4>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-5">
                    {market.description}
                  </p>
                </div>
                <span
                  className={`inline-block w-fit text-xs font-semibold px-3 py-1 rounded-full ${market.tagColor}`}
                >
                  {market.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery */}
        <div className="mb-14">
          <div className="bg-gradient-to-r from-casa-dark to-casa p-6 sm:p-8 rounded-2xl text-white shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-truck-line text-3xl"></i>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-xl sm:text-2xl font-semibold">
                    Alice — Frutos do Mar
                  </h3>
                  <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">
                    Delivery na Casa Azul
                  </span>
                </div>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                  Delivery com uma lista extensa de frutos do mar entregues
                  diretamente na Casa Azul. Mesmo fornecedor dos restaurantes do
                  Vale.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trilhas e Cachoeiras */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-cerrado-light text-cerrado flex items-center justify-center">
              <i className="ri-mountain-line text-xl"></i>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-gray-900">
              Trilhas e Cachoeiras
            </h3>
          </div>

          {/* 3 balanced photo trail cards */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {TRAILS.map((trail) => (
              <div
                key={trail.name}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-sand-dark overflow-hidden transition-all duration-300 flex flex-col"
              >
                <div className="relative">
                  <img
                    src={trail.image}
                    alt={trail.alt}
                    loading="lazy"
                    className="w-full h-56 object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    {trail.tag}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">
                      {trail.name}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {trail.description}
                    </p>
                    <div
                      className={`border-l-4 p-3.5 rounded-r-lg mb-5 ${trail.tip.style}`}
                    >
                      <p className="text-xs sm:text-sm flex items-start gap-2 leading-relaxed">
                        <i
                          className={`${trail.tip.icon} ${trail.tip.iconColor} text-base mt-0.5 flex-shrink-0`}
                        ></i>
                        <span>{trail.tip.text}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3.5 border-t border-sand-dark/70 text-xs sm:text-sm text-gray-600 font-medium">
                    {trail.meta.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1.5"
                      >
                        <i className={`${item.icon} text-casa`}></i>
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full-width Guia Local banner */}
          <div className="bg-gradient-to-br from-casa to-casa-deeper p-6 sm:p-8 rounded-2xl text-white shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="ri-user-star-line text-2xl sm:text-3xl"></i>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <h4 className="text-xl sm:text-2xl font-semibold">
                      Guia Local — Índio
                    </h4>
                    <span className="text-xs font-medium bg-white/20 px-3 py-1 rounded-full">
                      Reserve antes de ir
                    </span>
                  </div>
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-2xl">
                    Guia experiente localizado no bairro dos Campos, conhecedor
                    de todas as trilhas da região. Fale com os anfitriões para
                    receber o telefone e agendar seus passeios com segurança.
                  </p>
                </div>
              </div>

              <a
                href={guideWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-casa hover:bg-sand px-6 py-3 rounded-full text-sm font-semibold transition-colors shadow-md whitespace-nowrap flex-shrink-0"
              >
                <i className="ri-whatsapp-line text-lg text-cerrado"></i>
                <span>Pedir contato via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dicas Importantes */}
        <div className="bg-sand border border-sand-dark p-6 sm:p-8 md:p-10 rounded-2xl mb-12">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-900 flex items-center gap-3">
            <i className="ri-lightbulb-line text-casa"></i>
            Dicas Importantes para as Trilhas
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {IMPORTANT_TIPS.map((tip) => (
              <div key={tip.title} className="flex items-start gap-4">
                <div className="w-11 h-11 bg-white border border-sand-dark rounded-xl flex items-center justify-center flex-shrink-0 text-casa">
                  <i className={`${tip.icon} text-xl`}></i>
                </div>
                <div>
                  <h4 className="font-semibold text-base mb-1 text-gray-900">
                    {tip.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mapa */}
        <div className="bg-gradient-to-r from-casa to-casa-dark p-6 sm:p-8 rounded-2xl shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-white flex items-center gap-2.5 mb-1">
                <i className="ri-map-2-line"></i>
                Localização
              </h3>
              <p className="text-white/85 text-sm sm:text-base">
                Caeté-Açu, Vale do Capão, Chapada Diamantina — Bahia, Brasil
              </p>
            </div>
            <a
              href={SITE_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-casa hover:bg-sand px-5 py-2.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <i className="ri-navigation-line"></i>
              <span>Abrir no Maps</span>
              <i className="ri-external-link-line text-xs"></i>
            </a>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31024.89!2d-41.48!3d-12.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDMxJzQ4LjAiUyA0McKwMjgnNDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Casa Azul Capão"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

