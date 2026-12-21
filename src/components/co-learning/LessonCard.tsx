import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import type { CoLearningLesson } from '../../types';
import { BookBadge } from '../ui/BookBadge';

interface LessonCardProps {
  lesson: CoLearningLesson;
  earnedStars: number;
  isCompleted: boolean;
  onSelect: () => void;
}

export function LessonCard({
  lesson,
  earnedStars,
  isCompleted,
  onSelect,
}: LessonCardProps) {
  const maxStars = lesson.kidQuizzes.length;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex flex-col overflow-hidden rounded-3xl border bg-white text-left shadow-xs transition-all hover:-translate-y-1 hover:shadow-md ${
        isCompleted
          ? 'border-[#86EFAC] ring-1 ring-[#BBF7D0]'
          : 'border-[#E8E3DA] hover:border-[#0077C8]'
      }`}
    >
      {/* Crisp 16:9 Illustration */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F3EFE6]">
        <img
          src={lesson.illustrationPath}
          alt={lesson.illustrationAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Top Overlay Pills (flex layout prevents overlap on narrow cards) */}
        <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2">
          <span className="shrink-0 rounded-full bg-slate-900/85 px-2.5 py-1 text-xs font-extrabold text-white backdrop-blur-xs">
            Bài {lesson.lessonNumber}
          </span>

          {isCompleted ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#15803D] px-2.5 py-1 text-xs font-extrabold text-white shadow-xs">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {lesson.stickerEmoji} Đã học
            </span>
          ) : (
            <span className="max-w-[62%] truncate rounded-full bg-white/92 px-2.5 py-1 text-xs font-bold text-slate-700 backdrop-blur-xs">
              {lesson.ageRange.split('(')[0].trim()}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <BookBadge bookId={lesson.bookId} />
          <div className="flex items-center gap-0.5" aria-label={`${earnedStars} trên ${maxStars} sao`}>
            {Array.from({ length: maxStars }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < earnedStars
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <h3 className="mt-3 text-base leading-snug font-extrabold text-slate-900 group-hover:text-[#0077C8] sm:text-lg">
          {lesson.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {lesson.kidSubtitle}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 text-xs font-extrabold text-[#0077C8]">
          <span>Cùng bé mở bài học</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF5FC] transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </button>
  );
}
