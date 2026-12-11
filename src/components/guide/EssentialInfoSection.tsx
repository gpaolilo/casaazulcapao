import { useState } from 'react';
import DirectionsCard from './DirectionsCard';
import PizzaOvenGuide from './PizzaOvenGuide';
import { SITE_LINKS, WIFI_NETWORK, type LightboxImage } from './types';

interface EssentialInfoSectionProps {
  onOpenImage: (image: LightboxImage) => void;
}

export default function EssentialInfoSection({
  onOpenImage,
}: EssentialInfoSectionProps) {
  const [wifiCopied, setWifiCopied] = useState(false);

  const handleCopyWifi = async () => {
    try {
      await navigator.clipboard.writeText(WIFI_NETWORK);
      setWifiCopied(true);
      window.setTimeout(() => setWifiCopied(false), 2200);
    } catch {
      setWifiCopied(false);
    }
  };

  return (
    <section
      id="informacoes"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-casa/80 mb-3">
            Chegada & Dia a Dia
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-casa mb-4">
            Informações Essenciais
          </h2>
          <div className="w-16 h-1 bg-casa rounded-full mx-auto"></div>
        </div>

        {/* Como Chegar Timeline */}
        <DirectionsCard onOpenImage={onOpenImage} />

        {/* Check-in & Check-out */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <div className="bg-gradient-to-br from-casa to-casa-dark p-6 sm:p-8 rounded-2xl text-white shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-login-box-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold">Check-in</h3>
                <p className="text-white/80 text-sm sm:text-base font-medium">
                  Após 15h
                </p>
              </div>
            </div>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Você receberá as instruções de acesso por mensagem antes da sua
              chegada. A casa estará pronta para recebê-lo!
            </p>
          </div>

          <div className="bg-gradient-to-br from-casa to-casa-dark p-6 sm:p-8 rounded-2xl text-white shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-logout-box-line text-2xl"></i>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold">Check-out</h3>
                <p className="text-white/80 text-sm sm:text-base font-medium">
                  Até 11h
                </p>
              </div>
            </div>
            <p className="text-white/90 text-sm sm:text-base leading-relaxed">
              Por favor, deixe a casa organizada e as chaves no local onde
              encontrou. Pedimos que retirem o lixo não orgânico e deixem nos
              pontos de coleta na estrada para Palmeiras. Esperamos que tenha
              aproveitado sua estadia — sua avaliação no Airbnb é muito
              importante para nós!
            </p>
          </div>
        </div>

        {/* Wi-Fi */}
        <div className="bg-sand border border-sand-dark p-6 sm:p-8 md:p-10 rounded-2xl mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-casa rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <i className="ri-wifi-line text-2xl text-white"></i>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                  Wi-Fi
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-cerrado-dark bg-cerrado-light px-3 py-1 rounded-full">
                  <i className="ri-speed-line"></i>
                  Fibra óptica 200 Mbps • Ideal para trabalho remoto e streaming
                </span>
              </div>

              <div className="bg-white p-4 sm:p-6 rounded-xl border border-sand-dark/70 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                      Nome da Rede
                    </p>
                    <div className="flex items-center justify-between gap-2 bg-sand px-4 py-2.5 rounded-lg">
                      <span className="text-base sm:text-lg font-mono font-semibold text-casa break-all">
                        {WIFI_NETWORK}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyWifi}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors flex-shrink-0 cursor-pointer ${
                          wifiCopied
                            ? 'bg-cerrado text-white'
                            : 'bg-white text-casa border border-casa/20 hover:bg-casa hover:text-white'
                        }`}
                      >
                        <i
                          className={
                            wifiCopied ? 'ri-check-line' : 'ri-file-copy-line'
                          }
                        ></i>
                        {wifiCopied ? 'Copiado!' : 'Copiar'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                      Senha
                    </p>
                    <p className="text-base sm:text-lg font-mono font-semibold text-casa bg-sand px-4 py-2.5 rounded-lg">
                      Sem senha
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Utilities: Estacionamento, Energia, Água */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 bg-casa-light rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-car-line text-2xl text-casa"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Estacionamento
              </h3>
            </div>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex items-start gap-2.5">
              <i className="ri-parking-box-line text-casa mt-1 flex-shrink-0"></i>
              <span>
                Estacionamento gratuito disponível na propriedade. Espaço seguro
                para até 2 veículos.
              </span>
            </p>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 bg-terracotta-light rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-flashlight-line text-2xl text-terracotta"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Energia e Luz
              </h3>
            </div>
            <div className="space-y-3.5">
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex items-start gap-2.5">
                <i className="ri-plug-line text-terracotta mt-1 flex-shrink-0"></i>
                <span>
                  Todas as tomadas da casa são <strong>220V</strong>.
                </span>
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-400 p-3.5 rounded-r-lg">
                <p className="text-amber-950 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                  <i className="ri-alert-line text-amber-600 text-base mt-0.5 flex-shrink-0"></i>
                  <span>
                    Evite usar aparelhos de alto consumo ao mesmo tempo
                    (chuveiro, micro-ondas e ferro de passar) para prevenir
                    sobrecargas na rede.
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 bg-cerrado-light rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-drop-line text-2xl text-cerrado"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Água</h3>
            </div>
            <div className="space-y-3">
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex items-start gap-2.5">
                <i className="ri-water-flash-line text-cerrado mt-1 flex-shrink-0"></i>
                <span>
                  A água do terreno é oriunda de poço e apta para consumo.{' '}
                  <strong>
                    Aconselhamos utilizar o filtro de barro antes de beber.
                  </strong>
                </span>
              </p>
              <div className="bg-cerrado-light/70 border-l-4 border-cerrado p-3 rounded-r-lg">
                <p className="text-gray-800 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                  <i className="ri-information-line text-cerrado text-base mt-0.5 flex-shrink-0"></i>
                  <span>
                    Caso falte água na caixa, ligue a bomba na caixa d&apos;água
                    grande do condomínio (energia solar — funciona apenas
                    durante o dia).
                  </span>
                </p>
              </div>
              <div className="bg-terracotta-light border-l-4 border-terracotta p-3 rounded-r-lg">
                <p className="text-gray-800 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                  <i className="ri-alert-line text-terracotta text-base mt-0.5 flex-shrink-0"></i>
                  <span>
                    A região enfrenta desafios com água. Consuma com
                    responsabilidade e{' '}
                    <strong>recomendamos banhos de no máximo 5 minutos</strong>.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Jardim & Animais (Split cleanly into 2 distinct cards — no duplicate!) */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
          <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 bg-cerrado-light rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-seedling-line text-2xl text-cerrado"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Cuidados com o Jardim
              </h3>
            </div>
            <div className="bg-cerrado-light/60 border-l-4 border-cerrado p-4 rounded-r-lg">
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                Gustavo, responsável pela manutenção do jardim, visita a casa
                toda{' '}
                <strong>segunda, quarta e sexta no final da tarde</strong> para
                molhar as plantas.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-sand-dark">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className="ri-footprint-line text-2xl text-amber-700"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                Animais no Condomínio
              </h3>
            </div>
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg space-y-2">
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                Não temos animais na casa. Eventualmente aparecem alguns gatos e
                cachorros pelo condomínio que pertencem a vizinhos.
              </p>
              <p className="text-amber-900 text-sm font-semibold flex items-start gap-1.5">
                <i className="ri-alert-line text-amber-600 mt-0.5 flex-shrink-0"></i>
                <span>
                  Pedimos que não alimente estes animais, pois eles são de
                  outras pessoas. Obrigado!
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Emergências & Contatos */}
        <div
          id="emergencias"
          className="bg-rose-50/80 border border-rose-200 p-6 sm:p-8 rounded-2xl mb-10 sm:mb-12 scroll-mt-24"
        >
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <i className="ri-alarm-warning-line text-2xl text-white"></i>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-rose-900">
                Emergências & Contato dos Anfitriões
              </h3>
              <p className="text-xs sm:text-sm text-rose-800/80">
                Toque nos números abaixo para ligar diretamente do celular
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <a
              href="tel:192"
              className="bg-white p-4 rounded-xl border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                  SAMU
                </p>
                <p className="text-xl font-bold text-rose-700">192</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                <i className="ri-phone-line text-lg"></i>
              </span>
            </a>

            <div className="bg-white p-4 rounded-xl border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Brigada de Incêndio (ACV-VC)
                </p>
                <a
                  href={SITE_LINKS.acvvc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-casa hover:underline inline-flex items-center gap-1"
                >
                  Site
                  <i className="ri-external-link-line"></i>
                </a>
              </div>
              <a
                href="tel:+5575992513370"
                className="flex items-center justify-between group"
              >
                <span className="text-lg sm:text-xl font-bold text-rose-700 group-hover:underline">
                  (75) 99251-3370
                </span>
                <span className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center flex-shrink-0">
                  <i className="ri-phone-line text-lg"></i>
                </span>
              </a>
            </div>

            <a
              href="tel:190"
              className="bg-white p-4 rounded-xl border border-rose-100 hover:border-rose-300 hover:shadow-md transition-all flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500 mb-1">
                  Polícia Militar
                </p>
                <p className="text-xl font-bold text-rose-700">190</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                <i className="ri-phone-line text-lg"></i>
              </span>
            </a>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl border border-rose-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
              Fale com os Anfitriões no WhatsApp
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              <a
                href={SITE_LINKS.whatsappGabriel}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-cerrado-light/70 rounded-xl hover:bg-cerrado-light transition-colors"
              >
                <div>
                  <p className="font-semibold text-sm sm:text-base text-gray-900">
                    Gabriel
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    +55 71 99945-2989
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-cerrado text-white flex items-center justify-center">
                  <i className="ri-whatsapp-line text-xl"></i>
                </span>
              </a>

              <a
                href={SITE_LINKS.whatsappMaoma}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 bg-cerrado-light/70 rounded-xl hover:bg-cerrado-light transition-colors"
              >
                <div>
                  <p className="font-semibold text-sm sm:text-base text-gray-900">
                    Maoma
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600">
                    +55 71 99959-1791
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-cerrado text-white flex items-center justify-center">
                  <i className="ri-whatsapp-line text-xl"></i>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Forno de Pizza */}
        <PizzaOvenGuide />
      </div>
    </section>
  );
}

