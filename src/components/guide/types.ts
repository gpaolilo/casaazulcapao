export type SectionId =
  | 'boas-vindas'
  | 'informacoes'
  | 'regras'
  | 'dicas-locais'
  | 'extras';

export interface NavItem {
  id: SectionId;
  icon: string;
  label: string;
}

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'boas-vindas', icon: 'ri-home-heart-line', label: 'Boas-vindas' },
  { id: 'informacoes', icon: 'ri-information-line', label: 'Informações' },
  { id: 'regras', icon: 'ri-file-list-3-line', label: 'Regras' },
  { id: 'dicas-locais', icon: 'ri-map-pin-line', label: 'Dicas Locais' },
  { id: 'extras', icon: 'ri-star-line', label: 'Extras' },
];

export const SITE_LINKS = {
  airbnb: 'https://airbnb.com.br/h/casaazulcapao',
  googleMaps: 'https://maps.app.goo.gl/nLGXUZTJYUBBwh1s9',
  instagram: 'https://www.instagram.com/casa.azulvaledocapao?igsh=MW80cDl2MXFxNHNxNA==',
  whatsappGabriel: 'https://wa.me/5571999452989',
  whatsappMaoma: 'https://wa.me/5571999591791',
  acvvc: 'https://acvvc.org',
  logo: 'https://static.readdy.ai/image/0df151d1946257bfef25b82377e83799/85008b4b599f305b222817d899e670f1.jpeg',
  heroImage:
    'https://a0.muscache.com/im/pictures/hosting/Hosting-32110116/original/41bc551c-bb51-47d2-85ac-43bdd0a1d1c0.jpeg',
  interiorImage:
    'https://a0.muscache.com/im/pictures/hosting/Hosting-32110116/original/7e68a61b-cba6-41e0-b696-96b4535ead03.jpeg',
} as const;

export const WIFI_NETWORK = 'CasaAzulCapao';

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

