import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { SessionProvider } from '@/context/SessionContext';
import { TrainingPage } from '@/pages/TrainingPage';
import { LeaderboardPage } from '@/pages/LeaderboardPage';
import { StatsPage } from '@/pages/StatsPage';
import { EngineeringPage } from '@/pages/EngineeringPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<TrainingPage />} />
            <Route path="leaderboard" element={<LeaderboardPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="engineering" element={<EngineeringPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessionProvider>
  );
}
