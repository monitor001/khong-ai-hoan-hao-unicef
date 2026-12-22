import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Gamepad2,
  GraduationCap,
  Heart,
  Home,
  Lightbulb,
  MessageCircle,
  Package,
  Printer,
  Sparkles,
  Stethoscope,
  Target,
  Users,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { KidQuizWidget } from '../components/co-learning/KidQuizWidget';
import { StoryAudioButton } from '../components/co-learning/StoryAudioButton';
import { BreathingTimer } from '../components/toolkit/BreathingTimer';
import { BookBadge } from '../components/ui/BookBadge';
import { CO_LEARNING_LESSONS } from '../data/coLearningLessons';
import { CALM_QUOTES } from '../data/habitsAndQuotes';
import { LESSONS } from '../data/lessons';
import { SCENARIOS } from '../data/scenarios';

interface CoLearningLessonPageProps {
  lessonId: string;
  earnedStars: number;
  savedQuizAnswers?: Record<string, string>;
  isCompleted: boolean;
  onEarnStars: (
    lessonId: string,
    stars: number,
    totalQuizzes: number,
    answers: Record<string, string>
  ) => void;
  onToggleComplete: (lessonId: string) => void;
  onNavigate: (path: string) => void;
}

export function CoLearningLessonPage({
  lessonId,
  earnedStars,
  savedQuizAnswers,
  isCompleted,
  onEarnStars,
  onToggleComplete,
  onNavigate,
}: CoLearningLessonPageProps) {
  const [lessonPlanOpen, setLessonPlanOpen] = useState(false);
  const [storyPromptsOpen, setStoryPromptsOpen] = useState(false);
  const [selectedAgeIdx, setSelectedAgeIdx] = useState(1);
  const [parentCornerOpen, setParentCornerOpen] = useState(false);

  const index = CO_LEARNING_LESSONS.findIndex((l) => l.id === lessonId);
  const lesson = index >= 0 ? CO_LEARNING_LESSONS[index] : undefined;

  if (!lesson) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#E8E3DA] bg-white p-8 text-center">
        <p className="text-lg font-extrabold text-slate-900">
          Không tìm thấy bài học này
        </p>
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0077C8] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại Lộ trình 12 Bài Học
        </button>
      </div>
    );
  }

  const prevLesson = index > 0 ? CO_LEARNING_LESSONS[index - 1] : undefined;
  const nextLesson =
    index < CO_LEARNING_LESSONS.length - 1
      ? CO_LEARNING_LESSONS[index + 1]
      : undefined;

  const plan = lesson.lessonPlan;
  const relatedParentLessons = (plan?.relatedParentLessonIds ?? [])
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));
  const relatedScenarios = (plan?.relatedScenarioIds ?? [])
    .map((id) => SCENARIOS.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const activeAdaptation =
    plan?.ageAdaptations[selectedAgeIdx] ?? plan?.ageAdaptations[0];

  return (
    <article className="mx-auto max-w-4xl space-y-7">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('#/')}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 text-sm font-bold text-slate-600 hover:bg-[#F3EFE6] hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Lộ trình 12 Bài Học
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <BookBadge bookId={lesson.bookId} size="md" />
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-extrabold text-white">
            Bài {lesson.lessonNumber} / {CO_LEARNING_LESSONS.length}
          </span>
          <span className="rounded-full border border-[#E6E0D4] bg-white px-3 py-1 text-xs font-bold text-slate-600">
            {lesson.ageRange}
          </span>
          {plan && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#BAE0FA] bg-[#EBF5FC] px-3 py-1 text-xs font-bold text-[#0077C8]">
              <Clock className="h-3.5 w-3.5" />
              {plan.durationMinutes}
            </span>
          )}
        </div>
      </div>

      {/* LESSON PLAN ACCORDION FOR PARENTS & EDUCATORS */}
      {plan && (
        <section className="overflow-hidden rounded-3xl border border-[#D8E7F5] bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
            <button
              type="button"
              onClick={() => setLessonPlanOpen((prev) => !prev)}
              className="flex flex-1 items-start gap-3 text-left"
              aria-expanded={lessonPlanOpen}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4338CA]">
                <ClipboardList className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-extrabold tracking-wider text-[#4338CA] uppercase">
                  Giáo án chuẩn sư phạm • Dành cho Bố Mẹ &amp; Giáo viên
                </p>
                <h2 className="mt-0.5 text-sm font-extrabold text-slate-900 sm:text-base">
                  Mục tiêu bài học, gợi ý tập huấn &amp; thử thách tại nhà
                </h2>
                <p className="text-xs text-slate-500">
                  Đối chiếu sách gốc UNICEF: {plan.pdfPageRefs}
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              {lessonPlanOpen && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E6E0D4] bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-[#FAF8F4] print:hidden"
                >
                  <Printer className="h-3.5 w-3.5" />
                  In giáo án
                </button>
              )}
              <button
                type="button"
                onClick={() => setLessonPlanOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] hover:bg-[#E0E7FF]"
              >
                {lessonPlanOpen ? 'Thu gọn' : 'Xem giáo án'}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    lessonPlanOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {lessonPlanOpen && (
            <div className="space-y-5 border-t border-[#E8E3DA] bg-[#FCFDFE] p-5 sm:p-7">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC]/55 p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#0077C8]">
                    <Target className="h-4 w-4" />
                    Mục tiêu dành cho Bé
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-800">
                    {plan.kidObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077C8]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF]/55 p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#4338CA]">
                    <GraduationCap className="h-4 w-4" />
                    Mục tiêu cho Bố Mẹ / Người hướng dẫn
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-800">
                    {plan.parentObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4338CA]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4]/80 p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#15803D] uppercase">
                    <Home className="h-4 w-4" />
                    Hoạt động nối dài tại nhà (7 ngày)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {plan.homeExtension}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/85 p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#B45309] uppercase">
                    <Users className="h-4 w-4" />
                    Gợi ý cho Giáo viên / Tập huấn viên
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800">
                    {plan.facilitatorTip}
                  </p>
                </div>
              </div>

              {(relatedParentLessons.length > 0 || relatedScenarios.length > 0) && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[#E8E3DA] pt-4">
                  <span className="text-xs font-extrabold text-slate-500 uppercase">
                    Học liệu liên kết:
                  </span>
                  {relatedParentLessons.map((pl) => (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => onNavigate(`#/books/${pl.bookId}/${pl.id}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#BAE0FA] bg-white px-3 py-1 text-xs font-bold text-[#0077C8] hover:bg-[#EBF5FC]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Đọc sâu: {pl.title}
                    </button>
                  ))}
                  {relatedScenarios.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => onNavigate('#/scenarios')}
                      className="inline-flex items-center gap-1 rounded-full border border-[#FED7AA] bg-white px-3 py-1 text-xs font-bold text-[#C2410C] hover:bg-[#FFF7ED]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Tình huống: {sc.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* STAGE 1: CRISP ILLUSTRATION + STORYBOOK + READ ALOUD */}
      <section className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-sm">
        {/* Large Sharp Storybook Illustration */}
        <div className="relative bg-[#F3EFE6]">
          <img
            src={lesson.illustrationPath}
            alt={lesson.illustrationAlt}
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="absolute right-3 bottom-3 rounded-full bg-white/92 px-3 py-1 text-xs font-extrabold text-slate-800 shadow-xs backdrop-blur-xs">
            {lesson.stickerEmoji} Huy hiệu: {lesson.stickerName}
          </div>
        </div>

        {/* Storybook text + TTS button */}
        <div className="p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#0077C8] uppercase">
                <BookOpen className="h-4 w-4" />
                Chặng 1 • Xem tranh &amp; Nghe kể chuyện cùng con
              </p>
              <h1 className="mt-1.5 text-2xl leading-snug font-extrabold text-slate-900 sm:text-3xl">
                Bài {lesson.lessonNumber}: {lesson.title}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">
                {lesson.kidSubtitle}
              </p>
            </div>

            <div className="shrink-0">
              <StoryAudioButton
                lessonId={lesson.id}
                title={lesson.storyTitle}
                paragraphs={lesson.storyParagraphs}
              />
            </div>
          </div>

          {plan?.warmupQuestion && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/80 px-4 py-3 text-sm text-slate-800">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
              <p>
                <strong className="font-extrabold text-[#B45309]">
                  Câu hỏi khởi động trước khi kể chuyện:
                </strong>{' '}
                “{plan.warmupQuestion}”
              </p>
            </div>
          )}

          <div className="mt-5 rounded-3xl border border-[#E6E0D4] bg-[#FAF8F4] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0077C8]">
              <Heart className="h-5 w-5 fill-rose-400 text-rose-500" />
              {lesson.storyTitle}
            </h2>
            <div className="mt-3.5 space-y-3.5 text-base leading-[1.85] text-slate-800 sm:text-[17px]">
              {lesson.storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {plan && plan.storyReadPrompts.length > 0 && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#E6E0D4] bg-white">
              <button
                type="button"
                onClick={() => setStoryPromptsOpen((prev) => !prev)}
                className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-extrabold text-[#0077C8] hover:bg-[#FAF8F4] sm:text-sm"
                aria-expanded={storyPromptsOpen}
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  Gợi ý {plan.storyReadPrompts.length} điểm dừng tương tác khi bố mẹ đọc cùng con
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    storyPromptsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {storyPromptsOpen && (
                <ol className="space-y-2 border-t border-[#E8E3DA] bg-[#FDFCFA] px-4 py-3.5 text-sm leading-relaxed text-slate-700">
                  {plan.storyReadPrompts.map((prompt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF5FC] text-xs font-extrabold text-[#0077C8]">
                        {idx + 1}
                      </span>
                      <span>{prompt}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </section>

      {/* STAGE 2: INTERACTIVE KID QUIZ & STARS */}
      <KidQuizWidget
        key={lesson.id}
        quizzes={lesson.kidQuizzes}
        stickerEmoji={lesson.stickerEmoji}
        stickerName={lesson.stickerName}
        earnedStars={earnedStars}
        initialAnswers={savedQuizAnswers}
        onEarnStars={(stars, totalQuizzes, answers) =>
          onEarnStars(lesson.id, stars, totalQuizzes, answers)
        }
      />

      {/* STAGE 3: 5-MINUTE REAL-LIFE PLAY FROM UNICEF BOOK */}
      <section className="rounded-3xl border-2 border-[#C7D2FE] bg-gradient-to-b from-[#EEF2FF]/70 to-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#4338CA] uppercase">
              <Gamepad2 className="h-4 w-4" />
              Chặng 3 • Rời màn hình &amp; Chơi cùng nhau ngoài đời
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
              {lesson.realLifePlay.title}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#4338CA] ring-1 ring-[#C7D2FE]">
            <Clock className="h-3.5 w-3.5" />
            {lesson.realLifePlay.duration}
          </span>
        </div>

        <p className="mt-3 flex items-start gap-2 rounded-2xl bg-white/90 p-3.5 text-sm font-medium text-slate-700 ring-1 ring-[#E0E7FF]">
          <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
          <span>
            <strong className="text-slate-900">Chuẩn bị cực đơn giản:</strong>{' '}
            {lesson.realLifePlay.materials}
          </span>
        </p>

        <ol className="mt-4 space-y-2.5">
          {lesson.realLifePlay.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm leading-relaxed text-slate-800 shadow-2xs ring-1 ring-indigo-100 sm:text-base"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-extrabold text-white">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        {/* Age-Specific Adaptations from UNICEF Original Book */}
        {plan && plan.ageAdaptations.length > 0 && activeAdaptation && (
          <div className="mt-5 rounded-2xl border border-[#C7D2FE] bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-extrabold tracking-wide text-[#4338CA] uppercase">
                Điều chỉnh trò chơi theo đúng độ tuổi của con (Sách gốc UNICEF)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {plan.ageAdaptations.map((ad, idx) => (
                  <button
                    key={ad.ageGroup}
                    type="button"
                    onClick={() => setSelectedAgeIdx(idx)}
                    className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                      selectedAgeIdx === idx
                        ? 'bg-[#4338CA] text-white shadow-2xs'
                        : 'border border-[#E0E7FF] bg-[#EEF2FF]/70 text-[#4338CA] hover:bg-[#E0E7FF]'
                    }`}
                  >
                    {ad.ageGroup}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
              <strong className="text-[#3730A3]">{activeAdaptation.ageGroup}:</strong>{' '}
              {activeAdaptation.guidance}
            </p>
          </div>
        )}

        {/* Inline Interactive Bubble Breathing for Lesson 6 */}
        {lesson.realLifePlay.includeBubbleBreathing && (
          <div className="mt-6">
            <BreathingTimer quotes={CALM_QUOTES} />
          </div>
        )}
      </section>

      {/* STAGE 4: COLLAPSIBLE PARENT CORNER (UNICEF SCIENCE) */}
      <section className="overflow-hidden rounded-3xl border border-[#E8E3DA] bg-white shadow-xs">
        <button
          type="button"
          onClick={() => setParentCornerOpen((prev) => !prev)}
          className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF8F4] sm:px-7"
          aria-expanded={parentCornerOpen}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EBF5FC] text-[#0077C8]">
              <Lightbulb className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#0077C8] uppercase">
                Chặng 4 • Góc nhỏ dành riêng cho Bố Mẹ
              </p>
              <h2 className="mt-0.5 text-base font-extrabold text-slate-900 sm:text-lg">
                Kiến thức khoa học UNICEF, Nên làm / Nên tránh &amp; Câu nói mẫu
              </h2>
              <p className="text-xs text-slate-500">
                Nguồn: {lesson.parentCorner.unicefSource}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-[#E6E0D4]">
            {parentCornerOpen ? 'Thu gọn' : 'Mở xem'}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                parentCornerOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {parentCornerOpen && (
          <div className="space-y-5 border-t border-[#E8E3DA] bg-[#FDFCFA] p-5 sm:p-7">
            <div className="rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC]/70 p-4 text-sm leading-relaxed font-semibold text-slate-800 sm:text-base">
              💡 {lesson.parentCorner.keyInsight}
            </div>

            <div>
              <h3 className="text-sm font-extrabold tracking-wide text-slate-700 uppercase">
                Điểm cốt lõi từ sách gốc UNICEF
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                {lesson.parentCorner.corePoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077C8]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#15803D]">
                  <CheckCircle2 className="h-4 w-4" />
                  Bố mẹ nên làm
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                  {lesson.parentCorner.doList.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
                <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#C2410C]">
                  <XCircle className="h-4 w-4" />
                  Bố mẹ nên tránh
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                  {lesson.parentCorner.dontList.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] uppercase">
                <Sparkles className="h-4 w-4" />
                Câu nói mẫu ấm áp bố mẹ có thể nói với con
              </p>
              <p className="mt-1.5 text-sm font-semibold italic text-slate-900 sm:text-base">
                “{lesson.parentCorner.samplePhrase}”
              </p>
              {lesson.parentCorner.additionalSamplePhrases &&
                lesson.parentCorner.additionalSamplePhrases.length > 0 && (
                  <ul className="mt-3 space-y-2 border-t border-[#FDE68A]/80 pt-3">
                    {lesson.parentCorner.additionalSamplePhrases.map((phrase, idx) => (
                      <li
                        key={idx}
                        className="text-sm font-medium italic text-slate-800"
                      >
                        “{phrase}”
                      </li>
                    ))}
                  </ul>
                )}
            </div>

            {lesson.parentCorner.medicalNotice && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm text-[#7F1D1D]">
                <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" />
                <p>{lesson.parentCorner.medicalNotice}</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* LESSON COMPLETION & NEXT/PREV NAVIGATION */}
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
          {isCompleted
            ? `Cả nhà đã hoàn thành Bài ${lesson.lessonNumber} ✓`
            : `Đánh dấu cả nhà đã học xong Bài ${lesson.lessonNumber}`}
        </button>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/lesson/${prevLesson.id}`)}
              className="flex min-h-[48px] w-full min-w-0 items-center gap-2 rounded-xl border border-[#E6E0D4] bg-[#FAF8F4] px-4 py-2.5 text-left text-sm font-bold text-slate-700 hover:bg-[#F3EFE6]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="truncate">
                Bài {prevLesson.lessonNumber}: {prevLesson.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigate(`#/lesson/${nextLesson.id}`)}
              className="flex min-h-[48px] w-full min-w-0 items-center justify-end gap-2 rounded-xl border border-[#BAE0FA] bg-[#EBF5FC] px-4 py-2.5 text-right text-sm font-bold text-[#0077C8] hover:bg-[#D7ECFA]"
            >
              <span className="truncate">
                Bài {nextLesson.lessonNumber}: {nextLesson.title}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('#/')}
              className="flex min-h-[48px] w-full min-w-0 items-center justify-end gap-2 rounded-xl border border-[#86EFAC] bg-[#F0FDF4] px-4 py-2.5 text-right text-sm font-bold text-[#15803D] hover:bg-[#DCFCE7]"
            >
              <span className="truncate">Xem Bảng Sao hoàn thành 12 Bài!</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
