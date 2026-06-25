import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { currentHunter } from '@/data/seed';
import type { HunterStats } from '@/types';

interface SolvedRecord {
  challengeId: string;
  solvedAt: string; // ISO timestamp
  pointsAwarded: number;
  usedHint: boolean;
  attempts: number;
}

interface SessionState {
  stats: HunterStats;
  solvedHistory: SolvedRecord[];
  dailyReviewsCompleted: number;
  dailyReviewGoal: number;
}

interface SessionContextValue extends SessionState {
  recordSolve: (record: SolvedRecord) => void;
  resetProgress: () => void;
}

const DEFAULT_STATE: SessionState = {
  stats: currentHunter,
  solvedHistory: [],
  dailyReviewsCompleted: 4,
  dailyReviewGoal: 5,
};

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<SessionState>('bughunt:session', DEFAULT_STATE);

  const recordSolve = (record: SolvedRecord) => {
    setState((prev) => {
      const nextSolves = prev.stats.totalSolves + 1;
      const nextStreak = prev.stats.streakDays; // streak logic kept simple for the demo
      const nextReviews = Math.min(prev.dailyReviewGoal, prev.dailyReviewsCompleted + 1);
      return {
        ...prev,
        stats: {
          ...prev.stats,
          totalSolves: nextSolves,
          bugPoints: prev.stats.bugPoints + record.pointsAwarded,
          streakDays: nextStreak,
        },
        dailyReviewsCompleted: nextReviews,
        solvedHistory: [...prev.solvedHistory, record].slice(-100),
      };
    });
  };

  const resetProgress = () => setState(DEFAULT_STATE);

  const value = useMemo<SessionContextValue>(
    () => ({ ...state, recordSolve, resetProgress }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within a SessionProvider');
  return ctx;
}
