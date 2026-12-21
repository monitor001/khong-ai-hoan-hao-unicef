import {
  AlertTriangle,
  ArrowRight,
  Baby,
  BookOpen,
  Brain,
  CheckCircle2,
  HeartHandshake,
  MessageCircleHeart,
  NotebookPen,
  PhoneCall,
  ShieldPlus,
  Sparkles,
  Wind,
} from 'lucide-react';
import { AGE_STAGES } from '../data/ageStages';
import { BOOKS } from '../data/books';
import { DAILY_HABITS } from '../data/habitsAndQuotes';
import { LESSONS } from '../data/lessons';
import { SAFETY_CHECKLIST } from '../data/safetyChecklist';
import { SCENARIOS } from '../data/scenarios';
import { getTodayKey } from '../hooks/useParentProgress';
import type { BookId, UserProgressState } from '../types';
import { ProgressBar } from '../components/ui/ProgressBar';
import { bookIdToTone } from '../utils/bookTone';

interface HomePageProps {
  progress: UserProgressState;
  onNavigate: (path: string) => void;
}

const BOOK_STYLES: Record<
  BookId,
  { border: string; bg: string; iconBg: string; text: string; Icon: typeof Brain }
> = {
  'tri-tue': {
    border: 'border-[#C7D2FE]',
    bg: 'from-[#EEF2FF] to-white',
    iconBg: 'bg-[#4F46E5]',
    text: 'text-[#4338CA]',
    Icon: Brain,
  },
  'hanh-vi': {
    border: 'border-[#FED7AA]',
    bg: 'from-[#FFF7ED] to-white',
    iconBg: 'bg-[#C2410C]',
    text: 'text-[#C2410C]',
    Icon: HeartHandshake,
  },
  'suc-khoe': {
    border: 'border-[#99F6E4]',
    bg: 'from-[#F0FDFA] to-white',
    iconBg: 'bg-[#0F766E]',
    text: 'text-[#0F766E]',
    Icon: ShieldPlus,
  },
};

export function HomePage({ progress, onNavigate }: HomePageProps) {
  const totalLessons = LESSONS.length;
  const completedLessons = progress.completedLessonIds.filter((id) =>
    LESSONS.some((l) => l.id === id)
  ).length;
  const completedScenarios = Object.keys(progress.scenarioResults).length;
  const checkedSafety = progress.checkedSafetyIds.length;
  const todayHabits = (progress.dailyHabitsByDate[getTodayKey()] ?? []).length;

  const firstLesson = LESSONS[0];

  return (
    <div className="space-y-12">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E6E0D4] bg-gradient-to-br from-[#EBF5FC] via-[#FAF8F4] to-[#FFF7ED] p-6 shadow-xs sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE0FA] bg-white/90 px-3 py-1 text-xs font-bold text-[#0077C8]">
              <Sparkles className="h-3.5 w-3.5" />
              Cổng học liệu giáo dục cộng đồng • Miễn phí cho mọi gia đình
            </span>

            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
              Không ai hoàn hảo —{' '}
              <span className="text-[#0077C8]">nhưng tình yêu của bạn là đủ</span> để con lớn
              khôn
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Chuyển thể tương tác từ bộ 3 cuốn sách{' '}
              <strong className="font-semibold text-slate-800">
                “Không Ai Hoàn Hảo” (Trí tuệ – Hành vi – Sức khỏe)
              </strong>{' '}
              của UNICEF Việt Nam &amp; Bộ LĐ-TB&amp;XH, đồng hành cùng cha mẹ và người chăm sóc
              trẻ từ <strong className="font-semibold text-slate-800">0 đến 8 tuổi</strong>.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#/ages')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#0077C8] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0063A8] active:scale-[0.98]"
              >
                <Baby className="h-4 w-4" />
                Khám phá theo tuổi con (0–8)
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/toolkit/calm')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-5 py-3 text-sm font-bold text-[#0F766E] transition-colors hover:bg-[#CCFBF1]"
              >
                <Wind className="h-4 w-4" />
                Góc bình tĩnh 60 giây
              </button>
            </div>
          </div>

          {/* Warm editorial quote & bespoke illustration card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-sm backdrop-blur-xs sm:p-6">
              <svg
                viewBox="0 0 320 140"
                className="mx-auto h-32 w-full max-w-[300px]"
                role="img"
                aria-label="Minh họa cha mẹ đồng hành ấm áp cùng con nhỏ"
              >
                <rect x="8" y="8" width="304" height="124" rx="22" fill="#F0F9FF" />
                <circle cx="255" cy="36" r="18" fill="#FDE68A" opacity="0.85" />
                <path
                  d="M28 118 Q95 86 165 110 T296 105 L296 132 L28 132 Z"
                  fill="#CCFBF1"
                />
                {/* Parent silhouette */}
                <circle cx="118" cy="54" r="18" fill="#0077C8" />
                <path
                  d="M84 122 C84 90 100 76 118 76 C136 76 152 90 152 122 Z"
                  fill="#0284C7"
                />
                {/* Child silhouette */}
                <circle cx="182" cy="70" r="13" fill="#EA580C" />
                <path
                  d="M158 122 C158 98 168 88 182 88 C196 88 206 98 206 122 Z"
                  fill="#F97316"
                />
                {/* Holding hands arc & heart */}
                <path
                  d="M142 96 Q155 104 166 98"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M152 46 C152 40 160 39 162 45 C164 39 172 40 172 46 C172 53 162 59 162 59 C162 59 152 53 152 46 Z"
                  fill="#F43F5E"
                />
              </svg>
              <blockquote className="mt-3 text-center text-sm leading-relaxed font-medium italic text-slate-700">
                “Không có cha mẹ hoàn hảo, con cái hoàn hảo hay người hoàn hảo. Chúng ta chỉ có
                thể làm tốt nhất trong khả năng của mình và nhờ đến sự giúp đỡ là điều hoàn toàn
                bình thường.”
              </blockquote>
              <p className="mt-2 text-center text-xs font-semibold text-slate-500">
                — Lời giới thiệu, Bộ sách Không Ai Hoàn Hảo (UNICEF Việt Nam)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL LEARNING PULSE */}
      <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0077C8] uppercase">
              Hành trình đồng hành của bạn (Lưu riêng trên thiết bị này)
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
              {completedLessons === 0
                ? 'Bắt đầu từ 1 bài học 3 phút hôm nay nhé!'
                : `Tuyệt vời! Bạn đã hoàn thành ${completedLessons}/${totalLessons} bài học cốt lõi`}
            </h2>
          </div>
          {firstLesson && completedLessons === 0 && (
            <button
              type="button"
              onClick={() => onNavigate(`#/books/${firstLesson.bookId}/${firstLesson.id}`)}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#EBF5FC] px-4 py-2 text-sm font-bold text-[#0077C8] hover:bg-[#D7ECFA]"
            >
              Đọc bài đầu tiên: {firstLesson.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('#/books')}
            className="rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#BAE0FA] hover:bg-[#EBF5FC]/40"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Bài học 3 sách</span>
              <BookOpen className="h-4 w-4 text-[#0077C8]" />
            </div>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
              {completedLessons}/{totalLessons}
            </p>
            <div className="mt-2">
              <ProgressBar
                value={completedLessons}
                max={totalLessons}
                tone="brand"
                showCount={false}
                size="sm"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/scenarios')}
            className="rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#FED7AA] hover:bg-[#FFF7ED]/60"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Tình huống thực hành</span>
              <MessageCircleHeart className="h-4 w-4 text-[#C2410C]" />
            </div>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
              {completedScenarios}/{SCENARIOS.length}
            </p>
            <div className="mt-2">
              <ProgressBar
                value={completedScenarios}
                max={SCENARIOS.length}
                tone="amber"
                showCount={false}
                size="sm"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/toolkit/safety')}
            className="rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#99F6E4] hover:bg-[#F0FDFA]/60"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>An toàn ngôi nhà</span>
              <CheckCircle2 className="h-4 w-4 text-[#0F766E]" />
            </div>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
              {checkedSafety}/{SAFETY_CHECKLIST.length}
            </p>
            <div className="mt-2">
              <ProgressBar
                value={checkedSafety}
                max={SAFETY_CHECKLIST.length}
                tone="teal"
                showCount={false}
                size="sm"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/tracker')}
            className="rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#C7D2FE] hover:bg-[#EEF2FF]/50"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Thói quen hôm nay</span>
              <NotebookPen className="h-4 w-4 text-[#4F46E5]" />
            </div>
            <p className="mt-1.5 text-2xl font-extrabold text-slate-900">
              {todayHabits}/{DAILY_HABITS.length}
            </p>
            <div className="mt-2">
              <ProgressBar
                value={todayHabits}
                max={DAILY_HABITS.length}
                tone="indigo"
                showCount={false}
                size="sm"
              />
            </div>
          </button>
        </div>
      </section>

      {/* 3 CORE BOOKS */}
      <section>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0077C8] uppercase">
              3 Trụ cột cốt lõi
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              Thư viện 3 Cuốn Sách “Không Ai Hoàn Hảo”
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('#/books')}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#0077C8] hover:underline"
          >
            Xem tất cả {totalLessons} bài học
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {BOOKS.map((book) => {
            const style = BOOK_STYLES[book.id];
            const Icon = style.Icon;
            const bookLessons = LESSONS.filter((l) => l.bookId === book.id);
            const doneInBook = bookLessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;

            return (
              <article
                key={book.id}
                className={`flex flex-col rounded-3xl border bg-gradient-to-b p-6 shadow-xs transition-transform hover:-translate-y-0.5 ${style.border} ${style.bg}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xs ${style.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200/70">
                    {bookLessons.length} bài • {book.pagesCount} trang gốc
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                  Sách {book.title}
                </h3>
                <p className={`mt-1 text-sm font-semibold ${style.text}`}>{book.subtitle}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {book.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-700 sm:text-sm">
                  {book.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${style.text}`} />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <ProgressBar
                    value={doneInBook}
                    max={bookLessons.length}
                    tone={bookIdToTone(book.id)}
                    label="Tiến độ đọc"
                    size="sm"
                  />
                  <button
                    type="button"
                    onClick={() => onNavigate(`#/books/${book.id}`)}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                  >
                    Đọc sách {book.title}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* QUICK AGE ACCESS */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold tracking-wider text-[#0077C8] uppercase">
            Hiểu con để không kỳ vọng quá cao
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Con bạn đang ở giai đoạn nào?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            UNICEF khuyến nghị đồng hành làm cha mẹ tích cực càng sớm càng tốt, đặc biệt trước khi
            trẻ lên 3 tuổi.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {AGE_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => onNavigate(`#/ages/${stage.id}`)}
              className="group flex flex-col rounded-2xl border border-[#E8E3DA] bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0077C8]"
            >
              <span className="inline-flex w-fit rounded-lg bg-[#EBF5FC] px-2.5 py-1 text-xs font-extrabold text-[#0077C8]">
                {stage.label}
              </span>
              <p className="mt-2.5 text-sm leading-snug font-bold text-slate-900 group-hover:text-[#0077C8]">
                {stage.shortTagline}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-slate-500 group-hover:text-[#0077C8]">
                Xem 3 trụ cột
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* QUICK RESCUE STRIP */}
      <section className="rounded-3xl border border-[#E6E0D4] bg-white p-5 shadow-xs sm:p-6">
        <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          Cần hỗ trợ ngay lúc này?
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('#/toolkit/health')}
            className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-left transition-colors hover:bg-[#FEE2E2]"
          >
            <AlertTriangle className="h-6 w-6 shrink-0 text-[#DC2626]" />
            <div>
              <p className="text-sm font-extrabold text-[#991B1B]">Dấu hiệu cần đi khám ngay</p>
              <p className="text-xs text-[#7F1D1D]/80">Tra cứu sốt, tiêu chảy, ho, phản vệ</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/toolkit/calm')}
            className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4 text-left transition-colors hover:bg-[#CCFBF1]"
          >
            <Wind className="h-6 w-6 shrink-0 text-[#0F766E]" />
            <div>
              <p className="text-sm font-extrabold text-[#115E59]">Tôi đang rất căng thẳng</p>
              <p className="text-xs text-[#134E4A]/80">Mở Góc hít thở bình tĩnh 60 giây</p>
            </div>
          </button>

          <a
            href="tel:111"
            className="flex min-h-[64px] items-center gap-3 rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC] p-4 text-left transition-colors hover:bg-[#D7ECFA]"
          >
            <PhoneCall className="h-6 w-6 shrink-0 text-[#0077C8]" />
            <div>
              <p className="text-sm font-extrabold text-[#075985]">Tổng đài Bảo vệ Trẻ em 111</p>
              <p className="text-xs text-[#0C4A6E]/80">Miễn phí 24/7 • Tư vấn &amp; hỗ trợ trẻ em</p>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
