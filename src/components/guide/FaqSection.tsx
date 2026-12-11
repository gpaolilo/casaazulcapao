interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'A Casa Azul Capão é boa para trabalho remoto?',
    answer:
      'Sim! A Casa Azul foi pensada para equilibrar imersão na natureza e trabalho remoto. Conta com internet de fibra óptica estável de 200 Mbps, mesa de trabalho e nobreak, em um ambiente silencioso a 10 minutos da Vila do Capão.',
  },
  {
    question: 'Qual a configuração de camas da Casa Azul?',
    answer:
      'A casa oferece espaço inteiro com 4 camas e 2 sofás-cama, além de cozinha completa equipada, quartos aconchegantes e área externa cercada pela natureza da Chapada Diamantina.',
  },
  {
    question: 'Qual o horário de check-in e check-out?',
    answer:
      'O check-in é feito após as 15h e o check-out até as 11h. As instruções de acesso são enviadas por mensagem pelos anfitriões antes da sua chegada.',
  },
  {
    question: 'Como chegar à Casa Azul Capão?',
    answer:
      'Saindo de Palmeiras (BA), siga pela estrada asfaltada sentido Vale do Capão por cerca de 40 minutos. Após a Pousada Lagoa das Cores, avance 900m e vire à esquerda sentido Trilha das Águas Claras; siga 500m em estrada de terra, vire à esquerda novamente, avance 100m até a entrada do condomínio (nº 68) e siga 350m até o final — a Casa Azul está do lado esquerdo.',
  },
  {
    question: 'Animais de estimação são permitidos?',
    answer:
      'Não, animais de estimação não são permitidos na Casa Azul Capão. Também pedimos que não alimentem animais de vizinhos que eventualmente passem pelo condomínio.',
  },
  {
    question: 'Quais trilhas e atrações ficam próximas à casa?',
    answer:
      'A entrada da Cachoeira da Fumaça fica a 5 minutos de carro, o Riachinho de Lençóis a 30 minutos de caminhada (3 km), a Vila do Capão a 10 minutos de carro e a Lagoa dos Patos a 15 minutos de carro. Recomendamos contratar guias locais da Associação dos Guias do Capão.',
  },
];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-sand-dark/60"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Dúvidas Comuns
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-casa mb-4">
            Perguntas Frequentes
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto"></div>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group bg-sand/60 open:bg-white border border-sand-dark rounded-2xl transition-colors"
            >
              <summary className="list-none flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer font-semibold text-base sm:text-lg text-gray-900">
                <span>{item.question}</span>
                <span className="w-8 h-8 rounded-full bg-white group-open:bg-casa-light text-casa flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-open:rotate-180">
                  <i className="ri-arrow-down-s-line text-xl"></i>
                </span>
              </summary>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-base text-gray-600 leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
