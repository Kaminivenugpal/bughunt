import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-6 text-center gap-4">
      <Icon name="bug_report" filled className="text-primary" style={{ fontSize: '3rem' }} />
      <h1 className="font-headline-lg text-headline-lg text-on-surface">404: Mutation Not Found</h1>
      <p className="text-on-surface-variant max-w-md">
        This route doesn't resolve to anything in the codebase. The file may have been moved, renamed, or never
        existed.
      </p>
      <Link to="/">
        <Button>Return to Training</Button>
      </Link>
    </div>
  );
}
