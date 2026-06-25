import { useEffect, useMemo, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { CodeEditor } from '@/components/training/CodeEditor';
import { DiffView } from '@/components/training/DiffView';
import { AiHintPopover } from '@/components/training/AiHintPopover';
import { ExplanationCard } from '@/components/training/ExplanationCard';
import { ChallengeMetaPanel } from '@/components/training/ChallengeMetaPanel';
import { challenges, getRandomChallenge } from '@/data/challenges';
import { useSession } from '@/context/SessionContext';
import type { Challenge } from '@/types';
import clsx from '@/lib/clsx';

type HuntPhase = 'selecting' | 'wrong' | 'solved';

export function TrainingPage() {
  const { recordSolve } = useSession();

  const [challenge, setChallenge] = useState<Challenge>(challenges[0]);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [phase, setPhase] = useState<HuntPhase>('selecting');
  const [hintOpen, setHintOpen] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [pointsAwarded, setPointsAwarded] = useState(0);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (phase !== 'wrong') return;
    const t = setTimeout(() => setPhase('selecting'), 600);
    return () => clearTimeout(t);
  }, [phase]);

  const selectionLabel = useMemo(() => {
    if (phase === 'solved') return 'Vulnerability confirmed: logic flaw detected.';
    if (selectedLine !== null) return `Line ${selectedLine} selected. Ready for analysis.`;
    return 'Select the line containing the mutation…';
  }, [phase, selectedLine]);

  function handleSelectLine(lineNumber: number) {
    if (phase === 'solved') return;
    setSelectedLine(lineNumber);
  }

  function handleSubmit() {
    if (selectedLine === null || phase === 'solved') return;
    setAttempts((a) => a + 1);

    if (selectedLine === challenge.bugLineNumber) {
      const elapsedSeconds = (Date.now() - startedAt) / 1000;
      const speedBonus = elapsedSeconds < 20 ? 1.15 : 1;
      const hintPenalty = hintUsed ? 0.7 : 1;
      const firstTryBonus = attempts === 0 ? 1 : 0.85;
      const awarded = Math.round(challenge.basePoints * speedBonus * hintPenalty * firstTryBonus);

      setPointsAwarded(awarded);
      setPhase('solved');
      recordSolve({
        challengeId: challenge.id,
        solvedAt: new Date().toISOString(),
        pointsAwarded: awarded,
        usedHint: hintUsed,
        attempts: attempts + 1,
      });
    } else {
      setShake(true);
      setPhase('wrong');
      setTimeout(() => setShake(false), 500);
    }
  }

  function handleNextChallenge() {
    const next = getRandomChallenge(challenge.id);
    setChallenge(next);
    setSelectedLine(null);
    setPhase('selecting');
    setHintOpen(false);
    setHintUsed(false);
    setAttempts(0);
    setStartedAt(Date.now());
    setPointsAwarded(0);
  }

  const submitEnabled = selectedLine !== null && phase !== 'solved';

  return (
    <div className="px-4 md:px-6 py-6 flex flex-col gap-6 max-w-[1400px] mx-auto">
      {/* Mobile-only metadata, shown above the editor since the sidebar metadata panel is desktop-only */}
      <div className="md:hidden">
        <ChallengeMetaPanel challenge={challenge} />
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          {/* Editor Container */}
          <div className="bg-surface-container-low border border-outline-variant flex flex-col relative rounded-lg overflow-hidden">
            {/* Editor Header/Tabs */}
            <div className="flex items-center bg-surface-container px-2 border-b border-outline-variant h-10">
              <div className="flex items-center gap-2 px-4 py-2 bg-background border-t-2 border-primary text-primary">
                <Icon name="code" size={16} />
                <span className="font-code-block text-[12px] truncate max-w-[140px] sm:max-w-none">
                  {challenge.filePath.split('/').pop()}
                </span>
              </div>
              <div className="flex-1" />
              <div className="hidden sm:flex gap-4 pr-4">
                <span className="font-code-block text-[11px] text-outline uppercase tracking-tighter">
                  Line: <span>{selectedLine ?? '--'}</span>
                </span>
                <span className="font-code-block text-[11px] text-outline uppercase tracking-tighter">
                  Encoding: UTF-8
                </span>
              </div>
            </div>

            {/* Code Content */}
            <div className="flex-1 overflow-y-auto font-code-block text-code-block relative min-h-[360px]">
              {phase === 'solved' ? (
                <DiffView challenge={challenge} />
              ) : (
                <CodeEditor challenge={challenge} selectedLine={selectedLine} onSelectLine={handleSelectLine} />
              )}
            </div>

            {/* Editor Controls */}
            <div className="p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-outline-variant bg-surface-container">
              <div className="flex items-center gap-3 min-w-0">
                <Button variant="outline" size="sm" onClick={() => setHintOpen((o) => !o)} className="shrink-0">
                  <Icon name="lightbulb" size={16} />
                  AI Hint
                </Button>
                <p
                  className={clsx(
                    'font-label-sm text-[11px] truncate',
                    phase === 'solved' ? 'text-primary' : 'text-outline-variant animate-pulse'
                  )}
                >
                  {selectionLabel}
                </p>
              </div>
              <Button
                disabled={!submitEnabled}
                onClick={handleSubmit}
                className={clsx(shake && 'animate-bounce')}
              >
                {phase === 'solved' ? 'Challenge Resolved' : 'Submit Finding'}
              </Button>
            </div>

            {hintOpen && (
              <AiHintPopover
                hint={challenge.neuralHint}
                onDismiss={() => {
                  setHintOpen(false);
                  setHintUsed(true);
                }}
              />
            )}

            <div
              className={clsx(
                'pointer-events-none absolute inset-0 bg-primary/5 transition-opacity duration-300',
                phase === 'solved' ? 'opacity-100 animate-flash-success' : 'opacity-0'
              )}
            />
          </div>

          {phase === 'solved' && (
            <ExplanationCard
              challenge={challenge}
              pointsAwarded={pointsAwarded}
              onNextChallenge={handleNextChallenge}
            />
          )}
        </div>

        {/* Desktop sidebar metadata */}
        <div className="hidden md:block w-72 shrink-0">
          <ChallengeMetaPanel challenge={challenge} />
          <button
            onClick={handleNextChallenge}
            className="w-full mt-4 bg-primary text-on-primary py-2.5 font-label-sm text-label-sm uppercase tracking-widest font-bold hover:brightness-110 active:scale-95 transition-all rounded shadow-ai-glow"
          >
            {phase === 'solved' ? 'New Hunt' : 'Skip Challenge'}
          </button>
        </div>
      </div>
    </div>
  );
}
