# BugHunt — AI-Augmented Vulnerability Training

BugHunt is a training simulator for spotting injected vulnerabilities ("mutations") in real code. Every challenge ships an original, correct method and a mutated version with exactly one bug; the hunter's job is to click the line that changed, get an AI hint if they're stuck, and read a plain-language explanation of why the bug matters once they're right.

Built as a portfolio-quality, fully responsive single-page app on top of the original Google Stitch concept screens (Training IDE, Leaderboard, Dashboard, Engineering Lab).

## Tech stack

- **React 18 + TypeScript** — component architecture, strict typing
- **Vite** — dev server and build tooling
- **React Router v6** — client-side routing across 4 pages
- **Tailwind CSS** — utility-first styling, fully driven by a custom design-token theme (colors, spacing, type scale) lifted directly from the source design
- **Material Symbols + JetBrains Mono / Geist** — icon font and type system
- **No backend required** — all data is seeded locally; session progress persists to `localStorage`

## Features

- 🐛 **Training IDE** — pick a line, submit a finding, get it wrong and the button shakes, get it right and the editor swaps into a real before/after diff view with a severity-tagged explanation card and a points payout (speed bonus, hint penalty, retry penalty all factored in)
- 💡 **AI Hint popover** — a dismissible "Neural Insight" hint per challenge; using it costs some points, mirroring real hint-economy game design
- 🏆 **Leaderboard** — Hall of Fame podium (top 3 with distinct badges) + a sortable-style ranked table with a sticky "your rank" bar pinned to the bottom, fully responsive (collapses to cards on mobile)
- 📊 **Stats dashboard** — streak, bug points, global rank, a daily-focus progress bar, a complexity-mastery bar chart, and live repository ingestion cards
- ⚙️ **Engineering Lab (Settings)** — connect a repo with real URL validation, toggle mutation operators on/off, browse an ingested-file table, watch simulated engine health bars
- 📱 **Fully responsive** — persistent sidebar on desktop, bottom tab bar on mobile, every table/grid/chart reflows down to a phone screen
- ♿ **Accessibility** — visible keyboard focus rings everywhere, `aria-pressed`/`aria-label` on the line-selection controls, `prefers-reduced-motion` respected, semantic landmarks
- 💾 **Persistent session** — your points, streak, and solve history survive a page reload via `localStorage` (no backend needed)

## Project structure

```
bughunt/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/              # Button, Badge, Card, Icon, Avatar — shared primitives
│   │   ├── layout/           # Sidebar, TopBar, MobileNav, AppLayout, navConfig
│   │   ├── training/          # CodeEditor, CodeLineRow, DiffView, AiHintPopover,
│   │   │                       ExplanationCard, ChallengeMetaPanel
│   │   ├── leaderboard/       # HallOfFameCard, LeaderboardTable, PersonalRankBar
│   │   ├── dashboard/         # StatTile, DailyFocusCard, ComplexityMasteryChart,
│   │   │                       RepositoryCard
│   │   └── engineering/       # ConnectRepoForm, EngineHealthPanel,
│   │                           IngestedFilesTable, MutationOperatorPanel
│   ├── pages/                # TrainingPage, LeaderboardPage, StatsPage,
│   │                           EngineeringPage, NotFoundPage
│   ├── context/              # SessionContext (global hunter progress)
│   ├── hooks/                # useLocalStorage
│   ├── data/                 # challenges.ts (bug-hunt content), seed.ts (everything else)
│   ├── types/                # shared TypeScript domain types
│   ├── lib/                  # clsx helper
│   ├── App.tsx                # router setup
│   ├── main.tsx                # React entry point
│   ├── index.css               # Tailwind layers + global styles
│   └── vite-env.d.ts
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
├── package.json
└── README.md
```

## Getting started

You'll need **Node.js 18+** and npm installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). The app opens automatically on `npm run dev`.

### Other scripts

```bash
npm run build      # Type-check and build a production bundle into dist/
npm run preview     # Serve the production build locally to sanity-check it
npm run lint        # Run ESLint across the project
npm run format      # Run Prettier across src/
```

## Adding a new bug-hunt challenge

All training content lives in `src/data/challenges.ts`. Each `Challenge` object needs:

- `lines`: the full code listing, one entry per line, with `selectable: true` on every line a hunter could plausibly pick (this keeps wrong-but-reasonable guesses possible — don't make only the bug line selectable, or the game becomes trivial)
- `bugLineNumber`: must point at a line marked `selectable: true`
- `originalSnippet` / `mutatedSnippet`: shown side-by-side in the diff view after a correct solve
- `neuralHint`: the AI hint text, written to nudge without giving away the answer outright
- `explanation`: the plain-language "why this matters" copy shown on the result card

Add the object to the `challenges` array and it's automatically in rotation — `getRandomChallenge()` picks from the full list.

## Design notes

The color system, spacing scale, and type tokens are carried over directly from the original Stitch design tokens (cyan primary, violet secondary, amber tertiary, deep-navy surfaces) and centralized in `tailwind.config.js` so every component pulls from the same palette. The diff view — a real mutation-testing red/green comparison — is the page's signature interaction, since that artifact is the most characteristic thing in this product's world.

## Browser support

Tested against current Chrome, Firefox, Safari, and Edge. Uses standard ES2022+ features via Vite's build pipeline, so no special polyfills are bundled by default — add them if you need to support older browsers.

## License

This project is provided as-is for portfolio and educational use.
