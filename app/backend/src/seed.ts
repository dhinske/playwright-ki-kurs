export interface SeedUser {
  email: string;
  password: string;
  name: string;
  locked: boolean;
}

export interface SeedProduct {
  name: string;
  description: string;
  category: string;
  priceCents: number;
  stock: number;
  icon: string;
}

export const seedUsers: SeedUser[] = [
  { email: 'kunde@testshop.de', password: 'Test1234!', name: 'Kim Kunde', locked: false },
  { email: 'gesperrt@testshop.de', password: 'Test1234!', name: 'Gerd Gesperrt', locked: true },
];

export const seedProducts: SeedProduct[] = [
  {
    name: 'Kabellose Kopfhörer',
    description: 'Over-Ear-Kopfhörer mit Geräuschunterdrückung und 30 Stunden Akkulaufzeit.',
    category: 'Elektronik',
    priceCents: 7999,
    stock: 25,
    icon: '🎧',
  },
  {
    name: 'USB-C-Ladegerät 65 W',
    description: 'Kompaktes Netzteil für Laptop, Tablet und Smartphone.',
    category: 'Elektronik',
    priceCents: 2999,
    stock: 40,
    icon: '🔌',
  },
  {
    name: 'Mechanische Tastatur',
    description: 'Tastatur mit deutschem Layout und leisen Schaltern.',
    category: 'Elektronik',
    priceCents: 8999,
    stock: 12,
    icon: '⌨️',
  },
  {
    name: 'Smartwatch Sport',
    description: 'Wasserdichte Smartwatch mit GPS und Pulsmessung.',
    category: 'Elektronik',
    priceCents: 14999,
    stock: 0,
    icon: '⌚',
  },
  {
    name: 'Webcam Full HD',
    description: 'Webcam mit 1080p und eingebautem Mikrofon.',
    category: 'Elektronik',
    priceCents: 4499,
    stock: 18,
    icon: '📷',
  },
  {
    name: 'Testen mit Playwright',
    description: 'Praxisbuch zur Testautomatisierung im Web.',
    category: 'Bücher',
    priceCents: 3490,
    stock: 30,
    icon: '📘',
  },
  {
    name: 'TypeScript kompakt',
    description: 'Die wichtigsten Sprachmittel auf 200 Seiten.',
    category: 'Bücher',
    priceCents: 2490,
    stock: 22,
    icon: '📗',
  },
  {
    name: 'Clean Code für Tester',
    description: 'Wartbarer Testcode in der Praxis.',
    category: 'Bücher',
    priceCents: 2990,
    stock: 15,
    icon: '📙',
  },
  {
    name: 'Agiles Testen',
    description: 'Qualität im Team sichern, vom Sprint bis zum Release.',
    category: 'Bücher',
    priceCents: 3990,
    stock: 8,
    icon: '📕',
  },
  {
    name: 'Kaffeemühle',
    description: 'Elektrische Kaffeemühle mit Kegelmahlwerk.',
    category: 'Haushalt',
    priceCents: 5999,
    stock: 10,
    icon: '☕',
  },
  {
    name: 'Wasserkocher Edelstahl',
    description: '1,7 Liter, mit Temperaturwahl.',
    category: 'Haushalt',
    priceCents: 3999,
    stock: 20,
    icon: '🫖',
  },
  {
    name: 'Schneidebrett Bambus',
    description: 'Robustes Schneidebrett mit Saftrille.',
    category: 'Haushalt',
    priceCents: 1999,
    stock: 50,
    icon: '🔪',
  },
  {
    name: 'Yogamatte',
    description: 'Rutschfeste Matte, 6 mm stark.',
    category: 'Sport',
    priceCents: 2499,
    stock: 35,
    icon: '🧘',
  },
  {
    name: 'Laufschuhe Trail',
    description: 'Leichte Laufschuhe mit grobem Profil.',
    category: 'Sport',
    priceCents: 11999,
    stock: 9,
    icon: '👟',
  },
  {
    name: 'Trinkflasche 1 l',
    description: 'Isolierte Flasche, hält 24 Stunden kalt.',
    category: 'Sport',
    priceCents: 1999,
    stock: 60,
    icon: '🥤',
  },
  {
    name: 'Springseil',
    description: 'Verstellbares Springseil mit Kugellager.',
    category: 'Sport',
    priceCents: 999,
    stock: 45,
    icon: '🪢',
  },
];

export const coupons: Record<string, number> = {
  SPAR10: 10,
};
