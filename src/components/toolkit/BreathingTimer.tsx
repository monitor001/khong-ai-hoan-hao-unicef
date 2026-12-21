import { Pause, Play, RefreshCw, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface BreathingTimerProps {
  quotes: string[];
}

type Phase = 'inhale' | 'hold' | 'exhale';

const PHASE_DURATION = 4; // 4 seconds each -> 12s per cycle -> 5 cycles = 60s
const TOTAL_CYCLES = 5;
const TOTAL_SECONDS = PHASE_DURATION * 3 * TOTAL_CYCLES; // 60s

const PHASE_CONFIG: Record<
  Phase,
  { label: string; guidance: string; scaleClass: string; ringClass: string }
> = {
  inhale: {
    label: 'Hít vào chậm rãi',
    guidance: 'Hít sâu bằng mũi, cảm nhận lồng ngực mở nhẹ...',
    scaleClass: 'scale-110',
    ringClass: 'bg-teal-500/20 border-teal-500/40',
  },
  hold: {
    label: 'Giữ nhẹ hơi thở',
    guidance: 'Thả lỏng hàm và hai vai xuống một chút...',
    scaleClass: 'scale-110',
    ringClass: 'bg-sky-500/20 border-sky-500/40',
  },
  exhale: {
    label: 'Thở ra thật êm',
    guidance: 'Thở ra chậm qua miệng, để cơn căng thẳng trôi đi...',
    scaleClass: 'scale-85',
    ringClass: 'bg-emerald-500/15 border-emerald-500/35',
  },
};

export function BreathingTimer({ quotes }: BreathingTimerProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const isCompleted = elapsed >= TOTAL_SECONDS;
  const remaining = Math.max(0, TOTAL_SECONDS - elapsed);
  const currentCycle = Math.min(TOTAL_CYCLES, Math.floor(elapsed / (PHASE_DURATION * 3)) + 1);
  const secInCycle = elapsed % (PHASE_DURATION * 3);

  const phase: Phase =
    secInCycle < PHASE_DURATION
      ? 'inhale'
      : secInCycle < PHASE_DURATION * 2
        ? 'hold'
        : 'exhale';

  const secInPhase = (secInCycle % PHASE_DURATION) + 1;
  const config = PHASE_CONFIG[phase];

  useEffect(() => {
    if (!isRunning || isCompleted) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= TOTAL_SECONDS) {
          setIsRunning(false);
          return TOTAL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, isCompleted]);

  const handleReset = () => {
    setIsRunning(false);
    setElapsed(0);
  };

  const handleToggle = () => {
    if (isCompleted) {
      setElapsed(0);
      setIsRunning(true);
    } else {
      setIsRunning((prev) => !prev);
    }
  };

  const nextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % quotes.length);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#99F6E4] bg-gradient-to-b from-[#F0FDFA] to-white p-6 text-center shadow-sm sm:p-8">
        <p className="text-xs font-bold tracking-wider text-[#0F766E] uppercase">
          Bài tập hít thở 4 – 4 – 4 • 60 giây lấy lại bình tĩnh
        </p>

        {/* Breathing circle */}
        <div className="relative mx-auto my-7 flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
          <div
            className={`absolute inset-4 rounded-full border-2 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none ${
              isRunning ? config.scaleClass : 'scale-95'
            } ${config.ringClass}`}
          />
          <div
            className={`relative flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white shadow-md ring-1 ring-teal-100 transition-transform duration-[4000ms] ease-in-out motion-reduce:transition-none sm:h-44 sm:w-44 ${
              isRunning ? config.scaleClass : 'scale-100'
            }`}
          >
            {isCompleted ? (
              <>
                <Sparkles className="mb-1 h-7 w-7 text-[#0F766E]" />
                <span className="text-base font-extrabold text-slate-900">Tuyệt vời!</span>
                <span className="mt-0.5 text-xs font-medium text-slate-500">
                  Bạn đã trọn vẹn 60 giây
                </span>
              </>
            ) : (
              <>
                <span className="text-3xl font-extrabold text-[#0F766E] tabular-nums">
                  {isRunning ? secInPhase : `${remaining}s`}
                </span>
                <span className="mt-1 px-2 text-sm font-bold text-slate-800">
                  {isRunning ? config.label : 'Sẵn sàng thở cùng nhau'}
                </span>
                <span className="mt-0.5 text-xs font-medium text-slate-500">
                  Chu kỳ {currentCycle}/{TOTAL_CYCLES}
                </span>
              </>
            )}
          </div>
        </div>

        <p className="mx-auto max-w-md text-sm font-medium text-slate-600">
          {isCompleted
            ? 'Hơi thở đã dịu lại rồi. Bạn không cần phải hoàn hảo — chỉ cần bình tĩnh và an toàn cho cả bạn lẫn con.'
            : isRunning
              ? config.guidance
              : 'Nhấn Bắt đầu, thả lỏng hai vai và hít thở chậm theo vòng tròn trong 1 phút.'}
        </p>

        {/* Progress strip (accessible fallback for reduced motion) */}
        <div className="mx-auto mt-5 max-w-sm">
          <div className="h-2 w-full overflow-hidden rounded-full bg-teal-100">
            <div
              className="h-full rounded-full bg-[#0F766E] transition-all duration-500"
              style={{ width: `${Math.round((elapsed / TOTAL_SECONDS) * 100)}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-xs font-medium text-slate-500 tabular-nums">
            <span>Đã qua: {elapsed}s</span>
            <span>Còn lại: {remaining}s</span>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0D665F]"
          >
            {isRunning ? (
              <>
                <Pause className="h-4 w-4" />
                Tạm dừng
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                {isCompleted ? 'Thở lại 60 giây' : elapsed > 0 ? 'Tiếp tục' : 'Bắt đầu 60 giây'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Đặt lại
          </button>
        </div>
      </div>

      {/* Gentle reminder quote */}
      {quotes.length > 0 && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E6E0D4] bg-[#FAF8F4] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0077C8] uppercase">
              Lời nhắc dịu dàng dành cho bạn
            </p>
            <p className="mt-1.5 text-sm font-medium italic text-slate-800 sm:text-base">
              “{quotes[quoteIdx]}”
            </p>
          </div>
          <button
            type="button"
            onClick={nextQuote}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[#E6E0D4] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Lời nhắc khác
          </button>
        </div>
      )}
    </div>
  );
}
