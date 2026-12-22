import { CheckCircle2, Sparkles, Star } from 'lucide-react';
import { useState } from 'react';
import type { KidQuizItem } from '../../types';

interface KidQuizWidgetProps {
  quizzes: KidQuizItem[];
  stickerEmoji: string;
  stickerName: string;
  earnedStars: number;
  initialAnswers?: Record<string, string>;
  onEarnStars: (stars: number, totalQuizzes: number, answers: Record<string, string>) => void;
}

export function KidQuizWidget({
  quizzes,
  stickerEmoji,
  stickerName,
  earnedStars,
  initialAnswers,
  onEarnStars,
}: KidQuizWidgetProps) {
  const [selectedByQuiz, setSelectedByQuiz] = useState<Record<string, string>>(
    () => initialAnswers ?? {}
  );

  const handlePick = (quizId: string, optionId: string) => {
    const next = { ...selectedByQuiz, [quizId]: optionId };
    setSelectedByQuiz(next);

    // Count how many quizzes currently have the recommended answer selected
    let stars = 0;
    for (const q of quizzes) {
      const pickedId = next[q.id];
      const opt = q.options.find((o) => o.id === pickedId);
      if (opt?.isRecommended) stars += 1;
    }
    onEarnStars(stars, quizzes.length, next);
  };

  const allCompleted = earnedStars >= quizzes.length;

  return (
    <section className="rounded-3xl border-2 border-[#FDE68A] bg-gradient-to-b from-[#FFFBEB] to-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#B45309] uppercase">
            <Sparkles className="h-4 w-4" />
            Chặng 2 • Bé cùng bấm với Bố / Mẹ
          </p>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Thử thách nhỏ nhận Sao thưởng!
          </h2>
        </div>

        {/* Live Stars Counter */}
        <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#FDE68A] bg-white px-4 py-2 shadow-2xs">
          {quizzes.map((q, idx) => {
            const lit = earnedStars > idx;
            return (
              <Star
                key={q.id}
                className={`h-5 w-5 transition-transform ${
                  lit
                    ? 'scale-110 fill-amber-400 text-amber-500'
                    : 'text-slate-300'
                }`}
              />
            );
          })}
          <span className="ml-1 text-xs font-extrabold text-amber-800">
            {earnedStars}/{quizzes.length} Sao
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-6">
        {quizzes.map((quiz, qIdx) => {
          const pickedId = selectedByQuiz[quiz.id];
          const pickedOpt = quiz.options.find((o) => o.id === pickedId);

          return (
            <div
              key={quiz.id}
              className="rounded-2xl border border-[#F3E8C8] bg-white p-4 sm:p-5"
            >
              <p className="text-base font-extrabold text-slate-900 sm:text-lg">
                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-sm font-extrabold text-amber-800">
                  {qIdx + 1}
                </span>
                {quiz.question}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {quiz.options.map((opt) => {
                  const isSelected = pickedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePick(quiz.id, opt.id)}
                      className={`flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4 text-center transition-all active:scale-95 ${
                        isSelected
                          ? opt.isRecommended
                            ? 'border-[#15803D] bg-[#F0FDF4] shadow-sm'
                            : 'border-[#F59E0B] bg-[#FFFBEB] shadow-sm'
                          : 'border-[#E8E3DA] bg-[#FAF8F4]/70 hover:border-[#0077C8] hover:bg-[#EBF5FC]/40'
                      }`}
                    >
                      <span className="text-4xl leading-none" role="img" aria-hidden="true">
                        {opt.emoji}
                      </span>
                      <span className="text-sm leading-snug font-bold text-slate-800">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <div
                  className={`mt-4 flex items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed font-medium sm:text-base ${
                    pickedOpt.isRecommended
                      ? 'border border-[#86EFAC] bg-[#F0FDF4] text-[#14532D]'
                      : 'border border-[#FDE68A] bg-[#FFFBEB] text-[#78350F]'
                  }`}
                >
                  <span className="mt-0.5 text-xl" aria-hidden="true">
                    {pickedOpt.isRecommended ? '🌟' : '💛'}
                  </span>
                  <div>
                    <p className="font-extrabold">
                      {pickedOpt.isRecommended
                        ? 'Hoan hô bé giỏi quá!'
                        : 'Thử lại thêm 1 lựa chọn siêu tuyệt nữa nhé!'}
                    </p>
                    <p className="mt-0.5">{pickedOpt.kidFeedback}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sticker Celebration Banner */}
      {allCompleted && (
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border-2 border-[#86EFAC] bg-[#F0FDF4] p-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-xs ring-2 ring-[#86EFAC]">
              {stickerEmoji}
            </span>
            <div>
              <p className="inline-flex items-center gap-1 text-xs font-extrabold text-[#15803D] uppercase">
                <CheckCircle2 className="h-4 w-4" />
                Bé đã mở khóa Sticker mới!
              </p>
              <h3 className="text-lg font-extrabold text-slate-900">
                Huy hiệu: {stickerName}
              </h3>
              <p className="text-sm text-slate-600">
                Bố/mẹ hãy tặng bé một cái ôm thật chặt hoặc đập tay chúc mừng nhé!
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
