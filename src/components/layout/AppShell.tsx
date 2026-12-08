import { useEffect, useRef } from 'react';
import {
  Search,
  Sun,
  Moon,
  Menu,
  ArrowLeftRight,
  Download,
  Upload,
  Rocket,
  X,
} from 'lucide-react';
import type { TopicTrack } from '../../types/roadmap';

interface AppShellProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  searchQuery: string;
  trackFilter: TopicTrack | 'all';
  isDark: boolean;
  showFlutterBridge: boolean;
  onChangeSearch: (value: string) => void;
  onChangeTrack: (track: TopicTrack | 'all') => void;
  onToggleTheme: () => void;
  onToggleFlutterBridge: () => void;
  onOpenMobileMenu: () => void;
  onOpenCapstones: () => void;
  onExportProgress: () => void;
  onImportProgress: (jsonText: string) => void;
}

const TRACK_FILTERS: { id: TopicTrack | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'core', label: 'Core Swift' },
  { id: 'swiftui', label: 'SwiftUI' },
  { id: 'uikit', label: 'UIKit' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'production', label: 'Production' },
];

export function AppShell({
  sidebar,
  children,
  searchQuery,
  trackFilter,
  isDark,
  showFlutterBridge,
  onChangeSearch,
  onChangeTrack,
  onToggleTheme,
  onToggleFlutterBridge,
  onOpenMobileMenu,
  onOpenCapstones,
  onExportProgress,
  onImportProgress,
}: AppShellProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      onImportProgress('');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportProgress(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen flex bg-[#f5f5f7] dark:bg-[#121212] text-[#1d1d1f] dark:text-[#f5f5f7]">
      {sidebar}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 border-b border-[#e5e5ea] dark:border-[#2c2c30] bg-white/85 dark:bg-[#161618]/90 backdrop-blur-md">
          <div className="px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3 justify-between">
            <div className="flex items-center gap-2.5 flex-1 min-w-[220px] max-w-xl">
              <button
                type="button"
                onClick={onOpenMobileMenu}
                className="lg:hidden p-2 rounded-xl border border-[#e5e5ea] dark:border-[#2c2c30] text-[#424245] dark:text-[#d1d1d6] cursor-pointer"
                aria-label="Mở menu điều hướng"
              >
                <Menu className="w-4 h-4" />
              </button>

              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8e8e93] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onChangeSearch(e.target.value)}
                  placeholder="Tìm bài học, API Swift, hoặc từ khóa Flutter (VD: Riverpod, Isolate)..."
                  className="w-full pl-9 pr-14 py-2 rounded-xl border border-[#d2d2d7] dark:border-[#2c2c30] bg-[#f5f5f7] dark:bg-[#1d1d1f] text-xs sm:text-sm text-[#1d1d1f] dark:text-[#f5f5f7] placeholder:text-[#8e8e93] focus:outline-none focus:ring-2 focus:ring-[#F05138]/40 focus:border-[#F05138]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => onChangeSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8e8e93] hover:text-[#1d1d1f] dark:hover:text-white cursor-pointer"
                    aria-label="Xóa tìm kiếm"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#2c2c30] border border-[#d2d2d7] dark:border-[#3a3a3f] text-[#8e8e93]">
                    ⌘K
                  </kbd>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleFlutterBridge}
                title="Bật/tắt phần đối chiếu tư duy Flutter -> iOS"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  showFlutterBridge
                    ? 'bg-sky-500/12 border-sky-500/35 text-sky-600 dark:text-sky-400'
                    : 'border-[#d2d2d7] dark:border-[#2c2c30] text-[#6e6e73] dark:text-[#8e8e93]'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cầu nối Flutter</span>
              </button>

              <button
                type="button"
                onClick={onOpenCapstones}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-[#d2d2d7] dark:border-[#2c2c30] hover:border-[#F05138]/50 text-[#1d1d1f] dark:text-[#f5f5f7] cursor-pointer"
              >
                <Rocket className="w-3.5 h-3.5 text-[#F05138]" />
                <span className="hidden md:inline">Dự án thực hành</span>
              </button>

              <button
                type="button"
                onClick={onExportProgress}
                title="Xuất tiến độ học (JSON)"
                className="p-2 rounded-xl border border-[#d2d2d7] dark:border-[#2c2c30] text-[#424245] dark:text-[#d1d1d6] hover:border-[#F05138]/50 cursor-pointer"
                aria-label="Xuất tiến độ JSON"
              >
                <Download className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Nhập tiến độ học (JSON)"
                className="p-2 rounded-xl border border-[#d2d2d7] dark:border-[#2c2c30] text-[#424245] dark:text-[#d1d1d6] hover:border-[#F05138]/50 cursor-pointer"
                aria-label="Nhập tiến độ JSON"
              >
                <Upload className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleFileImport}
              />

              <button
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-xl border border-[#d2d2d7] dark:border-[#2c2c30] text-[#424245] dark:text-[#d1d1d6] hover:border-[#F05138]/50 cursor-pointer"
                aria-label="Chuyển giao diện Sáng / Tối"
              >
                {isDark ? <Sun className="w-4 h-4 text-[#FA7343]" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Track filter bar */}
          <div className="px-4 sm:px-6 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
            {TRACK_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTrack(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  trackFilter === item.id
                    ? 'bg-[#F05138] text-white shadow-xs'
                    : 'bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
