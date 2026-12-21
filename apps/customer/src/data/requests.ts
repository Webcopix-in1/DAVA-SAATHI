import type { RequestRecord } from '../types';

function daysAgo(days: number): string {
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
      createdAt: daysAgo(1),
      status: 'available',
      medicineName: 'Paracetamol 500 mg',
      quantity: 2,
      note: 'Prefer 500 mg tablets',
    },
    {
      id: 'DS-260610-1937',
      kind: 'prescription',
      pharmacyId: 'sunrise',
      createdAt: daysAgo(3),
      status: 'tomorrow',
      sampleImage: 'images/sample-rx-1.jpg',
      note: 'Sample image only — demo request',
    },
    {
      id: 'DS-260605-7702',
      kind: 'medicine',
      pharmacyId: 'sunrise',
      createdAt: daysAgo(8),
      status: 'unavailable',
      medicineName: 'Cetirizine 10 mg',
      quantity: 1,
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
