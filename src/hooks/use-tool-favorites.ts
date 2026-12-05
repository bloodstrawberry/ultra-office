'use client';

import { useMemo, useSyncExternalStore } from 'react';

import { paths } from 'src/routes/paths';

const STORAGE_KEY = 'ultra-office:tool-favorites';
const CHANGE_EVENT = 'ultra-office:tool-favorites-change';
const EMPTY_SNAPSHOT = '[]';

const movedToolPaths = new Map([
  [paths.mathProof.problemLab, paths.mathChallenges.root],
  [paths.mathProof.hadwigerNelson, paths.mathChallenges.problem('hadwiger-nelson')],
  [paths.mathProof.fourColor, paths.mathProof.provedTheorem('four-color-theorem')],
]);

function resolveFavoritePath(path: string) {
  return movedToolPaths.get(path) ?? path;
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
}

function getServerSnapshot() {
  return EMPTY_SNAPSHOT;
}

function parseFavorites(snapshot: string): string[] {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (!Array.isArray(value)) return [];
    const validPaths = value.filter((item): item is string => typeof item === 'string');
    return Array.from(new Set(validPaths.map(resolveFavoritePath)));
  } catch {
    return [];
  }
}

export function useToolFavorites() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const favorites = useMemo(() => parseFavorites(snapshot), [snapshot]);

  const toggleFavorite = (path: string) => {
    const current = parseFavorites(getSnapshot());
    const favoritePath = resolveFavoritePath(path);
    const next = current.includes(favoritePath)
      ? current.filter((item) => item !== favoritePath)
      : [...current, favoritePath];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return { favorites, toggleFavorite };
}
