import type { EpisodeData } from '../types/game';
import { SEASON1_EPISODES } from './season1';
import { SEASON2_EPISODES } from './season2';
import { SEASON3_EPISODES } from './season3';
import { SEASON4_EPISODES } from './season4';

export const ALL_EPISODES: EpisodeData[] = [
  ...SEASON1_EPISODES,
  ...SEASON2_EPISODES,
  ...SEASON3_EPISODES,
  ...SEASON4_EPISODES,
];

export function getAnyEpisodeById(id: number): EpisodeData | undefined {
  return ALL_EPISODES.find((ep) => ep.id === id);
}
