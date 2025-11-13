import { Service, CounterStat } from '@/types';

export const COMPANY_INFO = {
  name: 'OMNIA IMPIANTI',
  phone: '+39 333 123 4567',
  email: 'info@omniaimpianti.it',
  address: {
    street: 'Via Roma, 123',
    city: 'Milano',
    zip: '20100',
    country: 'Italia'
  },
  social: {
    facebook: 'https://facebook.com/omniaimpianti',
    instagram: 'https://instagram.com/omniaimpianti',
    linkedin: 'https://linkedin.com/company/omniaimpianti',
  }
};

export const SERVICES: Service[] = [
  {
    id: 'fotovoltaico',
    name: 'Fotovoltaico',
    description: 'Impianti solari chiavi in mano con accumulo e monitoraggio smart. Massimizza il risparmio energetico.',
    icon: '🌞',
    color: 'green',
    features: [
      'Progettazione personalizzata',
      'Sistemi di accumulo intelligente',
      'Monitoraggio in tempo reale',
      'Incentivi e detrazioni fiscali',
      'Manutenzione programmata'
    ],
    slug: 'fotovoltaico'
  },
  {
    id: 'elettrico',
    name: 'Impianti Elettrici',
    description: 'Installazione, riqualificazione e domotica. Sicurezza e comfort per la tua casa o azienda.',
    icon: '⚡',
    color: 'orange',
    features: [
      'Impianti civili e industriali',
      'Domotica e automazione',
      'Riqualificazione energetica',
      'Quadri elettrici certificati',
      'Manutenzione e assistenza h24'
    ],
    slug: 'elettrico'
  },
  {
    id: 'termico',
    name: 'Termico & Climatizzazione',
    description: 'Pompe di calore, caldaie e climatizzatori. Comfort tutto l\'anno con efficienza energetica.',
    icon: '🔥',
    color: 'red',
    features: [
      'Pompe di calore aria-acqua',
      'Sistemi radianti a pavimento',
      'Climatizzatori inverter',
      'Solare termico integrato',
      'Manutenzione caldaie certificate'
    ],
    slug: 'termico'
  },
  {
    id: 'idrico',
    name: 'Idrosanitario',
    description: 'Progettazione e installazione impianti idrici completi. Qualità e affidabilità garantite.',
    icon: '💧',
    color: 'blue',
    features: [
      'Progettazione impianti completi',
      'Recupero acque piovane',
      'Sistemi di filtrazione',
      'Rilevazione perdite',
      'Pronto intervento 24/7'
    ],
    slug: 'idrico'
  }
];

export const STATS: CounterStat[] = [
  {
    label: 'Progetti Realizzati',
    value: 150,
    suffix: '+'
  },
  {
    label: 'anni di esperienza',
    value: 15,
    suffix: ''
  },
  {
    label: 'Clienti Soddisfatti',
    value: 98,
    suffix: '%'
  },
  {
    label: 'Tempo Medio Preventivo',
    value: 24,
    suffix: 'h'
  }
];

export const NAV_LINKS = [
  { label: 'Servizi', href: '/servizi' },
  { label: 'Progetti', href: '/progetti' },
  { label: 'Chi Siamo', href: '/chi-siamo' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contatti', href: '/contatti' }
];
