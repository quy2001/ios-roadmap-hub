import { ExternalLink, BookMarked, Video, Users, GitBranch } from 'lucide-react';
import type { TrustedSource } from '../../types/roadmap';

interface SourcesListProps {
  sources: TrustedSource[];
}

const KIND_CONFIG: Record<
  TrustedSource['kind'],
  { label: string; badgeClass: string; Icon: typeof BookMarked }
> = {
  official: {
    label: 'Official Docs',
    badgeClass: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
    Icon: BookMarked,
  },
  wwdc: {
    label: 'WWDC Video',
    badgeClass: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    Icon: Video,
  },
  community: {
    label: 'Community Deep Dive',
    badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    Icon: Users,
  },
  repo: {
    label: 'Official Repo',
    badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    Icon: GitBranch,
  },
};

export function SourcesList({ sources }: SourcesListProps) {
  return (
    <div className="space-y-3">
      {sources.map((source, idx) => {
        const cfg = KIND_CONFIG[source.kind];
        const Icon = cfg.Icon;
        return (
          <a
            key={idx}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 hover:border-sky-500/50 transition-all group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${cfg.badgeClass}`}
                  >
                    <Icon className="w-3 h-3" />
                    {cfg.label}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {source.provider}
                  </span>
                </div>
                <h4 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-sky-500 transition-colors">
                  {source.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">Trọng tâm nên đọc:</strong>{' '}
                  {source.note}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-500 shrink-0 mt-1" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
