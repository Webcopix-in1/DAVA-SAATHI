import type { FulfillmentStage, RequestItem, RequestRecord, ShopResponse } from '../types';
import type { TranslationKey } from '../i18n';
import { demoManualPrice, demoPrescriptionItems, findMedicine, formatRupees } from './medicines';

export function confirmItems(request: RequestRecord): RequestItem[] {
  if (request.kind === 'prescription') {
    if (request.items.length > 0 && request.items.every((item) => item.demoPrice !== undefined)) {
      return request.items;
    }
    return demoPrescriptionItems();
  }
  return request.items.map((item) => {
    if (item.medicineId) {
      const medicine = findMedicine(item.medicineId);
      if (medicine) {
        return {
          ...item,
          name: medicine.name,
          strength: medicine.strength,
          unitKey: medicine.unitKey,
          packKey: medicine.packKey,
          demoPrice: medicine.demoPrice,
        };
      }
    }
    return {
      ...item,
      demoPrice: demoManualPrice(item.name),
    };
  });
}

export function billLineTotal(item: RequestItem): number {
  return (item.demoPrice ?? 0) * item.quantity;
}

export function billTotal(items: RequestItem[]): number {
  return items.reduce((sum, item) => sum + billLineTotal(item), 0);
}

export function formatBillAmount(amount: number): string {
  return formatRupees(amount);
}

export function isFlowStopped(response: ShopResponse): boolean {
  return response === 'unavailable' || response === 'tomorrow';
}

export type TrackerStepState = 'done' | 'current' | 'pending' | 'stopped';

export interface TrackerState {
  currentIndex: number;
  states: TrackerStepState[];
  isComplete: boolean;
}

/**
 * Six-step pre-order tracker:
 * Request sent -> Shop confirmed -> Online payment -> Preparing -> Ready for pickup -> Collected
 */
export function getTrackerState(request: RequestRecord): TrackerState {
  const response = request.response;
  const stage: FulfillmentStage = request.stage;

  if (stage === 'collected') {
    return { currentIndex: 5, states: ['done', 'done', 'done', 'done', 'done', 'done'], isComplete: true };
  }
  if (stage === 'ready') {
    return { currentIndex: 4, states: ['done', 'done', 'done', 'done', 'current', 'pending'], isComplete: false };
  }
  if (stage === 'preparing' && request.paymentDone) {
    return { currentIndex: 3, states: ['done', 'done', 'done', 'current', 'pending', 'pending'], isComplete: false };
  }
  if (response === 'pending') {
    return { currentIndex: 1, states: ['done', 'current', 'pending', 'pending', 'pending', 'pending'], isComplete: false };
  }
  if (response === 'unavailable' || response === 'tomorrow') {
    return { currentIndex: 1, states: ['done', 'stopped', 'pending', 'pending', 'pending', 'pending'], isComplete: false };
  }
  return { currentIndex: 2, states: ['done', 'done', 'current', 'pending', 'pending', 'pending'], isComplete: false };
}

export function requestProgressKey(request: RequestRecord): TranslationKey {
  const stage = request.stage;
  if (stage === 'collected') return 'statusCollected';
  if (stage === 'ready') return 'statusReady';
  if (stage === 'preparing' && request.paymentDone) return 'statusPreparing';
  switch (request.response) {
    case 'available':
      return 'statusAvailable';
    case 'unavailable':
      return 'statusUnavailable';
    case 'tomorrow':
      return 'statusTomorrow';
    default:
      return 'statusPending';
  }
}

export function requestProgressTone(request: RequestRecord): 'open' | 'available' | 'unavailable' | 'tomorrow' | 'pending' {
  const stage = request.stage;
  if (stage === 'collected' || stage === 'ready' || stage === 'preparing') return 'available';
  if (request.response === 'available') return 'available';
  if (request.response === 'unavailable') return 'unavailable';
  if (request.response === 'tomorrow') return 'tomorrow';
  return 'pending';
}
