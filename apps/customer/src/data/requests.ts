import type { RequestRecord } from '../types';

export function daysAgoIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(11, 30, 0, 0);
  return date.toISOString();
}

export function createSeedRequests(): RequestRecord[] {
  return [
    {
      id: 'DS-260612-4821',
      kind: 'medicine',
      pharmacyId: 'sunrise',
      createdAt: daysAgoIso(1),
      response: 'pending',
      stage: 'none',
      items: [
        {
          id: 'seed-item-1',
          name: 'Paracetamol',
          strength: '500 mg',
          unitKey: 'unitStrip',
          quantity: 2,
          medicineId: 'paracetamol-500',
          packKey: 'packTablets10',
        },
        {
          id: 'seed-item-2',
          name: 'Cetirizine',
          strength: '10 mg',
          unitKey: 'unitStrip',
          quantity: 1,
          medicineId: 'cetirizine-10',
          packKey: 'packTablets10',
        },
      ],
      note: 'Demo request — 500 mg tablets',
    },
    {
      id: 'DS-260610-1937',
      kind: 'prescription',
      pharmacyId: 'sunrise',
      createdAt: daysAgoIso(3),
      response: 'tomorrow',
      stage: 'none',
      items: [],
      sampleImage: 'images/sample-rx-1.jpg',
      note: 'Sample image only — demo request',
    },
    {
      id: 'DS-260605-7702',
      kind: 'medicine',
      pharmacyId: 'sunrise',
      createdAt: daysAgoIso(8),
      response: 'unavailable',
      stage: 'none',
      items: [
        {
          id: 'seed-item-3',
          name: 'Cough Syrup',
          strength: '100 ml',
          unitKey: 'unitBottle',
          quantity: 1,
          medicineId: 'cough-syrup',
          packKey: 'packBottle100',
        },
      ],
    },
    {
      id: 'DS-260528-3310',
      kind: 'medicine',
      pharmacyId: 'sunrise',
      createdAt: daysAgoIso(14),
      response: 'available',
      stage: 'collected',
      paymentDone: true,
      pickupCode: 'DEMO-3310',
      items: [
        {
          id: 'seed-item-4',
          name: 'ORS Powder',
          strength: 'Electrolyte mix',
          unitKey: 'unitSachet',
          quantity: 2,
          medicineId: 'ors-powder',
          packKey: 'packSachets10',
          demoPrice: 18,
        },
      ],
      note: 'Pre-collected demo request — review enabled',
    },
  ];
}

export function generateDemoRequestId(): string {
  const now = new Date();
  const year = String(now.getFullYear()).slice(2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  let suffix = '';
  for (let i = 0; i < 4; i += 1) {
    suffix += String(Math.floor(Math.random() * 10));
  }
  return `DS-${year}${month}${day}-${suffix}`;
}

export function generatePickupCode(id: string): string {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) % 9000;
  }
  return `PICK-${String(1000 + Math.abs(hash)).slice(-4)}`;
}
