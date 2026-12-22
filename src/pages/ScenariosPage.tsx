import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SCENARIOS } from '../data/scenarios';
import type { OptionQuality, Scenario, UserProgressState } from '../types';
import { BookBadge } from '../components/ui/BookBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SectionHeader } from '../components/ui/SectionHeader';

interface ScenariosPageProps {
  results: UserProgressState['scenarioResults'];
  onRecordResult: (scenarioId: string, optionId: string, quality: OptionQuality) => void;
  onNavigate: (path: string) => void;
}

const CATEGORY_LABELS: Record<Scenario['category'], string> = {
  'hanh-vi': 'Hành vi',
  'cam-xuc': 'Cảm xúc',
  'thoi-quen': 'Thói quen',
  'an-toan': 'An toàn & Sức khỏe',
};

const QUALITY_STYLE: Record<
  OptionQuality,
  { border: string; bg: string; badge: string; titleColor: string }
> = {
  optimal: {
    border: 'border-[#86EFAC]',
    bg: 'bg-[#F0FDF4]',
    badge: 'bg-[#15803D] text-white',
    titleColor: 'text-[#15803D]',
  },
  partial: {
    border: 'border-[#FDE68A]',
    bg: 'bg-[#FFFBEB]',
    badge: 'bg-[#D97706] text-white',
    titleColor: 'text-[#B45309]',
  },
  reconsider: {
    border: 'border-[#FED7AA]',
    bg: 'bg-[#FFF7ED]',
    badge: 'bg-[#C2410C] text-white',
    titleColor: 'text-[#C2410C]',
  },
};

export function ScenariosPage({
  results,
  onRecordResult,
  onNavigate,
}: ScenariosPageProps) {
  const [category, setCategory] = useState<'all' | Scenario['category']>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewOptionId, setPreviewOptionId] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const visibleScenarios =
    category === 'all'
      ? SCENARIOS
      : SCENARIOS.filter((s) => s.category === category);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleScenarios.length - 1));
  const scenario = visibleScenarios[safeIndex] ?? SCENARIOS[0];

  const savedResult = results[scenario.id];
  const currentOptionId = previewOptionId ?? savedResult?.selectedOptionId ?? null;
  const selectedOption = scenario.options.find((o) => o.id === currentOptionId);

  const completedCount = Object.keys(results).length;
  const badgeInfo =
    completedCount >= SCENARIOS.length
      ? { title: 'Bạn đồng hành Không Ai Hoàn Hảo', desc: 'Đã thực hành trọn bộ tình huống!' }
      : completedCount >= 6
        ? { title: 'Người dẫn đường bình tĩnh', desc: `Đã thực hành ${completedCount}/${SCENARIOS.length} tình huống` }
        : completedCount >= 3
          ? { title: 'Người lắng nghe kiên nhẫn', desc: `Đã thực hành ${completedCount}/${SCENARIOS.length} tình huống` }
          : null;

  const handleSelectOption = (optionId: string, quality: OptionQuality) => {
    setPreviewOptionId(optionId);
    setCopyStatus('idle');
    onRecordResult(scenario.id, optionId, quality);
  };

  const handleSwitchScenario = (nextIdx: number) => {
    setActiveIndex(nextIdx);
    setPreviewOptionId(null);
    setCopyStatus('idle');
  };

  const scheduleCopyReset = (delayMs: number) => {
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      copyTimeoutRef.current = null;
    }, delayMs);
  };

  const handleCopyPhrase = async (text: string) => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopyStatus('copied');
      scheduleCopyReset(2000);
    } else {
      setCopyStatus('manual');
      scheduleCopyReset(3500);
    }
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Thực hành không phán xét"
        title="Mô phỏng Tình huống Nuôi dạy con"
        description="Không có đáp án để chấm điểm đúng–sai khắc nghiệt. Hãy thử chọn cách ứng xử gần với bạn nhất, rồi cùng khám phá góc nhìn của con và câu nói mẫu theo tinh thần UNICEF."
      />

      {/* Progress & Encouraging Badge */}
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E8E3DA] bg-white p-5 md:col-span-2">
          <ProgressBar
            value={completedCount}
            max={SCENARIOS.length}
            tone="amber"
            label="Tiến độ thực hành tình huống"
          />
          <p className="mt-2 text-xs text-slate-500">
            Mẹo: Sau khi chọn một phương án, bạn luôn có thể bấm thử các phương án khác để so
            sánh góc nhìn sư phạm.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C2410C] text-white">
            <Award className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-bold text-[#C2410C] uppercase">Huy hiệu khích lệ</p>
            {badgeInfo ? (
              <>
                <p className="text-sm font-extrabold text-slate-900">{badgeInfo.title}</p>
                <p className="text-xs text-slate-600">{badgeInfo.desc}</p>
              </>
            ) : (
              <p className="text-xs text-slate-700">
                Thực hành <strong>3 tình huống</strong> để mở khóa huy hiệu đầu tiên!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setCategory('all');
            handleSwitchScenario(0);
          }}
          className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-bold sm:text-sm ${
            category === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
          }`}
        >
          Tất cả ({SCENARIOS.length})
        </button>
        {(Object.keys(CATEGORY_LABELS) as Scenario['category'][]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              handleSwitchScenario(0);
            }}
            className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-bold sm:text-sm ${
              category === cat
                ? 'bg-[#C2410C] text-white'
                : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Scenario Quick Switcher Dots */}
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {visibleScenarios.map((sc, i) => {
          const isDone = Boolean(results[sc.id]);
          const isCurrent = i === safeIndex;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSwitchScenario(i)}
              className={`flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                isCurrent
                  ? 'border-[#0077C8] bg-[#EBF5FC] text-[#0077C8]'
                  : isDone
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                    : 'border-[#E6E0D4] bg-white text-slate-600 hover:bg-[#FAF8F4]'
              }`}
            >
              <span>#{i + 1}</span>
              {isDone && <CheckCircle2 className="h-3.5 w-3.5" />}
            </button>
          );
        })}
      </div>

      {/* Active Scenario Card */}
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#E8E3DA] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <BookBadge bookId={scenario.relatedBookId} />
            <span className="rounded-full bg-[#FAF8F4] px-3 py-0.5 text-xs font-bold text-slate-600 ring-1 ring-[#E6E0D4]">
              Độ tuổi: {scenario.ageRange}
            </span>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Tình huống {safeIndex + 1} / {visibleScenarios.length}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
          {scenario.title}
        </h2>

        {/* Context */}
        <p className="mt-3 rounded-2xl bg-[#FAF8F4] p-4 text-sm leading-relaxed text-slate-800 sm:text-base">
          {scenario.context}
        </p>

        {/* Empathy for Parent */}
        <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed italic text-slate-600 sm:text-sm">
          <Heart className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>
            <strong className="not-italic text-slate-700">Cảm xúc của cha mẹ lúc này:</strong>{' '}
            {scenario.parentFeeling}
          </span>
        </p>

        {/* Options */}
        <div className="mt-6 space-y-3">
          <p className="text-xs font-extrabold tracking-wider text-slate-500 uppercase">
            Nếu ở trong tình huống này, bạn sẽ chọn cách nào?
          </p>
          {scenario.options.map((opt, idx) => {
            const isSelected = selectedOption?.id === opt.id;
            const letter = String.fromCharCode(65 + idx);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOption(opt.id, opt.quality)}
                className={`flex min-h-[56px] w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#0077C8] bg-[#EBF5FC]/70 ring-2 ring-[#0077C8]/20'
                    : 'border-[#E6E0D4] bg-white hover:border-slate-400 hover:bg-[#FAF8F4]'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                    isSelected ? 'bg-[#0077C8] text-white' : 'bg-[#F3EFE6] text-slate-700'
                  }`}
                >
                  {letter}
                </span>
                <span className="text-sm leading-relaxed font-medium text-slate-800 sm:text-base">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Immediate Pedagogical Feedback */}
        {selectedOption && (
          <div
            className={`mt-6 space-y-4 rounded-3xl border p-5 sm:p-6 ${
              QUALITY_STYLE[selectedOption.quality].border
            } ${QUALITY_STYLE[selectedOption.quality].bg}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className={`flex items-center gap-2 text-base font-extrabold sm:text-lg ${
                  QUALITY_STYLE[selectedOption.quality].titleColor
                }`}
              >
                <Sparkles className="h-5 w-5" />
                {selectedOption.feedbackTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewOptionId(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Thử chọn cách khác
              </button>
            </div>

            <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
              {selectedOption.explanation}
            </p>

            {/* Step 1 of 4-step UNICEF model: Why it happens */}
            <div className="rounded-2xl bg-white/85 p-4 ring-1 ring-slate-200/70">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0077C8] uppercase">
                <HelpCircle className="h-4 w-4" />
                Vì sao con hành xử như vậy? (Bước 1 — Mô hình 4 bước UNICEF)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {scenario.whyItHappens}
              </p>
            </div>

            {/* Sample Phrase Box */}
            <div className="rounded-2xl border border-[#BAE0FA] bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F766E] uppercase">
                  <Lightbulb className="h-4 w-4" />
                  Câu nói mẫu gợi ý cha mẹ có thể dùng
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyPhrase(selectedOption.samplePhrase)}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#F0FDFA] px-3 py-1.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1]"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Đã chép
                    </>
                  ) : copyStatus === 'manual' ? (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Chạm giữ để chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-sm font-semibold italic text-slate-900 sm:text-base">
                “{selectedOption.samplePhrase}”
              </p>
            </div>

            {scenario.relatedLessonId && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(`#/books/${scenario.relatedBookId}/${scenario.relatedLessonId}`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077C8] hover:underline sm:text-sm"
                >
                  <BookOpen className="h-4 w-4" />
                  Đọc thêm bài học liên quan trong Sách →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Navigation footer */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E8E3DA] pt-5">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => handleSwitchScenario(safeIndex - 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E6E0D4] bg-[#FAF8F4] px-4 py-2 text-sm font-bold text-slate-700 hover:bg-[#F3EFE6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Tình huống trước
          </button>

          <button
            type="button"
            disabled={safeIndex >= visibleScenarios.length - 1}
            onClick={() => handleSwitchScenario(safeIndex + 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0077C8] px-5 py-2 text-sm font-bold text-white hover:bg-[#0063A8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Tình huống tiếp theo
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
