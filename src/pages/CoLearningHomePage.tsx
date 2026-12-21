import {
  AlertTriangle,
  ArrowRight,
  Baby,
  BookOpen,
  MessageCircleHeart,
  NotebookPen,
  PhoneCall,
  PlayCircle,
  Sparkles,
  Star,
  Trophy,
  Wind,
} from 'lucide-react';
import { useState } from 'react';
import { LessonCard } from '../components/co-learning/LessonCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import {
  CO_LEARNING_LESSONS,
  HERO_ILLUSTRATION,
} from '../data/coLearningLessons';
import { SCENARIOS } from '../data/scenarios';
import type { BookId, UserProgressState } from '../types';

interface CoLearningHomePageProps {
  progress: UserProgressState;
  onNavigate: (path: string) => void;
}

type BookTab = 'all' | BookId;

const BOOK_SECTIONS: {
  id: BookId;
  code: string;
  title: string;
  subtitle: string;
  badgeColor: string;
}[] = [
  {
    id: 'tri-tue',
    code: 'PHẦN A • SÁCH TRÍ TUỆ',
    title: 'Khám phá thế giới & Vui chơi để lớn khôn (Bài 1 – 4)',
    subtitle: 'Sự gắn bó, chiếc túi khám phá 3 giác quan, kể chuyện không màn hình và đồ chơi tự làm.',
    badgeColor: 'text-[#4338CA] bg-[#EEF2FF] border-[#C7D2FE]',
  },
  {
    id: 'hanh-vi',
    code: 'PHẦN B • SÁCH HÀNH VI',
    title: 'Hiểu cảm xúc & Cư xử dịu dàng (Bài 5 – 8)',
    subtitle: 'Gọi tên cảm xúc, phép màu thổi bong bóng hạ giận, bàn tay dịu dàng và chọn hai điều hay.',
    badgeColor: 'text-[#C2410C] bg-[#FFF7ED] border-[#FED7AA]',
  },
  {
    id: 'suc-khoe',
    code: 'PHẦN C • SÁCH SỨC KHỎE',
    title: 'Cơ thể khỏe mạnh & Bảo vệ bản thân (Bài 9 – 12)',
    subtitle: 'Đĩa cơm cầu vồng 4 màu, siêu nhân rửa tay 6 bước, thám tử an toàn và 3 bước KHÔNG – BỎ ĐI – KỂ LẠI.',
    badgeColor: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]',
  },
];

export function CoLearningHomePage({
  progress,
  onNavigate,
}: CoLearningHomePageProps) {
  const [activeTab, setActiveTab] = useState<BookTab>('all');

  const totalStarsMax = CO_LEARNING_LESSONS.reduce(
    (sum, l) => sum + l.kidQuizzes.length,
    0
  );
  const totalStarsEarned = CO_LEARNING_LESSONS.reduce(
    (sum, l) => sum + (progress.earnedLessonStars[l.id] ?? 0),
    0
  );
  const completedCoLessons = CO_LEARNING_LESSONS.filter((l) =>
    progress.completedLessonIds.includes(l.id)
  ).length;

  const nextLesson =
    CO_LEARNING_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ??
    CO_LEARNING_LESSONS[0];

  const visibleSections =
    activeTab === 'all'
      ? BOOK_SECTIONS
      : BOOK_SECTIONS.filter((s) => s.id === activeTab);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* HERO WITH CRISP FULL STORYBOOK ILLUSTRATION */}
      <section className="overflow-hidden rounded-3xl border border-[#E6E0D4] bg-gradient-to-br from-[#EBF5FC] via-[#FAF8F4] to-[#FFF7ED] p-5 shadow-xs sm:p-8 lg:p-10">
        <div className="grid items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE0FA] bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#0077C8]">
              <Sparkles className="h-3.5 w-3.5" />
              Lộ trình 12 Bài Học Minh Họa • Bố Mẹ &amp; Con Cùng Học (0–8 Tuổi)
            </span>

            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Cùng con đọc tranh,{' '}
              <span className="text-[#0077C8]">chơi vui và lớn khôn</span> mỗi ngày
            </h1>

            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              Chuyển thể từ 3 cuốn sách{' '}
              <strong className="font-semibold text-slate-800">
                “Không Ai Hoàn Hảo” (UNICEF Việt Nam)
              </strong>{' '}
              thành 12 bài học tranh vẽ sắc nét, có{' '}
              <strong className="font-semibold text-slate-800">giọng đọc kể chuyện</strong>,{' '}
              <strong className="font-semibold text-slate-800">trò chơi nhận Sao</strong> cho bé
              và <strong className="font-semibold text-slate-800">Góc Bố Mẹ</strong> gọn gàng.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => onNavigate(`#/lesson/${nextLesson.id}`)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#0077C8] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-[#0063A8] active:scale-[0.98]"
                >
                  <PlayCircle className="h-5 w-5" />
                  {completedCoLessons === 0
                    ? `Bắt đầu Bài 1 cùng con`
                    : `Học tiếp Bài ${nextLesson.lessonNumber}`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('#/toolkit/calm')}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-3 text-sm font-bold text-[#0F766E] transition-colors hover:bg-[#CCFBF1]"
              >
                <Wind className="h-4 w-4" />
                Thổi bong bóng bình tĩnh 60s
              </button>
            </div>
          </div>

          {/* Crisp 16:9 Storybook Hero Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-md">
              <img
                src={HERO_ILLUSTRATION}
                alt="Gia đình Việt Nam gồm bố mẹ và hai em bé cùng đọc sách tranh và chơi xếp gỗ ấm áp"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-center text-xs font-medium italic text-slate-500">
              “Không có cha mẹ hoàn hảo, không có con cái hoàn hảo — chỉ cần yêu thương và đồng hành
              cùng nhau mỗi ngày.”
            </p>
          </div>
        </div>
      </section>

      {/* KID'S STAR & STICKER BOARD */}
      <section className="rounded-3xl border-2 border-[#FDE68A] bg-gradient-to-r from-[#FFFBEB] via-white to-[#F0FDF4] p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-white shadow-xs">
              <Trophy className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Bảng Sao &amp; Bộ Sưu Tập Sticker của Bé
              </h2>
              <p className="text-xs text-slate-600 sm:text-sm">
                Hoàn thành thử thách trong mỗi bài để mở khóa đủ 12 Sticker siêu dễ thương nhé!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-200 bg-white px-4 py-2 shadow-2xs">
              <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
              <span className="text-base font-extrabold text-amber-800">
                {totalStarsEarned}/{totalStarsMax} Sao
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-200 bg-white px-4 py-2 shadow-2xs">
              <span className="text-base font-extrabold text-emerald-700">
                {completedCoLessons}/{CO_LEARNING_LESSONS.length} Bài
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <ProgressBar
            value={completedCoLessons}
            max={CO_LEARNING_LESSONS.length}
            tone="success"
            showCount={false}
            size="sm"
          />
        </div>

        {/* 12 Sticker Slots */}
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {CO_LEARNING_LESSONS.map((lesson) => {
            const unlocked =
              progress.completedLessonIds.includes(lesson.id) ||
              (progress.earnedLessonStars[lesson.id] ?? 0) >= lesson.kidQuizzes.length;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onNavigate(`#/lesson/${lesson.id}`)}
                title={`Bài ${lesson.lessonNumber}: ${lesson.stickerName}`}
                className={`flex flex-col items-center justify-center rounded-2xl border p-2 transition-all hover:-translate-y-0.5 ${
                  unlocked
                    ? 'border-[#86EFAC] bg-[#F0FDF4] shadow-2xs'
                    : 'border-dashed border-slate-200 bg-white/70 opacity-65 hover:opacity-100'
                }`}
              >
                <span
                  className={`text-2xl leading-none ${unlocked ? '' : 'grayscale opacity-50'}`}
                  aria-hidden="true"
                >
                  {lesson.stickerEmoji}
                </span>
                <span className="mt-1 text-[10px] font-bold text-slate-600">
                  Bài {lesson.lessonNumber}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 12-LESSON ILLUSTRATED ROADMAP */}
      <section id="lo-trinh-12-bai" className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[#0077C8] uppercase">
              Lộ trình học tập từng bài rõ nét
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              12 Bài Học Minh Họa Cùng Con
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chọn 1 bài mỗi tối để cả nhà cùng xem tranh, nghe kể chuyện và chơi trò nhỏ 5 phút.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'Tất cả (12 bài)' },
                { id: 'tri-tue', label: 'Trí tuệ (1–4)' },
                { id: 'hanh-vi', label: 'Hành vi (5–8)' },
                { id: 'suc-khoe', label: 'Sức khỏe (9–12)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  activeTab === tab.id
                    ? tab.id === 'tri-tue'
                      ? 'bg-[#4F46E5] text-white'
                      : tab.id === 'hanh-vi'
                        ? 'bg-[#C2410C] text-white'
                        : tab.id === 'suc-khoe'
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-slate-900 text-white'
                    : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Lesson Sections */}
        {visibleSections.map((sec) => {
          const lessons = CO_LEARNING_LESSONS.filter((l) => l.bookId === sec.id);
          return (
            <div key={sec.id} className="space-y-4">
              <div className="flex flex-col gap-1 border-b border-[#E6E0D4] pb-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-extrabold ${sec.badgeColor}`}
                  >
                    {sec.code}
                  </span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                    {sec.title}
                  </h3>
                  <p className="text-sm text-slate-600">{sec.subtitle}</p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    earnedStars={progress.earnedLessonStars[lesson.id] ?? 0}
                    isCompleted={progress.completedLessonIds.includes(lesson.id)}
                    onSelect={() => onNavigate(`#/lesson/${lesson.id}`)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* PARENT TOOLS & EMERGENCY RESCUE STRIP */}
      <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 shadow-xs sm:p-7">
        <p className="text-xs font-extrabold tracking-wider text-slate-500 uppercase">
          Góc công cụ mở rộng dành riêng cho Bố Mẹ
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => onNavigate('#/ages')}
            className="flex items-start gap-3 rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#0077C8] hover:bg-[#EBF5FC]/50"
          >
            <Baby className="mt-0.5 h-5 w-5 shrink-0 text-[#0077C8]" />
            <div>
              <p className="text-sm font-extrabold text-slate-900">Bản đồ 0 – 8 tuổi</p>
              <p className="mt-0.5 text-xs text-slate-600">
                Mốc phát triển, kỳ vọng hợp lý &amp; đồ chơi từng tuổi
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/scenarios')}
            className="flex items-start gap-3 rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#C2410C] hover:bg-[#FFF7ED]/70"
          >
            <MessageCircleHeart className="mt-0.5 h-5 w-5 shrink-0 text-[#C2410C]" />
            <div>
              <p className="text-sm font-extrabold text-slate-900">
                {SCENARIOS.length} Tình huống thực tế
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                Thực hành xử lý ăn vạ, cắn bạn, sốt, tiêu chảy, phản vệ, bảo vệ trẻ 111
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/books')}
            className="flex items-start gap-3 rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#4F46E5] hover:bg-[#EEF2FF]/60"
          >
            <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" />
            <div>
              <p className="text-sm font-extrabold text-slate-900">Cẩm nang 3 Cuốn Sách</p>
              <p className="mt-0.5 text-xs text-slate-600">
                18 bài đọc sâu cho phụ huynh &amp; tải PDF gốc UNICEF
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/tracker')}
            className="flex items-start gap-3 rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4 text-left transition-colors hover:border-[#0F766E] hover:bg-[#F0FDFA]/60"
          >
            <NotebookPen className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
            <div>
              <p className="text-sm font-extrabold text-slate-900">Nhật ký &amp; Thói quen</p>
              <p className="mt-0.5 text-xs text-slate-600">
                12 thói quen tích cực &amp; khoảnh khắc nhỏ tự hào
              </p>
            </div>
          </button>
        </div>

        {/* Emergency Health & 111 strip */}
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate('#/toolkit/health')}
            className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-left transition-colors hover:bg-[#FEE2E2]"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 text-[#DC2626]" />
            <div>
              <p className="text-sm font-extrabold text-[#991B1B]">
                Tra cứu Sức khỏe &amp; Dấu hiệu cần đi khám ngay
              </p>
              <p className="text-xs text-[#7F1D1D]/80">
                Sốt, tiêu chảy (Oresol), ho, khóc dạ đề, phản vệ &amp; Checklist an toàn nhà ở
              </p>
            </div>
          </button>

          <a
            href="tel:111"
            className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC] px-4 py-3 text-left transition-colors hover:bg-[#D7ECFA]"
          >
            <PhoneCall className="h-5 w-5 shrink-0 text-[#0077C8]" />
            <div>
              <p className="text-sm font-extrabold text-[#075985]">
                Tổng đài Quốc gia Bảo vệ Trẻ em: 111
              </p>
              <p className="text-xs text-[#0C4A6E]/80">
                Miễn phí 24/7 • Tư vấn, hỗ trợ và bảo vệ trẻ em
              </p>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
