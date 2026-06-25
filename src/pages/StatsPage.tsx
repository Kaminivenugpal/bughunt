import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import { StatTile } from '@/components/dashboard/StatTile';
import { DailyFocusCard } from '@/components/dashboard/DailyFocusCard';
import { ComplexityMasteryChart } from '@/components/dashboard/ComplexityMasteryChart';
import { RepositoryCard } from '@/components/dashboard/RepositoryCard';
import { complexityMastery, repositories } from '@/data/seed';
import { useSession } from '@/context/SessionContext';

export function StatsPage() {
  const { stats, dailyReviewsCompleted, dailyReviewGoal } = useSession();
  const activeRiskRepo = repositories.find((r) => r.status === 'INGESTING');

  return (
    <div className="pb-12 px-4 md:px-gutter pt-8 min-h-screen max-w-[1600px] mx-auto">
      {/* Dashboard Header */}
      <section className="mb-10">
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
          Welcome back, {stats.username.split('_')[0]}.
        </h1>
        <p className="text-on-surface-variant max-w-2xl font-body-md">
          Your AI models have ingested 14 new commits since your last session.
          {activeRiskRepo && (
            <>
              {' '}
              High-severity vulnerabilities are predicted in{' '}
              <span className="text-tertiary font-bold">{repositories.filter((r) => r.risksDetected > 0).length}</span>{' '}
              active repositories.
            </>
          )}
        </p>
      </section>

      {/* Stats Grid & Daily Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatTile
            label="Current Streak"
            icon="local_fire_department"
            iconTone="tertiary"
            value={stats.streakDays}
            unit="DAYS"
            progressPercent={(stats.streakDays / 16) * 100}
            progressTone="tertiary"
          />
          <StatTile
            label="Bug Points"
            icon="token"
            value={`${(stats.bugPoints / 1000).toFixed(1)}k`}
            unit="BP"
            footer={<span className="text-primary">+240 today</span>}
          />
          <StatTile
            label="Rank"
            icon="military_tech"
            value={`#${stats.rank}`}
            unit="GLOBAL"
            footer={<span className="text-on-surface-variant">Top {stats.topPercentile}% tier</span>}
          />
        </div>

        <div className="lg:col-span-4">
          <DailyFocusCard completed={dailyReviewsCompleted} goal={dailyReviewGoal} />
        </div>
      </div>

      {/* Bento Grid Main */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quick Start Card (Resume Hunt) */}
        <Link
          to="/"
          className="lg:col-span-4 relative overflow-hidden group cursor-pointer border border-outline-variant rounded-lg block min-h-[260px]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 terminal-grid opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/60 to-transparent" />
          <div className="relative p-8 h-full flex flex-col justify-end">
            <div className="mb-4">
              <Badge tone="primary">Resume Session</Badge>
            </div>
            <h2 className="font-headline-md text-headline-md font-bold mb-2">Java Data Structures</h2>
            <p className="text-on-surface-variant text-sm mb-6">
              Master pointer logic and memory safety in enterprise collections.
            </p>
            <span className="flex items-center gap-2 text-primary font-bold group">
              Resume Hunt
              <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Link>

        {/* Complexity Mastery Chart */}
        <div className="lg:col-span-8">
          <ComplexityMasteryChart data={complexityMastery} />
        </div>

        {/* Active Repos Section */}
        <div className="lg:col-span-12 bg-surface-container border border-outline-variant p-6 rounded-lg">
          <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
            <h3 className="font-headline-md text-label-sm font-bold uppercase tracking-widest text-on-surface-variant">
              Active Repositories
            </h3>
            <Link
              to="/engineering"
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-xs font-bold"
            >
              <Icon name="add" size={18} />
              Connect new repo
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {repositories.map((repo) => (
              <RepositoryCard key={repo.id} repository={repo} />
            ))}
            <Link
              to="/engineering"
              className="bg-surface-container-low border border-dashed border-outline-variant p-4 hover:border-primary/50 transition-all flex flex-col items-center justify-center gap-2 py-4 rounded-lg opacity-70 hover:opacity-100"
            >
              <Icon name="add_circle" size={28} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Add Archive</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
