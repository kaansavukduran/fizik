import type { EasterEggId, EpisodeCompletion, SaveState } from '../types/game';

const STORAGE_KEY = 'fizik_kaos_save_v1';

export const DEFAULT_SAVE: SaveState = {
  playerName: 'Efe',
  gameMode: 'story',
  freeStudyMode: false,
  completedEpisodes: {},
  easterEggsFound: [],
  soundEnabled: true,
  musicEnabled: true,
  canteenBuff: 'none',
};

export function loadSave(): SaveState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      completedEpisodes: parsed.completedEpisodes ?? {},
      easterEggsFound: Array.isArray(parsed.easterEggsFound) ? parsed.easterEggsFound : [],
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function writeSave(state: SaveState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function resetSave(): SaveState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return { ...DEFAULT_SAVE };
}

export function mergeEpisodeCompletion(
  state: SaveState,
  episodeId: number,
  completion: EpisodeCompletion
): SaveState {
  const prev = state.completedEpisodes[episodeId];
  const merged: EpisodeCompletion = prev
    ? {
        stars: (Math.max(prev.stars, completion.stars) as 1 | 2 | 3),
        bestScore: Math.max(prev.bestScore, completion.bestScore),
        maxScore: completion.maxScore,
        completedAt: completion.completedAt,
      }
    : completion;

  return {
    ...state,
    completedEpisodes: {
      ...state.completedEpisodes,
      [episodeId]: merged,
    },
  };
}

export function unlockEasterEggInState(state: SaveState, eggId: EasterEggId): {
  next: SaveState;
  isNew: boolean;
} {
  if (state.easterEggsFound.includes(eggId)) {
    return { next: state, isNew: false };
  }
  return {
    next: {
      ...state,
      easterEggsFound: [...state.easterEggsFound, eggId],
    },
    isNew: true,
  };
}
