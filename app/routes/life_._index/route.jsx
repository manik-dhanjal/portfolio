import { baseMeta } from '~/utils/meta';

export function meta() {
  return baseMeta({
    title: 'Life',
    description:
      'Life outside work: bike rides, trips, the things I tinker with, and everything in between.',
  });
}

export { Life as default } from './life';
