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
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    Icon: BookMarked,
  },
  wwdc: {
    label: 'WWDC Video',
    badgeClass: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30',
    Icon: Video,
  },
  community: {
    label: 'Community Deep Dive',
    badgeClass: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
    Icon: Users,
  },
  repo: {
    label: 'Official Repo',
    badgeClass: 'bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] border-[#F05138]/30',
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
            className="block rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-4 hover:border-[#F05138]/55 transition-all group"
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
                  <span className="text-xs font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                    {source.provider}
                  </span>
                </div>
                <h4 className="font-semibold text-sm sm:text-base text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:text-[#F05138] dark:group-hover:text-[#FF694F] transition-colors">
                  {source.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                  <strong className="text-[#1d1d1f] dark:text-[#e5e5ea]">Trọng tâm nên đọc:</strong>{' '}
                  {source.note}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#8e8e93] group-hover:text-[#F05138] shrink-0 mt-1" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
