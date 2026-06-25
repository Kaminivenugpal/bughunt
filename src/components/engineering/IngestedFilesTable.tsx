import { Icon } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import type { IngestedFile } from '@/types';

interface IngestedFilesTableProps {
  files: IngestedFile[];
}

const STATUS_TONE: Record<IngestedFile['status'], 'primary' | 'tertiary' | 'neutral'> = {
  READY: 'primary',
  PENDING: 'tertiary',
  EXCLUDED: 'neutral',
};

export function IngestedFilesTable({ files }: IngestedFilesTableProps) {
  return (
    <div className="lg:col-span-8 bg-surface-container-low border border-outline-variant rounded-lg flex flex-col overflow-hidden">
      <div className="px-gutter py-4 border-b border-outline-variant bg-surface-container flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon name="folder_open" className="text-primary" />
          <h3 className="font-label-sm text-label-sm font-bold">Ingested Filesystem</h3>
        </div>
        <span className="font-label-sm text-[10px] text-on-surface-variant">{files.length} files indexed</span>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[420px]">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-surface-container-low z-10 border-b border-outline-variant">
            <tr className="text-left font-label-sm text-[10px] text-on-surface-variant uppercase tracking-tighter">
              <th className="px-4 py-3 font-medium">Filename</th>
              <th className="px-4 py-3 font-medium hidden sm:table-cell">AST Nodes</th>
              <th className="px-4 py-3 font-medium hidden sm:table-cell">Mutation Sites</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="font-code-block text-code-block divide-y divide-outline-variant/30">
            {files.map((file) => (
              <tr
                key={file.filename}
                className="hover:bg-surface-variant/50 transition-colors group cursor-pointer"
              >
                <td className="px-4 py-3 text-on-surface flex items-center gap-2">
                  <Icon
                    name="description"
                    size={18}
                    className={file.status === 'EXCLUDED' ? 'text-on-surface-variant' : 'text-tertiary'}
                  />
                  <span className={file.status === 'EXCLUDED' ? 'opacity-50' : ''}>{file.filename}</span>
                </td>
                <td className="px-4 py-3 text-on-surface-variant hidden sm:table-cell">
                  {file.astNodes.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-primary hidden sm:table-cell">
                  {file.mutationSites > 0 ? file.mutationSites : '--'}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={STATUS_TONE[file.status]}>{file.status}</Badge>
                </td>
                <td className="px-4 py-3">
                  <button
                    className="text-on-surface-variant hover:text-primary transition-colors"
                    aria-label={file.status === 'EXCLUDED' ? 'Restore file to ingestion' : 'View analytics'}
                  >
                    <Icon name={file.status === 'EXCLUDED' ? 'settings_backup_restore' : 'analytics'} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
