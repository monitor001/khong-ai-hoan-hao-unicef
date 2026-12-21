interface ProgressBarProps {
  value: number;
  max: number;
  tone?: 'brand' | 'indigo' | 'amber' | 'teal' | 'success';
  label?: string;
  showCount?: boolean;
  size?: 'sm' | 'md';
}

const TONE_MAP: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  brand: 'bg-[#0077C8]',
  indigo: 'bg-[#4F46E5]',
  amber: 'bg-[#C2410C]',
  teal: 'bg-[#0F766E]',
  success: 'bg-[#15803D]',
};

export function ProgressBar({
  value,
  max,
  tone = 'brand',
  label,
  showCount = true,
  size = 'md',
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className="w-full">
      {(label || showCount) && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
          {label ? <span className="font-medium text-slate-600">{label}</span> : <span />}
          {showCount && (
            <span className="font-semibold text-slate-700">
              {value}/{max} ({pct}%)
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full overflow-hidden rounded-full bg-slate-200/80 ${
          size === 'sm' ? 'h-2' : 'h-2.5'
        }`}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${TONE_MAP[tone]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
