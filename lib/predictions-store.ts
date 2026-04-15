import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'wc2026-group-predictions';

export type MatchScore = { home: number | null; away: number | null };
export type GroupPredictions = Record<string, MatchScore>;

function readStorage(): GroupPredictions {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as GroupPredictions) : {};
  } catch {
    return {};
  }
}

function writeStorage(data: GroupPredictions): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silently fail (e.g. private mode quota exceeded)
  }
}

export function usePredictions() {
  const [predictions, setPredictions] = useState<GroupPredictions>({});

  // Hydrate from localStorage after mount (avoid SSR mismatch)
  useEffect(() => {
    setPredictions(readStorage());
  }, []);

  const setScore = useCallback(
    (matchId: string, side: 'home' | 'away', value: number | null) => {
      setPredictions((prev) => {
        const next: GroupPredictions = {
          ...prev,
          [matchId]: {
            home: prev[matchId]?.home ?? null,
            away: prev[matchId]?.away ?? null,
            [side]: value,
          },
        };
        writeStorage(next);
        return next;
      });
    },
    []
  );

  return { predictions, setScore };
}
