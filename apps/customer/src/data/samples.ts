import type { SampleImage } from '../types';

export const sampleImages: SampleImage[] = [
  {
    id: 'sample-1',
    src: 'images/sample-rx-1.jpg',
    labelKey: 'sample1',
  },
  {
    id: 'sample-2',
    src: 'images/sample-rx-2.jpg',
    labelKey: 'sample2',
  },
  {
    id: 'sample-3',
    src: 'images/sample-rx-3.jpg',
    labelKey: 'sample3',
  },
];

export function findSampleImage(src: string | undefined): SampleImage | undefined {
  if (!src) return undefined;
  return sampleImages.find((sample) => sample.src === src);
}
