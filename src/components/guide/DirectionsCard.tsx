import type { ReactNode } from 'react';
import { SITE_LINKS, type LightboxImage } from './types';

interface DirectionsCardProps {
  onOpenImage: (image: LightboxImage) => void;
}

interface RouteStep {
  number: number;
  title: string;
  description: ReactNode;
  callout?: {
    tone: 'warning' | 'info' | 'success';
    icon: string;
    text: string;
  };
  image?: LightboxImage;
}

const ROUTE_STEPS: RouteStep[] = [
  {
    number: 1,
    title: 'Partindo de Palmeiras',
    description: (
      <>
        Pegue a estrada asfaltada que liga Palmeiras ao Vale do Capão e siga por
        aproximadamente <strong className="text-white">40 minutos</strong>.
      </>
    ),
  },
  {
    number: 2,
    title: 'Referência: Pousada Lagoa das Cores',
    description: (
      <>
        Após passar pela Pousada Lagoa das Cores, continue por cerca de{' '}
        <strong className="text-white">900 metros</strong> e então vire à{' '}
        <strong className="text-white">esquerda</strong>, no sentido da Trilha
        das Águas Claras.
      </>
    ),
    callout: {
      tone: 'warning',
      icon: 'ri-alert-line',
      text: 'A entrada é um pouco discreta e possui uma pequena subida antes de uma loja de materiais de construção — avance com cuidado.',
    },
    image: {
      src: 'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/707bf1265b5301d4edf137c83ee8d59c.jpeg',
      alt: 'Entrada da Trilha das Águas Claras',
      caption: 'Passo 2 — Entrada à esquerda no sentido da Trilha das Águas Claras',
    },
  },
  {
    number: 3,
    title: 'Segunda Curva',
    description: (
      <>
        Siga por aproximadamente <strong className="text-white">500 metros</strong>{' '}
        em estrada de terra e, em seguida, vire à{' '}
        <strong className="text-white">esquerda</strong>, sempre seguindo as
        placas ou a referência da Trilha das Águas Claras.
      </>
    ),
  },
  {
    number: 4,
    title: 'Entrada do Condomínio',
    description: (
      <>
        Continue em frente por cerca de{' '}
        <strong className="text-white">100 metros</strong> até encontrar a
        primeira cancela de madeira do lado esquerdo,{' '}
        <strong className="text-white">número 68</strong> — esta é a entrada do
        condomínio.
      </>
    ),
    callout: {
      tone: 'info',
      icon: 'ri-information-line',
      text: 'Caso a cancela esteja fechada, pode abri-la e entrar.',
    },
    image: {
      src: '/images/passo-4-entrada.jpg',
      alt: 'Entrada do Condomínio — Passo 4',
      caption: 'Passo 4 — Referência visual da entrada do condomínio',
    },
  },
  {
    number: 5,
    title: 'Dentro do Condomínio',
    description: (
      <>
        Siga em frente pela estrada interna por aproximadamente{' '}
        <strong className="text-white">350 metros</strong>. A estrada fará uma
        leve curva à direita e, ao final dela, você encontrará a{' '}
        <strong className="text-white">
          Casa Azul, localizada do lado esquerdo
        </strong>
        .
      </>
    ),
    callout: {
      tone: 'success',
      icon: 'ri-checkbox-circle-line',
      text: 'Você chegou! Seja muito bem-vindo à Casa Azul.',
    },
    image: {
      src: 'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/10dcf752e72b6fc78f8139640cefb864.jpeg',
      alt: 'Fachada da Casa Azul Capão',
      caption: 'Passo 5 — Chegada à Casa Azul, ao final da estrada à esquerda',
    },
  },
];

const CALLOUT_STYLES = {
  warning: 'bg-amber-400/20 border-amber-300 text-amber-100',
  info: 'bg-sky-300/20 border-sky-200 text-sky-50',
  success: 'bg-emerald-400/20 border-emerald-300 text-emerald-50',
} as const;

export default function DirectionsCard({ onOpenImage }: DirectionsCardProps) {
  return (
    <div id="como-chegar" className="mb-12 sm:mb-16 scroll-mt-24">
      <div className="bg-gradient-to-br from-casa via-casa-dark to-casa-deeper p-6 sm:p-8 md:p-10 rounded-2xl text-white shadow-xl">
        {/* Header + Top Maps CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 sm:mb-8 pb-6 border-b border-white/15">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
              <i className="ri-map-pin-line text-2xl sm:text-3xl"></i>
            </div>
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-1.5">
                Como Chegar
              </h3>
              <p className="text-white/85 text-sm sm:text-base">
                Siga o passo a passo abaixo para chegar à Casa Azul com
                segurança e tranquilidade.
              </p>
            </div>
          </div>

          <a
            href={SITE_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-white text-casa hover:bg-sand px-6 py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap flex-shrink-0"
          >
            <i className="ri-navigation-line text-lg"></i>
            <span>Abrir no Google Maps</span>
            <i className="ri-external-link-line text-sm"></i>
          </a>
        </div>

        {/* Offline Signal Tip */}
        <div className="mb-8 bg-white/10 border border-white/15 rounded-xl p-4 flex items-start gap-3">
          <i className="ri-signal-wifi-error-line text-amber-300 text-xl flex-shrink-0 mt-0.5"></i>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            <strong>Dica importante:</strong> abra a rota no Google Maps ou
            salve este guia antes de sair de Palmeiras, pois o sinal de celular
            pode oscilar ao se aproximar do Vale do Capão. Toque nas fotos para
            ampliar.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative space-y-5 sm:space-y-6">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-white/20"
          ></div>

          {ROUTE_STEPS.map((step) => (
            <div key={step.number} className="relative sm:pl-14">
              {/* Step Number Badge */}
              <div className="hidden sm:flex absolute left-0 top-5 w-10 h-10 bg-white text-casa rounded-full items-center justify-center font-bold text-base shadow-md">
                {step.number}
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 sm:p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="sm:hidden w-8 h-8 bg-white text-casa rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 shadow">
                    {step.number}
                  </div>
                  <h4 className="text-lg sm:text-xl font-semibold text-white">
                    {step.title}
                  </h4>
                </div>

                <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                  {step.description}
                </p>

                {step.callout && (
                  <div
                    className={`mt-4 border-l-4 p-3.5 rounded-r-lg ${
                      CALLOUT_STYLES[step.callout.tone]
                    }`}
                  >
                    <p className="text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed">
                      <i
                        className={`${step.callout.icon} text-base sm:text-lg mt-0.5 flex-shrink-0`}
                      ></i>
                      <span>{step.callout.text}</span>
                    </p>
                  </div>
                )}

                {step.image && (
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onOpenImage(step.image!)}
                      className="group relative block w-full overflow-hidden rounded-xl shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/80"
                    >
                      <img
                        src={step.image.src}
                        alt={step.image.alt}
                        loading="lazy"
                        className="w-full aspect-[16/10] sm:aspect-[16/9] max-h-80 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full group-hover:bg-black/80 transition-colors">
                        <i className="ri-zoom-in-line text-sm"></i>
                        Ampliar foto
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Maps Banner */}
        <div className="mt-8 bg-white/10 border border-white/15 p-5 sm:p-6 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-white/15 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-map-2-line text-xl"></i>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold">
                Localização exata no Google Maps
              </h4>
              <p className="text-xs sm:text-sm text-white/80">
                Caeté-Açu, Vale do Capão — Chapada Diamantina, BA
              </p>
            </div>
          </div>

          <a
            href={SITE_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-white text-casa hover:bg-sand px-6 py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-200 shadow-lg whitespace-nowrap"
          >
            <i className="ri-navigation-line text-lg"></i>
            <span>Iniciar Navegação</span>
            <i className="ri-external-link-line text-sm"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
