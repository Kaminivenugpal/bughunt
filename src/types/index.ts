/**
 * Domain types for BugHunt.
 *
 * The app trains engineers to spot injected vulnerabilities ("mutations")
 * in real code. Every challenge has an original, correct source and a
 * mutated version with exactly one bug. The hunter's job is to find the
 * mutated line.
 */

export type ChallengeCategory = 'LOGIC' | 'SECURITY' | 'CONCURRENCY' | 'MEMORY' | 'DATA';

export type ChallengeDifficulty = 'LOW' | 'MED' | 'HIGH' | 'CRIT' | 'AI-EXT';

export type MutationOperatorId =
  | 'boundary-flip'
  | 'negation-inversion'
  | 'null-check-removal'
  | 'void-call-removal'
  | 'constructor-swap'
  | 'operator-swap';

export interface CodeLine {
  /** 1-indexed line number, matching the editor gutter */
  number: number;
  /** Raw source text for this line (no leading indentation markup) */
  content: string;
  /** Indentation level, in 4-space units, for rendering */
  indent: number;
  /** Whether this line can be selected as the answer */
  selectable: boolean;
  /** Render as a muted comment line */
  isComment?: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  filePath: string;
  language: 'java' | 'python' | 'typescript' | 'go';
  complexity: number; // cyclomatic complexity, 1-20
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  mutationOperator: MutationOperatorId;
  lines: CodeLine[];
  /** The line number that contains the injected bug */
  bugLineNumber: number;
  /** Shown to the user as a guiding question, not the answer */
  promptHint: string;
  /** Revealed only after a hint is requested */
  neuralHint: string;
  /** Original (correct) snippet for the selected line, for the diff view */
  originalSnippet: string;
  /** Mutated (buggy) snippet for the selected line, for the diff view */
  mutatedSnippet: string;
  /** Plain-language explanation shown after a correct answer */
  explanation: string;
  severity: 'Critical Vulnerability' | 'High Severity' | 'Moderate Risk' | 'Low Risk';
  /** Base points awarded for a correct, hint-free, first-try answer */
  basePoints: number;
}

export interface HunterStats {
  username: string;
  rank: number;
  accuracy: number; // percentage, 0-100
  avgSpeedSeconds: number;
  totalSolves: number;
  topPercentile: number; // e.g. 12 means "top 12%"
  bugPoints: number;
  streakDays: number;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  accuracy: number;
  avgSpeedSeconds: number;
  totalBugsFound: number;
  points: number;
  badge?: string;
  avatarSeed: string;
}

export interface Repository {
  id: string;
  name: string;
  version: string;
  status: 'SYNCED' | 'INGESTING' | 'IDLE';
  ingestPercent: number;
  bugsFound: number;
  risksDetected: number;
}

export interface MutationOperator {
  id: MutationOperatorId;
  name: string;
  description: string;
  category: 'Logic & Comparison' | 'Control Flow' | 'Object Oriented';
  enabledByDefault: boolean;
}

export interface IngestedFile {
  filename: string;
  astNodes: number;
  mutationSites: number;
  status: 'READY' | 'PENDING' | 'EXCLUDED';
}

export interface ComplexityMasteryPoint {
  label: ChallengeDifficulty;
  /** Hunter's mastery percentage at this complexity tier, 0-100 */
  value: number;
}

export type AttemptResult = 'correct' | 'incorrect' | 'pending';
