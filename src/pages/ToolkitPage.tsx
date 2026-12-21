import { AlertOctagon, ShieldCheck, Stethoscope, Wind } from 'lucide-react';
import { CALM_EMERGENCY_STEPS, CALM_QUOTES } from '../data/habitsAndQuotes';
import type { ToolkitTabId } from '../types';
import { BreathingTimer } from '../components/toolkit/BreathingTimer';
import { HealthGuideTab } from '../components/toolkit/HealthGuideTab';
import { SafetyChecklistTab } from '../components/toolkit/SafetyChecklistTab';
import { SectionHeader } from '../components/ui/SectionHeader';

interface ToolkitPageProps {
  activeTab: ToolkitTabId;
  checkedSafetyIds: string[];
  onToggleSafety: (id: string) => void;
  onResetSafety: () => void;
  onNavigate: (path: string) => void;
}

const TABS: { id: ToolkitTabId; label: string; Icon: typeof Stethoscope }[] = [
  { id: 'health', label: 'Sức khỏe & Dấu hiệu đỏ', Icon: Stethoscope },
  { id: 'safety', label: 'Checklist An toàn', Icon: ShieldCheck },
  { id: 'calm', label: 'Góc Bình Tĩnh 60s', Icon: Wind },
];

export function ToolkitPage({
  activeTab,
  checkedSafetyIds,
  onToggleSafety,
  onResetSafety,
  onNavigate,
}: ToolkitPageProps) {
  return (
    <div>
      <SectionHeader
        eyebrow="Bộ công cụ thực hành nhanh"
        title="Cẩm nang Sức khỏe, An toàn & Bình tĩnh"
        description="Tra cứu nhanh những tình huống cần thiết nhất: nhận biết dấu hiệu bệnh cần đi khám, rà soát an toàn ngôi nhà và lấy lại bình tĩnh trong 60 giây khi bạn căng thẳng."
      />

      {/* 3 prominent tabs */}
      <div className="mb-6 grid gap-2 rounded-2xl border border-[#E6E0D4] bg-white p-1.5 sm:grid-cols-3">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(`#/toolkit/${id}`)}
              className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
                active
                  ? id === 'health'
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : id === 'safety'
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'bg-[#0077C8] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-[#FAF8F4] hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'health' && <HealthGuideTab />}

      {activeTab === 'safety' && (
        <SafetyChecklistTab
          checkedIds={checkedSafetyIds}
          onToggle={onToggleSafety}
          onReset={onResetSafety}
        />
      )}

      {activeTab === 'calm' && (
        <div className="mx-auto max-w-3xl space-y-8">
          <BreathingTimer quotes={CALM_QUOTES} />

          {/* 4 Emergency Steps from Behaviour book ("Sometimes I Get So Mad") */}
          <section className="rounded-3xl border border-[#FED7AA] bg-white p-6 shadow-xs sm:p-7">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C]">
                <AlertOctagon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Khi cơn tức giận dâng trào — 4 bước giữ an toàn cho cả bạn và con
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Từ sách <strong>Hành vi (Không Ai Hoàn Hảo)</strong>: Mọi cha mẹ đôi lúc đều
                  thấy kiệt sức và nổi giận. Nhận diện cơn giận và tạm dừng đúng lúc là hành động
                  dũng cảm, bảo vệ con tốt nhất.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {CALM_EMERGENCY_STEPS.map((step, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4] p-4"
                >
                  <p className="text-xs font-extrabold text-[#C2410C] uppercase">
                    Bước {i + 1}
                  </p>
                  <h3 className="mt-1 text-sm font-extrabold text-slate-900 sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
