import { useState, type ReactNode } from 'react';

interface OvenStep {
  number?: number;
  icon?: string;
  badgeStyle: string;
  checkColor: string;
  title: string;
  isWarning?: boolean;
  items: ReactNode[];
}

const PIZZA_OVEN_STEPS: OvenStep[] = [
  {
    number: 1,
    badgeStyle: 'bg-casa-light text-casa',
    checkColor: 'text-casa',
    title: 'Limpeza Inicial (antes de acender)',
    items: [
      'Varra as cinzas e pequenos resíduos para a frente do forno (ou para um canto) com a escova/varredor. Coloque as cinzas em recipiente metálico apenas se estiverem frias.',
      'Verifique a chaminé e a saída de fumaça para se certificar de que não há obstruções visíveis.',
    ],
  },
  {
    number: 2,
    badgeStyle: 'bg-terracotta-light text-terracotta',
    checkColor: 'text-terracotta',
    title: 'Acender o Fogo (início)',
    items: [
      'Faça um pequeno monte de acendalha (palhinhas ou papel sem tinta) no centro do forno e coloque gravetos finos por cima.',
      'Acenda a acendalha com cuidado e deixe os gravetos queimarem até formar as primeiras brasas firmes.',
      <>
        <strong>Objetivo:</strong> iniciar a combustão de forma controlada e
        estabilizar a base de brasas antes de colocar lenha maior.
      </>,
    ],
  },
  {
    number: 3,
    badgeStyle: 'bg-terracotta-light text-terracotta-dark',
    checkColor: 'text-terracotta-dark',
    title: 'Propagar o Fogo Corretamente (aquecimento do forno)',
    items: [
      'Após cerca de 10 a 20 minutos, quando houver brasas consistentes, comece a adicionar lenha de tamanho médio, sempre de forma gradual.',
      <>
        <strong>Objetivo:</strong> criar um bom leito de brasas e chama ativa
        para aquecer a cúpula e o piso do forno de maneira uniforme.
      </>,
      'Mantenha algumas brasas ativas no lado oposto para reposição de calor conforme as pizzas forem saindo.',
    ],
  },
  {
    number: 4,
    badgeStyle: 'bg-amber-100 text-amber-800',
    checkColor: 'text-amber-700',
    title: 'Como Colocar a Pizza e Manuseio Durante o Cozimento',
    items: [
      'Polvilhe a pá (peel) com farinha, semolina ou fubá para evitar que a massa grude e posicione a pizza com cuidado.',
      'Teste o deslizamento balançando levemente a pá para confirmar que a massa solta com facilidade. Se estiver grudando, levante e polvilhe mais.',
      'Leve a pá até a abertura do forno, aproxime-a do piso e, com um movimento rápido e firme, puxe a pá para trás deixando a pizza no piso.',
      'Posicione a pizza na zona de assar, próxima ao calor, mas não diretamente sobre as brasas.',
      'Gire a pizza a cada 20–45 segundos para assar por igual. Em fornos muito quentes, assa em 60–90 segundos; em temperaturas menores, de 3 a 6 minutos.',
      'Retire a pizza raspando a pá por baixo e puxando para fora com um movimento firme.',
    ],
  },
  {
    icon: 'ri-alert-line',
    badgeStyle: 'bg-amber-500 text-white',
    checkColor: 'text-amber-700',
    title: 'Observações para Evitar Superaquecimento / Queima',
    isWarning: true,
    items: [
      'Não adicione lenha em excesso de uma só vez — isso eleva rapidamente a temperatura da cúpula e pode queimar as coberturas.',
      'Controle o calor pela distância das brasas: mais perto da chama assa mais rápido; mais afastado assa mais lentamente.',
      'Se o forno estiver muito quente (chama alta na cúpula e fumaça escura), feche parcialmente a entrada de ar ou empurre mais brasas para o fundo.',
    ],
  },
  {
    number: 6,
    badgeStyle: 'bg-cerrado-light text-cerrado',
    checkColor: 'text-cerrado',
    title: 'Limpeza Final (após uso)',
    items: [
      'Pare de adicionar lenha com antecedência para permitir que o fogo diminua naturalmente.',
      'Quando restarem apenas brasas estáveis (e frias o suficiente para manusear com ferramentas e luvas), empurre as cinzas para a frente e recolha no recipiente metálico.',
      'Raspe com a pá e varra o piso com a escova para remover restos de alimentos queimados.',
      'Limpe a porta e a soleira do forno com a escova.',
      'Deixe o forno ventilar e esfriar naturalmente. Não cubra a boca do forno enquanto houver brasas quentes.',
      'Armazene a lenha restante em local seco e ventilado para o próximo uso.',
    ],
  },
];

export default function PizzaOvenGuide() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-terracotta-light/70 border border-terracotta/25 rounded-2xl overflow-hidden shadow-sm">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="w-full p-6 sm:p-8 flex items-center justify-between gap-4 hover:bg-terracotta-light transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-terracotta rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
            <i className="ri-fire-line text-2xl sm:text-3xl text-white"></i>
          </div>
          <div className="text-left">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900">
              Como Usar o Forno de Pizza
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              {isExpanded
                ? 'Clique para recolher o passo a passo'
                : 'Clique para abrir o guia completo de uso'}
            </p>
          </div>
        </div>

        <span className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-terracotta flex-shrink-0">
          <i
            className={`ri-arrow-down-s-line text-2xl transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          ></i>
        </span>
      </button>

      {isExpanded && (
        <div className="px-4 sm:px-6 md:px-8 pb-6 sm:pb-8 space-y-4 sm:space-y-5">
          {PIZZA_OVEN_STEPS.map((step) => (
            <div
              key={step.title}
              className={`p-5 sm:p-6 rounded-xl ${
                step.isWarning
                  ? 'bg-amber-50 border border-amber-300'
                  : 'bg-white border border-sand-dark/60'
              }`}
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-base ${step.badgeStyle}`}
                >
                  {step.icon ? (
                    <i className={`${step.icon} text-xl`}></i>
                  ) : (
                    step.number
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h4>
                  <ul className="space-y-2.5 text-sm sm:text-base text-gray-700">
                    {step.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <i
                          className={`${
                            step.isWarning && idx === 0
                              ? 'ri-close-circle-line'
                              : 'ri-checkbox-circle-line'
                          } ${step.checkColor} mt-1 flex-shrink-0`}
                        ></i>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
