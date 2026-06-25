import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

interface ConnectRepoFormProps {
  onConnect: (url: string) => void;
}

const GITHUB_URL_PATTERN = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/;

export function ConnectRepoForm({ onConnect }: ConnectRepoFormProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected'>('idle');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!url.trim()) {
      setError('Enter a repository URL to ingest.');
      return;
    }
    if (!GITHUB_URL_PATTERN.test(url.trim())) {
      setError('Use a full GitHub URL, e.g. https://github.com/org/repository-name');
      return;
    }

    setError(null);
    setStatus('connecting');
    onConnect(url.trim());

    // Simulate ingestion kickoff feedback; a real backend call would
    // replace this timeout with the actual response handling.
    setTimeout(() => {
      setStatus('connected');
      setUrl('');
      setTimeout(() => setStatus('idle'), 2200);
    }, 900);
  }

  return (
    <div className="lg:col-span-2 bg-surface-container-low border border-outline-variant p-stack-comfortable shadow-ai-glow rounded-lg">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-unit">Connect Data Source</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mb-6">
        Ingest a GitHub repository to begin AST parsing and mutation point detection.
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex flex-col md:flex-row gap-stack-compact">
          <div className="flex-1 relative">
            <Icon
              name="link"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              type="text"
              inputMode="url"
              aria-label="Repository URL"
              aria-invalid={!!error}
              aria-describedby={error ? 'repo-url-error' : undefined}
              className="w-full bg-surface-container-lowest border border-outline-variant rounded px-10 py-3 font-code-block text-code-block focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              placeholder="https://github.com/org/repository-name"
            />
          </div>
          <Button type="submit" disabled={status === 'connecting'} className="shrink-0">
            <Icon name="sync" className={status === 'connecting' ? 'animate-spin' : ''} />
            {status === 'connecting' ? 'Connecting…' : 'Initialize Ingestion'}
          </Button>
        </div>
      </form>
      {error && (
        <p id="repo-url-error" role="alert" className="mt-3 text-error text-sm flex items-center gap-1.5">
          <Icon name="error" size={16} />
          {error}
        </p>
      )}
      {status === 'connected' && (
        <p role="status" className="mt-3 text-success text-sm flex items-center gap-1.5">
          <Icon name="check_circle" size={16} />
          Repository queued for ingestion.
        </p>
      )}
    </div>
  );
}
