import { useState } from 'react';
import { SITE_LINKS, WIFI_NETWORK, type SectionId } from './types';

interface QuickAccessBarProps {
  onNavigate: (id: SectionId) => void;
}

export default function QuickAccessBar({ onNavigate }: QuickAccessBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyWifi = async () => {
    try {
      await navigator.clipboard.writeText(WIFI_NETWORK);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-sand-dark/80 p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Check-in / Check-out */}
          <button
            type="button"
            onClick={() => onNavigate('informacoes')}
            className="flex items-center gap-3.5 p-3.5 rounded-xl bg-sand/70 hover:bg-sand transition-colors text-left cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-casa-light text-casa flex items-center justify-center flex-shrink-0">
              <i className="ri-time-line text-xl"></i>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Check-in / Out
              </p>
              <p className="text-sm font-semibold text-gray-800 truncate">
                Após 15h • Até 11h
              </p>
            </div>
          </button>

          {/* Wi-Fi 1-tap copy */}
          <button
            type="button"
            onClick={handleCopyWifi}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-sand/70 hover:bg-casa-light/60 transition-colors text-left cursor-pointer group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-full bg-casa-light text-casa flex items-center justify-center flex-shrink-0">
                <i className="ri-wifi-line text-xl"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Wi-Fi • Sem senha
                </p>
                <p className="text-sm font-mono font-semibold text-casa truncate">
                  {WIFI_NETWORK}
                </p>
              </div>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 transition-colors ${
                copied
                  ? 'bg-cerrado text-white'
                  : 'bg-white text-casa border border-casa/20 group-hover:bg-casa group-hover:text-white'
              }`}
            >
              {copied ? 'Copiado!' : 'Copiar'}
            </span>
          </button>

          {/* Google Maps */}
          <a
            href={SITE_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-sand/70 hover:bg-casa-light/60 transition-colors group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-full bg-cerrado-light text-cerrado flex items-center justify-center flex-shrink-0">
                <i className="ri-map-pin-2-line text-xl"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Localização
                </p>
                <p className="text-sm font-semibold text-gray-800 truncate">
                  Abrir no Google Maps
                </p>
              </div>
            </div>
            <i className="ri-external-link-line text-gray-400 group-hover:text-casa transition-colors flex-shrink-0"></i>
          </a>

          {/* Host WhatsApp */}
          <a
            href={SITE_LINKS.whatsappGabriel}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-cerrado-light/70 hover:bg-cerrado-light transition-colors group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-full bg-cerrado text-white flex items-center justify-center flex-shrink-0">
                <i className="ri-whatsapp-line text-xl"></i>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-cerrado-dark">
                  Fale com os Anfitriões
                </p>
                <p className="text-sm font-semibold text-gray-800 truncate">
                  Gabriel & Maoma
                </p>
              </div>
            </div>
            <i className="ri-arrow-right-up-line text-cerrado flex-shrink-0"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

