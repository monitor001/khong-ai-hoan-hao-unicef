import { Check, RotateCcw, ShieldCheck } from 'lucide-react';
import { SAFETY_CATEGORIES, SAFETY_CHECKLIST } from '../../data/safetyChecklist';
import { ProgressBar } from '../ui/ProgressBar';

interface SafetyChecklistTabProps {
  checkedIds: string[];
  onToggle: (id: string) => void;
  onReset: () => void;
}

export function SafetyChecklistTab({
  checkedIds,
  onToggle,
  onReset,
}: SafetyChecklistTabProps) {
  const total = SAFETY_CHECKLIST.length;
  const doneCount = checkedIds.filter((id) =>
    SAFETY_CHECKLIST.some((item) => item.id === id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Summary bar */}
      <div className="rounded-3xl border border-[#99F6E4] bg-gradient-to-r from-[#F0FDFA] to-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Kiểm tra an toàn ngôi nhà &amp; môi trường xung quanh
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Hầu hết tai nạn thương tích ở trẻ đều có thể phòng tránh. Hãy rà soát định kỳ mỗi
                khi con bước sang giai đoạn biết lẫy, biết bò hay tập đi.
              </p>
            </div>
          </div>

          {doneCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Kiểm tra lại từ đầu
            </button>
          )}
        </div>

        <div className="mt-5">
          <ProgressBar
            value={doneCount}
            max={total}
            tone="teal"
            label={`Đã rà soát an toàn cho con`}
          />
        </div>
      </div>

      {/* Category blocks */}
      <div className="grid gap-5 md:grid-cols-2">
        {SAFETY_CATEGORIES.map((cat) => {
          const items = SAFETY_CHECKLIST.filter((item) => item.categoryId === cat.id);
          const catDone = items.filter((item) => checkedIds.includes(item.id)).length;

          return (
            <section
              key={cat.id}
              className="flex flex-col rounded-2xl border border-[#E8E3DA] bg-white p-5 shadow-xs"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{cat.label}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">{cat.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F0FDFA] px-2.5 py-1 text-xs font-bold text-[#0F766E]">
                  {catDone}/{items.length}
                </span>
              </div>

              <ul className="space-y-2.5">
                {items.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onToggle(item.id)}
                        className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                          checked
                            ? 'border-[#99F6E4] bg-[#F0FDFA]/70 text-slate-600'
                            : 'border-[#E8E3DA] bg-[#FAF8F4]/50 text-slate-800 hover:bg-[#FAF8F4]'
                        }`}
                        role="checkbox"
                        aria-checked={checked}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            checked
                              ? 'border-[#0F766E] bg-[#0F766E] text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <div className="flex-1">
                          <span
                            className={`block text-sm leading-snug ${
                              checked ? 'line-through decoration-teal-600/50' : 'font-medium'
                            }`}
                          >
                            {item.text}
                          </span>
                          {item.ageNote && (
                            <span className="mt-1 inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200/80">
                              {item.ageNote}
                            </span>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
