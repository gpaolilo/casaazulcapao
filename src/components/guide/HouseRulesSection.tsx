const ALLOWED_RULES = [
  'Crianças são bem-vindas',
  'Eventos familiares pequenos (consulte antes)',
  'Uso do forno de pizza (com lenha adicional)',
  'Aproveitar as áreas externas e o jardim',
];

const NOT_ALLOWED_RULES = [
  'Fumar dentro da casa',
  'Animais de estimação',
  'Festas ou eventos não autorizados',
  'Barulho excessivo após 22h',
];

const HOUSE_PRINCIPLES = [
  {
    icon: 'ri-volume-down-line',
    title: 'Respeite o Silêncio',
    description:
      'Mantenha o volume baixo após 22h para respeitar os vizinhos e a natureza ao redor.',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Preserve a Natureza',
    description:
      'Cuide do jardim e das plantas. Não jogue lixo nas áreas verdes.',
  },
  {
    icon: 'ri-drop-line',
    title: 'Economize Água',
    description:
      'Estamos em uma região de preservação. Use água conscientemente.',
  },
];

export default function HouseRulesSection() {
  return (
    <section
      id="regras"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-sand"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Convivência Harmoniosa
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-casa mb-4">
            Regras da Casa
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto mb-5"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Para garantir uma experiência maravilhosa para todos, pedimos que
            siga estas orientações simples.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-cerrado-light rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-check-line text-2xl text-cerrado"></i>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-900">
                  Permitido
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                  {ALLOWED_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <i className="ri-checkbox-circle-line text-cerrado text-lg mt-0.5 flex-shrink-0"></i>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-close-line text-2xl text-rose-600"></i>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-gray-900">
                  Não Permitido
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                  {NOT_ALLOWED_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <i className="ri-close-circle-line text-rose-500 text-lg mt-0.5 flex-shrink-0"></i>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {HOUSE_PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-sand-dark text-center"
            >
              <div className="w-14 h-14 bg-casa rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
                <i className={`${item.icon} text-2xl sm:text-3xl text-white`}></i>
              </div>
              <h3 className="text-lg font-semibold mb-2.5 text-gray-900">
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

