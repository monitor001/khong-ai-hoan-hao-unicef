import { Brain, HeartHandshake, ShieldPlus } from 'lucide-react';
import type { BookId } from '../../types';

interface BookBadgeProps {
  bookId: BookId;
  size?: 'sm' | 'md';
}

const BOOK_META: Record<
  BookId,
  { label: string; classes: string; Icon: typeof Brain }
> = {
  'tri-tue': {
    label: 'Trí tuệ',
    classes: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
    Icon: Brain,
  },
  'hanh-vi': {
    label: 'Hành vi',
    classes: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
    Icon: HeartHandshake,
  },
  'suc-khoe': {
    label: 'Sức khỏe',
    classes: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
    Icon: ShieldPlus,
  },
};

export function BookBadge({ bookId, size = 'sm' }: BookBadgeProps) {
  const { label, classes, Icon } = BOOK_META[bookId];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${classes} ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      <Icon className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      {label}
    </span>
  );
}
