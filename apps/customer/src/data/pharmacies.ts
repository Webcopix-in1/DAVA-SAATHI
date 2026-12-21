import type { Pharmacy } from '../types';

export const pharmacies: Pharmacy[] = [
  {
    id: 'sunrise',
    qrSlug: 'sunrise',
    name: 'Sunrise Medicals',
    address: 'Shop 4, Hill Road, Bandra West, Mumbai 400050',
    area: 'Bandra West',
    distanceKm: 0,
    phone: '+91 98200 41001',
    image: 'images/pharmacy-1.jpg',
    hours: { open: '06:30', close: '23:00' },
    owner: { name: 'Rakesh Sharma', roleKey: 'ownerRolePharmacist', photo: 'images/owner-1.jpg' },
  },
  {
    id: 'greenleaf',
    qrSlug: 'greenleaf',
    name: 'GreenLeaf Pharmacy',
    address: '12, Linking Road, Khar West, Mumbai 400052',
    area: 'Khar West',
    distanceKm: 1.1,
    phone: '+91 98200 41002',
    image: 'images/pharmacy-2.jpg',
    hours: { open: '00:00', close: '23:59' },
    owner: { name: 'Neha Kulkarni', roleKey: 'ownerRolePharmacist', photo: 'images/owner-2.jpg' },
  },
  {
    id: 'citycare',
    qrSlug: 'citycare',
    name: 'CityCare Chemist',
    address: '88, SV Road, Santacruz West, Mumbai 400054',
    area: 'Santacruz West',
    distanceKm: 1.8,
    phone: '+91 98200 41003',
    image: 'images/pharmacy-3.jpg',
    hours: { open: '00:00', close: '23:59' },
    owner: { name: 'Imran Shaikh', roleKey: 'ownerRoleManager' },
  },
  {
    id: 'wellbeing',
    qrSlug: 'wellbeing',
    name: 'Wellbeing Drugstore',
    address: '3, Khar Danda Road, Khar West, Mumbai 400052',
    area: 'Khar Danda',
    distanceKm: 2.3,
    phone: '+91 98200 41004',
    image: 'images/pharmacy-4.jpg',
    hours: { open: '09:00', close: '20:00' },
    owner: { name: 'Farhan Qureshi', roleKey: 'ownerRoleManager' },
  },
  {
    id: 'aaram',
    qrSlug: 'aaram',
    name: 'Aaram Pharmacy',
    address: 'Near MIG Club, Bandra East, Mumbai 400051',
    area: 'Bandra East',
    distanceKm: 2.6,
    phone: '+91 98200 41005',
    image: 'images/pharmacy-5.jpg',
    hours: { open: '08:00', close: '22:30' },
    owner: { name: 'Sunita Desai', roleKey: 'ownerRolePharmacist', photo: 'images/owner-3.jpg' },
  },
];

export const DEFAULT_PHARMACY_ID = 'sunrise';

export function findPharmacy(id: string | null | undefined): Pharmacy | undefined {
  return pharmacies.find((pharmacy) => pharmacy.id === id || pharmacy.qrSlug === id);
}

export function getQrPharmacy(): Pharmacy {
  if (typeof window === 'undefined') return pharmacies[0];
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('pharmacy');
  return findPharmacy(fromQuery) ?? (pharmacies.find((p) => p.id === DEFAULT_PHARMACY_ID) as Pharmacy);
}

export function getNearbyPharmacies(qrPharmacyId: string): Pharmacy[] {
  return pharmacies
    .filter((pharmacy) => pharmacy.id !== qrPharmacyId)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
