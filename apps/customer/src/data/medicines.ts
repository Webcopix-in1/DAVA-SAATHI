import type { Medicine } from '../types';

export const medicines: Medicine[] = [
  { id: 'paracetamol-500', name: 'Paracetamol', strength: '500 mg', packKey: 'packTablets10' },
  { id: 'azithromycin-500', name: 'Azithromycin', strength: '500 mg', packKey: 'packTablets5' },
  { id: 'cetirizine-10', name: 'Cetirizine', strength: '10 mg', packKey: 'packTablets10' },
  { id: 'pantoprazole-40', name: 'Pantoprazole', strength: '40 mg', packKey: 'packTablets15' },
  { id: 'metformin-500', name: 'Metformin', strength: '500 mg', packKey: 'packTablets20' },
  { id: 'amoxicillin-500', name: 'Amoxicillin', strength: '500 mg', packKey: 'packCapsules10' },
  { id: 'ors-powder', name: 'ORS Powder', strength: 'Electrolyte mix', packKey: 'packSachets10' },
  { id: 'vitamin-d3', name: 'Vitamin D3', strength: '60,000 IU', packKey: 'packSachets4' },
  { id: 'ibuprofen-400', name: 'Ibuprofen', strength: '400 mg', packKey: 'packTablets10' },
  { id: 'omeprazole-20', name: 'Omeprazole', strength: '20 mg', packKey: 'packCapsules10' },
  { id: 'cough-syrup', name: 'Cough Syrup', strength: '100 ml', packKey: 'packBottle100' },
];

export function medicineLabel(medicine: Medicine): string {
  return `${medicine.name} ${medicine.strength}`;
}
