import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Gamepad2,
  Lightbulb,
  MessageCircle,
  Quote,
  Sparkles,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { getBookById } from '../data/books';
import { LESSONS } from '../data/lessons';
import { BookBadge } from '../components/ui/BookBadge';

interface LessonDetailPageProps {
  lessonId: string;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
  onNavigate: (path: string) => void;
}

export function LessonDetailPage({
  lessonId,
  isCompleted,
  onToggleComplete,
  onNavigate,
}: LessonDetailPageProps) {
  const lessonIndex = LESSONS.findIndex((l) => l.id === lessonId);
  const lesson = lessonIndex >= 0 ? LESSONS[lessonIndex] : undefined;

  if (!lesson) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E8E3DA] bg-white p-8 text-center">
        <p className="text-lg font-extrabold text-slate-900">Không tìm thấy bài học này</p>
        <p className="mt-2 text-sm text-slate-600">
          Có thể đường dẫn đã thay đổi. Hãy quay lại Thư viện 3 Cuốn Sách để chọn bài học nhé.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('#/books')}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0077C8] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Về Thư viện 3 Sách
        </button>
      </div>
    );
  }

  const book = getBookById(lesson.bookId);
  const bookLessons = LESSONS.filter((l) => l.bookId === lesson.bookId).sort(
    (a, b) => a.order - b.order
  );
  const posInBook = bookLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = posInBook > 0 ? bookLessons[posInBook - 1] : undefined;
  const nextLesson =
    posInBook >= 0 && posInBook < bookLessons.length - 1
      ? bookLessons[posInBook + 1]
      : undefined;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      {/* Back breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate(`#/books/${lesson.bookId}`)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2 text-sm font-bold text-slate-600 hover:bg-[#F3EFE6] hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Sách {book?.title ?? ''}
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          Thời lượng đọc: ~{lesson.readMinutes} phút
        </span>
      </div>

      {/* Block 1: Header + Key Quote */}
      <header className="rounded-3xl border border-[#E8E3DA] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <BookBadge bookId={lesson.bookId} size="md" />
          <span className="rounded-full bg-[#FAF8F4] px-3 py-1 text-xs font-bold text-slate-600 ring-1 ring-[#E6E0D4]">
            Bài {lesson.order} / {bookLessons.length}
          </span>
          {lesson.pdfPageRefs && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EBF5FC] px-3 py-1 text-xs font-bold text-[#0077C8]">
              <BookOpen className="h-3.5 w-3.5" />
              Sách gốc: {lesson.pdfPageRefs}
            </span>
          )}
          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Đã hoàn thành
            </span>
          )}
        </div>

        <h1 className="mt-4 text-2xl leading-snug font-extrabold text-slate-900 sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-slate-600">{lesson.summary}</p>

        {/* Key Quote */}
        <blockquote className="mt-5 flex items-start gap-3 rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC]/70 p-4">
          <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#0077C8]" />
          <p className="text-sm leading-relaxed font-semibold italic text-slate-800 sm:text-base">
            “{lesson.keyQuote}”
          </p>
        </blockquote>
      </header>

      {/* Block 2: Core Points */}
      <section className="rounded-3xl border border-[#E8E3DA] bg-white p-6 shadow-xs sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
          <Lightbulb className="h-5 w-5 text-[#0077C8]" />
          Điểm cốt lõi cha mẹ cần nhớ
        </h2>
        <ul className="mt-4 space-y-3">
          {lesson.corePoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-2xl bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-slate-800 sm:text-base"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0077C8] text-xs font-extrabold text-white">
                {idx + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Block 3: Do vs Don't */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-[#BBF7D0] bg-[#F0FDF4] p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#15803D]">
            <CheckCircle2 className="h-5 w-5" />
            Nên làm
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800">
            {lesson.doList.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[#FED7AA] bg-[#FFF7ED] p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#C2410C]">
            <XCircle className="h-5 w-5" />
            Nên tránh
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800">
            {lesson.dontList.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Block 4: Try Today Micro-action */}
      <section className="rounded-3xl border border-[#FDE68A] bg-gradient-to-br from-[#FFFBEB] to-[#FAF8F4] p-6 shadow-xs">
        <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#B45309] uppercase">
          <Sparkles className="h-4 w-4" />
          Bố / Mẹ thử ngay hôm nay
        </p>
        <h2 className="mt-1 text-lg font-extrabold text-slate-900">
          {lesson.tryToday.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
          {lesson.tryToday.action}
        </p>
        {lesson.tryToday.samplePhrase && (
          <div className="mt-4 rounded-2xl border border-[#FDE68A] bg-white p-4">
            <p className="text-xs font-bold text-[#B45309] uppercase">Câu nói mẫu gợi ý:</p>
            <p className="mt-1 text-sm font-semibold italic text-slate-900 sm:text-base">
              “{lesson.tryToday.samplePhrase}”
            </p>
          </div>
        )}
      </section>

      {/* Block 5: Suggested Play / Activity (if any) */}
      {lesson.suggestedPlay && (
        <section className="rounded-3xl border border-[#C7D2FE] bg-[#EEF2FF]/60 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#3730A3]">
              <Gamepad2 className="h-5 w-5" />
              Hoạt động / Trò chơi từ sách: {lesson.suggestedPlay.title}
            </h2>
            {lesson.suggestedPlay.ageRange && (
              <span className="rounded-full bg-white px-3 py-0.5 text-xs font-bold text-[#4338CA]">
                {lesson.suggestedPlay.ageRange}
              </span>
            )}
          </div>
          <ol className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800">
            {lesson.suggestedPlay.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Optional Medical Notice */}
      {lesson.medicalNotice && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]">
          <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
          <p>{lesson.medicalNotice}</p>
        </div>
      )}

      {/* Facilitator / Parent Reflection Discussion Questions */}
      {lesson.discussionQuestions && lesson.discussionQuestions.length > 0 && (
        <section className="rounded-3xl border border-[#BAE0FA] bg-[#EBF5FC]/45 p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0077C8] sm:text-lg">
            <MessageCircle className="h-5 w-5" />
            Câu hỏi tự suy ngẫm &amp; Thảo luận nhóm phụ huynh
          </h2>
          <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 sm:text-base">
            {lesson.discussionQuestions.map((q, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-2xl bg-white p-3.5 ring-1 ring-[#BAE0FA]/70"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0077C8] text-xs font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Completion Toggle & Prev/Next */}
      <footer className="rounded-3xl border border-[#E8E3DA] bg-white p-5 shadow-xs sm:p-6">
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-base font-extrabold transition-all active:scale-[0.99] ${
            isCompleted
              ? 'border border-[#86EFAC] bg-[#DCFCE7] text-[#15803D] hover:bg-[#BBF7D0]'
              : 'bg-[#0077C8] text-white shadow-sm hover:bg-[#0063A8]'
          }`}
        >
          <CheckCircle2 className="h-5 w-5" />
          {isCompleted ? 'Đã hoàn thành bài học này ✓ (Bấm để bỏ đánh dấu)' : 'Đánh dấu đã hoàn thành bài học'}
        </button>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/books/${prevLesson.bookId}/${prevLesson.id}`)}
              className="flex min-h-[48px] w-full min-w-0 items-center gap-2 rounded-xl border border-[#E6E0D4] bg-[#FAF8F4] px-4 py-2.5 text-left text-sm font-bold text-slate-700 hover:bg-[#F3EFE6]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="truncate">Bài trước: {prevLesson.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/books/${nextLesson.bookId}/${nextLesson.id}`)}
              className="flex min-h-[48px] w-full min-w-0 items-center justify-end gap-2 rounded-xl border border-[#BAE0FA] bg-[#EBF5FC] px-4 py-2.5 text-right text-sm font-bold text-[#0077C8] hover:bg-[#D7ECFA]"
            >
              <span className="truncate">Bài tiếp: {nextLesson.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('#/scenarios')}
              className="flex min-h-[48px] w-full min-w-0 items-center justify-end gap-2 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2.5 text-right text-sm font-bold text-[#C2410C] hover:bg-[#FFEDD5]"
            >
              <span className="truncate">Thực hành tình huống ngay</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
