import type { Medicine, RequestItem, UnitKey } from '../types';
import type { TranslationKey } from '../i18n';

type Translate = (key: TranslationKey, vars?: Record<string, string | number>) => string;

export function quantityUnitLabel(quantity: number, unitKey: UnitKey, t: Translate): string {
  return quantity === 1 ? t(unitKey) : t(UNIT_PLURALS[unitKey] as TranslationKey);
}

export const UNIT_KEYS: UnitKey[] = [
  'unitTablet',
  'unitStrip',
  'unitPack',
  'unitBottle',
  'unitSachet',
];

export const UNIT_PLURALS: Record<UnitKey, string> = {
  unitTablet: 'unitTablets',
  unitStrip: 'unitStrips',
  unitPack: 'unitPacks',
  unitBottle: 'unitBottles',
  unitSachet: 'unitSachets',
};

export const medicines: Medicine[] = [
  {
    id: 'paracetamol-500',
    name: 'Paracetamol',
    strength: '500 mg',
    packKey: 'packTablets10',
    unitKey: 'unitStrip',
    demoPrice: 32,
  },
  {
    id: 'azithromycin-500',
    name: 'Azithromycin',
    strength: '500 mg',
    packKey: 'packTablets5',
    unitKey: 'unitStrip',
    demoPrice: 95,
  },
  {
    id: 'cetirizine-10',
    name: 'Cetirizine',
    strength: '10 mg',
    packKey: 'packTablets10',
    unitKey: 'unitStrip',
    demoPrice: 24,
  },
  {
    id: 'pantoprazole-40',
    name: 'Pantoprazole',
    strength: '40 mg',
    packKey: 'packTablets15',
    unitKey: 'unitStrip',
    demoPrice: 58,
  },
  {
    id: 'metformin-500',
    name: 'Metformin',
    strength: '500 mg',
    packKey: 'packTablets20',
    unitKey: 'unitStrip',
    demoPrice: 42,
  },
  {
    id: 'amoxicillin-500',
    name: 'Amoxicillin',
    strength: '500 mg',
    packKey: 'packCapsules10',
    unitKey: 'unitStrip',
    demoPrice: 88,
  },
  {
    id: 'ors-powder',
    name: 'ORS Powder',
    strength: 'Electrolyte mix',
    packKey: 'packSachets10',
    unitKey: 'unitSachet',
    demoPrice: 18,
  },
  {
    id: 'vitamin-d3',
    name: 'Vitamin D3',
    strength: '60,000 IU',
    packKey: 'packSachets4',
    unitKey: 'unitSachet',
    demoPrice: 120,
  },
  {
    id: 'ibuprofen-400',
    name: 'Ibuprofen',
    strength: '400 mg',
    packKey: 'packTablets10',
    unitKey: 'unitStrip',
    demoPrice: 28,
  },
  {
    id: 'omeprazole-20',
    name: 'Omeprazole',
    strength: '20 mg',
    packKey: 'packCapsules10',
    unitKey: 'unitStrip',
    demoPrice: 66,
  },
  {
    id: 'cough-syrup',
    name: 'Cough Syrup',
    strength: '100 ml',
    packKey: 'packBottle100',
    unitKey: 'unitBottle',
    demoPrice: 135,
  },
];

export function medicineLabel(medicine: Medicine): string {
  return `${medicine.name} ${medicine.strength}`;
}

export function findMedicine(id: string | undefined): Medicine | undefined {
  if (!id) return undefined;
  return medicines.find((medicine) => medicine.id === id);
}

export function formatRupees(amount: number): string {
  return `₹${Math.round(amount)}`;
}

function hashName(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 9973;
  }
  return Math.abs(hash);
}

/** Fictional demo price used only after the demo shop confirms an item typed manually. */
export function demoManualPrice(name: string): number {
  return 25 + (hashName(name.toLowerCase()) % 16) * 5;
}

/** Fictional demo items the demo shop attaches to an available prescription request. */
export function demoPrescriptionItems(): RequestItem[] {
  const picks: [string, number][] = [
    ['paracetamol-500', 1],
    ['cetirizine-10', 1],
    ['ors-powder', 1],
  ];
  const items: RequestItem[] = [];
  picks.forEach(([medicineId, quantity], index) => {
    const medicine = findMedicine(medicineId);
    if (!medicine) return;
    items.push({
      id: `rx-demo-${medicine.id}-${index}`,
      name: medicine.name,
      strength: medicine.strength,
      unitKey: medicine.unitKey,
      quantity,
      medicineId: medicine.id,
      packKey: medicine.packKey,
      demoPrice: medicine.demoPrice,
    });
  });
  return items;
}

export function isKnownUnit(value: string): value is UnitKey {
  return (UNIT_KEYS as string[]).includes(value);
}
