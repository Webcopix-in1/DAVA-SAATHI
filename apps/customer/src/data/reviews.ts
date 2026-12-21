import type { Review } from '../types';
import { daysAgoIso } from './requests';

/** Fictional demo reviews. None of these come from real customers or a real pharmacy. */
export const demoReviews: Review[] = [
  {
    id: 'demo-review-1',
    author: 'Priya S.',
    rating: 5,
    text: 'Dukaan se pickup aasan tha aur demo tracker mein har step clear dikha.',
    date: daysAgoIso(2),
    demo: true,
  },
  {
    id: 'demo-review-2',
    author: 'Rohit M.',
    rating: 4,
    text: 'Demo payment aur pickup code samajhna easy tha. Nakli data hai, phir bhi flow helpful laga.',
    date: daysAgoIso(4),
    demo: true,
  },
  {
    id: 'demo-review-3',
    author: 'Ayesha K.',
    rating: 5,
    text: 'Parcha ki sample photo ka preview saaf dikha. Asli parcha upload nahi hota, ye clearly likha hai.',
    date: daysAgoIso(7),
    demo: true,
  },
  {
    id: 'demo-review-4',
    author: 'Suresh P.',
    rating: 4,
    text: 'Dawa ke naam aur strength search karna simple tha. Prices sirf demo ke liye dikhte hain.',
    date: daysAgoIso(9),
    demo: true,
  },
  {
    id: 'demo-review-5',
    author: 'Meera J.',
    rating: 4,
    text: 'Menu mein saari settings ek jagah mil gayi. Undo wala option bhi achha laga.',
    date: daysAgoIso(12),
    demo: true,
  },
];

export function averageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}

export function sortReviews(reviews: Review[]): Review[] {
  return [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
