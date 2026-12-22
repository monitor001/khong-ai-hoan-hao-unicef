import {
  Baby,
  BookHeart,
  BookOpen,
  Home,
  MessageCircleHeart,
  NotebookPen,
  ShieldPlus,
  Wind,
} from 'lucide-react';
import type { RouteSection } from '../../types';

interface NavbarProps {
  activeSection: RouteSection;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: { id: RouteSection; label: string; path: string; Icon: typeof Home }[] = [
  { id: 'home', label: '12 Bài Cùng Con', path: '#/', Icon: Home },
  { id: 'books', label: 'Góc Bố Mẹ', path: '#/books', Icon: BookOpen },
  { id: 'ages', label: '0–8 Tuổi', path: '#/ages', Icon: Baby },
  { id: 'scenarios', label: 'Tình huống', path: '#/scenarios', Icon: MessageCircleHeart },
  { id: 'toolkit', label: 'Cẩm nang', path: '#/toolkit/health', Icon: ShieldPlus },
  { id: 'tracker', label: 'Nhật ký', path: '#/tracker', Icon: NotebookPen },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E0D4] bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="group flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-2.5 lg:shrink-0"
          aria-label="Về trang chủ Không Ai Hoàn Hảo"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0077C8] to-[#0F766E] text-white shadow-sm transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
            <BookHeart className="h-5 w-5" />
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              Không Ai Hoàn Hảo
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Học liệu làm cha mẹ • 0–8 tuổi
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map(({ id, label, path, Icon }) => {
            const isActive =
              activeSection === id || (id === 'home' && activeSection === 'lesson');
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(path)}
                className={`flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-semibold transition-colors xl:px-3 xl:text-sm ${
                  isActive
                    ? 'bg-[#EBF5FC] text-[#0077C8]'
                    : 'text-slate-600 hover:bg-[#F3EFE6] hover:text-slate-900'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Quick actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onNavigate('#/tracker')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 lg:hidden ${
              activeSection === 'tracker'
                ? 'border-[#BAE0FA] bg-[#EBF5FC] text-[#0077C8]'
                : 'border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
            }`}
            aria-label="Mở Nhật ký & Thói quen"
          >
            <NotebookPen className="h-4 w-4" />
            <span className="hidden sm:inline">Nhật ký</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/toolkit/calm')}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F766E] px-3 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#0D665F] active:scale-95 sm:px-3.5 sm:text-sm"
          >
            <Wind className="h-4 w-4" />
            <span>Bình tĩnh 60s</span>
          </button>
        </div>
      </div>
    </header>
  );
}
