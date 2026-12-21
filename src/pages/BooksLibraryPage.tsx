import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BOOKS } from '../data/books';
import { LESSONS } from '../data/lessons';
import type { BookId } from '../types';
import { matchesVietnameseQuery } from '../utils/textSearch';
import { BookBadge } from '../components/ui/BookBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SectionHeader } from '../components/ui/SectionHeader';
import { bookIdToTone } from '../utils/bookTone';

interface BooksLibraryPageProps {
  initialBookId?: string;
  completedLessonIds: string[];
  onNavigate: (path: string) => void;
}

type BookFilter = 'all' | BookId;
type StatusFilter = 'all' | 'unread' | 'done';

export function BooksLibraryPage({
  initialBookId,
  completedLessonIds,
  onNavigate,
}: BooksLibraryPageProps) {
  const selectedBook: BookFilter =
    initialBookId === 'tri-tue' ||
    initialBookId === 'hanh-vi' ||
    initialBookId === 'suc-khoe'
      ? initialBookId
      : 'all';

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const filteredLessons = useMemo(() => {
    return LESSONS.filter((lesson) => {
      if (selectedBook !== 'all' && lesson.bookId !== selectedBook) return false;
      const isDone = completedLessonIds.includes(lesson.id);
      if (statusFilter === 'done' && !isDone) return false;
      if (statusFilter === 'unread' && isDone) return false;
      if (query.trim()) {
        const hay = `${lesson.title} ${lesson.summary} ${lesson.keyQuote} ${lesson.corePoints.join(' ')}`;
        if (!matchesVietnameseQuery(hay, query)) return false;
      }
      return true;
    });
  }, [selectedBook, statusFilter, query, completedLessonIds]);

  const activeBookObj =
    selectedBook !== 'all' ? BOOKS.find((b) => b.id === selectedBook) : undefined;

  const totalInScope =
    selectedBook === 'all'
      ? LESSONS.length
      : LESSONS.filter((l) => l.bookId === selectedBook).length;

  const doneInScope = LESSONS.filter(
    (l) =>
      (selectedBook === 'all' || l.bookId === selectedBook) &&
      completedLessonIds.includes(l.id)
  ).length;

  return (
    <div>
      <SectionHeader
        eyebrow="Thư viện Micro-learning"
        title="3 Cuốn Sách “Không Ai Hoàn Hảo”"
        description="Toàn bộ kiến thức cốt lõi từ 178 trang sách gốc UNICEF Việt Nam được chuyển hóa thành 18 bài học ngắn gọn, đọc nhanh trong 2–4 phút và áp dụng ngay với con."
      />

      {/* Book tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            onNavigate('#/books');
          }}
          className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
            selectedBook === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
          }`}
        >
          Tất cả ({LESSONS.length})
        </button>
        {BOOKS.map((book) => {
          const count = LESSONS.filter((l) => l.bookId === book.id).length;
          const active = selectedBook === book.id;
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => {
                onNavigate(`#/books/${book.id}`);
              }}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                active
                  ? book.id === 'tri-tue'
                    ? 'bg-[#4F46E5] text-white'
                    : book.id === 'hanh-vi'
                      ? 'bg-[#C2410C] text-white'
                      : 'bg-[#0F766E] text-white'
                  : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
              }`}
            >
              Sách {book.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Selected Book Banner + Progress */}
      <div className="mb-6 rounded-2xl border border-[#E8E3DA] bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {activeBookObj ? `Sách ${activeBookObj.title} — ${activeBookObj.subtitle}` : 'Tiến độ học toàn bộ 3 cuốn sách'}
            </h2>
            {activeBookObj && (
              <p className="mt-1 text-sm text-slate-600">{activeBookObj.description}</p>
            )}
          </div>
          {activeBookObj && (
            <a
              href={activeBookObj.officialPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#BAE0FA] bg-[#EBF5FC] px-3.5 py-2 text-xs font-bold text-[#0077C8] hover:bg-[#D7ECFA]"
            >
              Tải PDF gốc UNICEF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
        <div className="mt-4">
          <ProgressBar
            value={doneInScope}
            max={totalInScope}
            tone={selectedBook === 'all' ? 'brand' : bookIdToTone(selectedBook)}
            label="Bài học đã hoàn thành"
          />
        </div>
      </div>

      {/* Search & Status filter */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chủ đề... (VD: ăn vạ, màn hình, sốt, đánh đòn, gắn bó)"
            className="min-h-[44px] w-full rounded-xl border border-[#E6E0D4] bg-white py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0077C8] focus:ring-2 focus:ring-[#0077C8]/20 focus:outline-none"
          />
        </div>

        <div className="flex gap-1.5 rounded-xl border border-[#E6E0D4] bg-white p-1">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'unread', label: 'Chưa đọc' },
              { id: 'done', label: 'Đã học' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                statusFilter === f.id
                  ? 'bg-[#0077C8] text-white'
                  : 'text-slate-600 hover:bg-[#FAF8F4]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#D6CFC2] bg-white p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-base font-bold text-slate-800">
            Không tìm thấy bài học phù hợp
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Hãy thử xóa từ khóa tìm kiếm hoặc chọn bộ lọc “Tất cả”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStatusFilter('all');
              onNavigate('#/books');
            }}
            className="mt-4 inline-flex min-h-[42px] items-center rounded-xl bg-[#0077C8] px-4 py-2 text-sm font-bold text-white"
          >
            Xem toàn bộ bài học
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredLessons.map((lesson) => {
            const isDone = completedLessonIds.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onNavigate(`#/books/${lesson.bookId}/${lesson.id}`)}
                className={`group flex flex-col rounded-2xl border p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 ${
                  isDone
                    ? 'border-[#BBF7D0] bg-[#F0FDF4]/50 hover:border-[#86EFAC]'
                    : 'border-[#E8E3DA] bg-white hover:border-[#0077C8]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookBadge bookId={lesson.bookId} />
                    <span className="text-xs font-semibold text-slate-500">
                      Bài {lesson.order}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {lesson.readMinutes} phút
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã học
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-slate-900 group-hover:text-[#0077C8] sm:text-lg">
                  {lesson.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {lesson.summary}
                </p>

                <div className="mt-auto flex w-full items-center justify-between pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {lesson.ageTags.slice(0, 3).map((age) => (
                      <span
                        key={age}
                        className="rounded-md bg-[#FAF8F4] px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-[#E6E0D4]"
                      >
                        {age} tuổi
                      </span>
                    ))}
                    {lesson.ageTags.length > 3 && (
                      <span className="rounded-md bg-[#FAF8F4] px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                        +{lesson.ageTags.length - 3}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0077C8]">
                    Đọc bài
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
