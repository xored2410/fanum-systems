export const NOTE = 'Dostupnost pojedinih usluga zavisi od marke, modela, godišta vozila, vrste upravljačke jedinice i mogućnosti korišćene opreme.';
export const NAV = [['/', 'Početna'], ['/usluge', 'Usluge'], ['/o-nama', 'O nama'], ['/kontakt', 'Kontakt']] as const;
export const IC: Record<string, string> = {
  d: '<path d="M3 13h4l2-6 4 12 2-6h6"/>',
  e: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  s: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
};
export const DIVISIONS = [
  { slug: 'dijagnostika', icon: 'd', img: 'hero', alt: 'Vozilo povezano sa dijagnostičkim sistemom, ilustracija', title: 'Automobilska dijagnostika i softver',
    text: 'Precizna dijagnostika elektronskih sistema vozila, analiza grešaka, praćenje parametara, kodiranje, adaptacije i podržana softverska ažuriranja.',
    items: ['Dijagnostika svih dostupnih sistema', 'Analiza i interpretacija grešaka', 'Analiza parametara uživo', 'Aktivacioni testovi', 'Servisne funkcije', 'Adaptacije i kodiranje', 'Softverska ažuriranja', 'Dijagnostički izveštaji'] },
  { slug: 'elektronika', icon: 'e', img: 'ecu', alt: 'Elektronska upravljačka jedinica sa pinovima, ilustracija', title: 'Automobilska elektronika i programiranje',
    text: 'Rad sa elektronskim upravljačkim jedinicama i automobilskim elektronskim sistemima, uz fokus na dijagnostiku, programiranje i popravku.',
    items: ['Dijagnostika ECU jedinica', 'Programiranje upravljačkih jedinica', 'ECU kloniranje, gde je podržano', 'EEPROM i Flash programiranje', 'Dijagnostika instrument tabli', 'Popravka elektronskih modula', 'Konfiguracija zamenskih modula', 'Popravka elektronskih ploča', 'Dijagnostika CAN/LIN komunikacije'] },
  { slug: 'softver', icon: 's', img: 'dashboard', alt: 'Softverska kontrolna tabla sa podacima, ilustracija', title: 'Softverska i tehnička rešenja',
    text: 'Tehnička i softverska podrška za autoservise i profesionalce iz automobilske industrije.',
    items: ['Instalacija dijagnostičkog softvera', 'Konfiguracija dijagnostičkih sistema', 'Podešavanje dijagnostičke opreme', 'Priprema računara za dijagnostiku', 'Tehnička softverska podrška', 'Razvoj prilagođenog softvera', 'Digitalna servisna evidencija', 'Softverska rešenja za autoservise'] },
];
export const FUTURE = [
  ['Napredno ECU programiranje', 'ecu', 'Matična ploča upravljačke jedinice'],
  ['CAN Bus dijagnostika', 'canbus', 'Šema CAN magistrale sa modulima'],
  ['ECU kalibracija i remap', 'workstation', 'Radna stanica sa grafikonima'],
  ['Električne šeme i tehnička dokumentacija', 'wiring', 'Električna šema vozila'],
  ['ADAS sistemi', 'workshop', 'Vozilo u radionici sa dijagnostičkom opremom'],
  ['Napredna automobilska elektronika', 'pcb', 'Štampana ploča sa komponentama'],
] as const;
