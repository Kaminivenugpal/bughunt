import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { HallOfFameCard } from '@/components/leaderboard/HallOfFameCard';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { PersonalRankBar } from '@/components/leaderboard/PersonalRankBar';
import { hallOfFame, leaderboard } from '@/data/seed';
import { useSession } from '@/context/SessionContext';
import clsx from '@/lib/clsx';

type ViewTab = 'global' | 'network';

export function LeaderboardPage() {
  const [tab, setTab] = useState<ViewTab>('global');
  const { stats } = useSession();
  const [xenon, nullPointer, fastByte] = hallOfFame;

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <div className="flex-1 px-4 md:px-gutter py-8 pb-4">
        <div className="max-w-container-max mx-auto space-y-stack-comfortable">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter">
            <div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                Cyber Elite Leaderboard
              </h1>
              <p className="text-on-surface-variant max-w-2xl mt-2">
                Engineers ranked by accuracy, velocity, and how much mutation complexity they can resolve.
              </p>
            </div>
            <div className="bg-surface-container p-1 rounded-lg flex border border-outline-variant self-start">
              {(['global', 'network'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={clsx(
                    'px-4 sm:px-6 py-2 rounded-lg transition-all font-label-sm text-label-sm',
                    tab === t ? 'bg-surface-variant text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {t === 'global' ? 'Global' : 'Personal Network'}
                </button>
              ))}
            </div>
          </div>

          {tab === 'network' ? (
            <div className="bg-surface-container border border-outline-variant rounded-lg p-12 text-center">
              <Icon name="group" className="text-on-surface-variant mb-3" size={36} />
              <p className="text-on-surface font-bold mb-1">No connections yet</p>
              <p className="text-on-surface-variant text-sm max-w-sm mx-auto">
                Invite teammates to compare accuracy and speed against people you actually work with.
              </p>
            </div>
          ) : (
            <>
              {/* Hall of Fame */}
              <section className="space-y-gutter">
                <div className="flex items-center gap-2">
                  <Icon name="stars" filled className="text-tertiary" />
                  <h2 className="font-headline-md text-headline-md">Hall of Fame</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                  <HallOfFameCard
                    entry={xenon}
                    icon="security"
                    badgeTone="tertiary"
                    primaryMetricLabel="Complexity"
                    primaryMetricValue="S-RANK"
                    secondaryMetricLabel="Time to Solve"
                    secondaryMetricValue="14m 22s"
                  />
                  <HallOfFameCard
                    entry={nullPointer}
                    icon="bug_report"
                    badgeTone="primary"
                    primaryMetricLabel="Accuracy"
                    primaryMetricValue={`${nullPointer.accuracy}%`}
                    secondaryMetricLabel="Total Points"
                    secondaryMetricValue="1.2M"
                  />
                  <HallOfFameCard
                    entry={fastByte}
                    icon="bolt"
                    badgeTone="secondary"
                    primaryMetricLabel="Avg Speed"
                    primaryMetricValue={`${fastByte.avgSpeedSeconds}s / bug`}
                    secondaryMetricLabel="Solves Today"
                    secondaryMetricValue="1,452"
                  />
                </div>
              </section>

              <LeaderboardTable entries={leaderboard} />
            </>
          )}
        </div>
      </div>

      <PersonalRankBar stats={stats} />
    </div>
  );
}
