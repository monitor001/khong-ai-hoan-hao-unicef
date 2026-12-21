import {
  Baby,
  BookOpen,
  Home,
  MessageCircleHeart,
  ShieldPlus,
} from 'lucide-react';
import type { RouteSection } from '../../types';

interface MobileBottomNavProps {
  activeSection: RouteSection;
  onNavigate: (path: string) => void;
}

const MOBILE_TABS: { id: RouteSection; label: string; path: string; Icon: typeof Home }[] = [
  { id: 'home', label: '12 Bài Học', path: '#/', Icon: Home },
  { id: 'books', label: 'Góc Bố Mẹ', path: '#/books', Icon: BookOpen },
  { id: 'ages', label: '0–8 Tuổi', path: '#/ages', Icon: Baby },
  { id: 'scenarios', label: 'Tình huống', path: '#/scenarios', Icon: MessageCircleHeart },
  { id: 'toolkit', label: 'Cẩm nang', path: '#/toolkit/health', Icon: ShieldPlus },
];

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E6E0D4] bg-white/95 backdrop-blur-md lg:hidden"
      aria-label="Điều hướng di động"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {MOBILE_TABS.map(({ id, label, path, Icon }) => {
          const isActive =
            activeSection === id || (id === 'home' && activeSection === 'lesson');
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(path)}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-semibold transition-colors ${
                isActive ? 'text-[#0077C8]' : 'text-slate-500 hover:text-slate-800'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-full transition-colors ${
                  isActive ? 'bg-[#EBF5FC]' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
