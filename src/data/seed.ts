import type {
  ComplexityMasteryPoint,
  HunterStats,
  IngestedFile,
  LeaderboardEntry,
  MutationOperator,
  Repository,
} from '@/types';

export const currentHunter: HunterStats = {
  username: 'Deep_Scanner',
  rank: 42,
  accuracy: 92.4,
  avgSpeedSeconds: 44.1,
  totalSolves: 842,
  topPercentile: 12,
  bugPoints: 14800,
  streakDays: 12,
};

export const hallOfFame: LeaderboardEntry[] = [
  {
    rank: 1,
    username: 'Xenon_Hunter',
    accuracy: 99.2,
    avgSpeedSeconds: 12.5,
    totalBugsFound: 45921,
    points: 2854120,
    badge: 'GOD-TIER COMPLEXITY',
    avatarSeed: 'xenon',
  },
  {
    rank: 2,
    username: 'NullPointer_Ex',
    accuracy: 99.9,
    avgSpeedSeconds: 18.2,
    totalBugsFound: 32104,
    points: 2412890,
    badge: 'MOST ACCURATE',
    avatarSeed: 'nullpointer',
  },
  {
    rank: 3,
    username: 'FastByte_',
    accuracy: 94.5,
    avgSpeedSeconds: 2.1,
    totalBugsFound: 88231,
    points: 2301550,
    badge: 'SPEED DEMON',
    avatarSeed: 'fastbyte',
  },
];

export const leaderboard: LeaderboardEntry[] = [
  ...hallOfFame,
  {
    rank: 4,
    username: 'Buffer_Ghost',
    accuracy: 97.1,
    avgSpeedSeconds: 15.8,
    totalBugsFound: 29443,
    points: 1992100,
    avatarSeed: 'bufferghost',
  },
  {
    rank: 5,
    username: 'Array_Bound',
    accuracy: 98.4,
    avgSpeedSeconds: 24.2,
    totalBugsFound: 12502,
    points: 1550400,
    avatarSeed: 'arraybound',
  },
  {
    rank: 6,
    username: 'Stack_Trace',
    accuracy: 91.8,
    avgSpeedSeconds: 19.4,
    totalBugsFound: 21330,
    points: 1402870,
    avatarSeed: 'stacktrace',
  },
  {
    rank: 7,
    username: 'Race_Condition',
    accuracy: 88.6,
    avgSpeedSeconds: 31.0,
    totalBugsFound: 18004,
    points: 1198650,
    avatarSeed: 'racecondition',
  },
  {
    rank: 8,
    username: 'Heap_Spray',
    accuracy: 93.3,
    avgSpeedSeconds: 27.6,
    totalBugsFound: 15992,
    points: 1090430,
    avatarSeed: 'heapspray',
  },
];

export const repositories: Repository[] = [
  {
    id: 'nucleus-core',
    name: 'nucleus-core',
    version: 'v4.2.1-stable',
    status: 'SYNCED',
    ingestPercent: 100,
    bugsFound: 0,
    risksDetected: 0,
  },
  {
    id: 'alpha-payment-gw',
    name: 'alpha-payment-gw',
    version: 'main',
    status: 'INGESTING',
    ingestPercent: 64,
    bugsFound: 0,
    risksDetected: 3,
  },
  {
    id: 'legacy-auth-service',
    name: 'legacy-auth-service',
    version: 'v1.0-deprecated',
    status: 'IDLE',
    ingestPercent: 100,
    bugsFound: 0,
    risksDetected: 0,
  },
];

export const complexityMastery: ComplexityMasteryPoint[] = [
  { label: 'LOW', value: 95 },
  { label: 'MED', value: 80 },
  { label: 'HIGH', value: 65 },
  { label: 'CRIT', value: 45 },
  { label: 'AI-EXT', value: 30 },
];

export const mutationOperators: MutationOperator[] = [
  {
    id: 'boundary-flip',
    name: 'Boundary Flips',
    description: 'e.g., < to <= conversion',
    category: 'Logic & Comparison',
    enabledByDefault: true,
  },
  {
    id: 'negation-inversion',
    name: 'Negation Inversion',
    description: 'Inverts ! conditions',
    category: 'Logic & Comparison',
    enabledByDefault: true,
  },
  {
    id: 'null-check-removal',
    name: 'Null Check Removal',
    description: 'Deletes safety null checks',
    category: 'Control Flow',
    enabledByDefault: false,
  },
  {
    id: 'void-call-removal',
    name: 'Void Method Call Removal',
    description: 'Strips side-effect calls',
    category: 'Control Flow',
    enabledByDefault: true,
  },
  {
    id: 'constructor-swap',
    name: 'Constructor Swapping',
    description: 'Changes object init flow',
    category: 'Object Oriented',
    enabledByDefault: false,
  },
];

export const ingestedFiles: IngestedFile[] = [
  { filename: 'AuthService.java', astNodes: 1240, mutationSites: 42, status: 'READY' },
  { filename: 'DataValidator.java', astNodes: 856, mutationSites: 18, status: 'PENDING' },
  { filename: 'PaymentProcessor.java', astNodes: 3102, mutationSites: 156, status: 'READY' },
  { filename: 'UserSchema.java', astNodes: 412, mutationSites: 4, status: 'READY' },
  { filename: 'LegacyLogger.java', astNodes: 2400, mutationSites: 0, status: 'EXCLUDED' },
];
