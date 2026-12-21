import {
  Baby,
  Brain,
  CheckCircle2,
  Gamepad2,
  HeartHandshake,
  Info,
  Package,
  ShieldPlus,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { AGE_STAGES } from '../data/ageStages';
import type { AgeStageId } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';

interface AgeExplorerPageProps {
  initialStageId?: string;
  onNavigate: (path: string) => void;
}

const VALID_IDS: AgeStageId[] = ['0-1', '1-2', '2-3', '3-6', '6-8'];

export function AgeExplorerPage({ initialStageId, onNavigate }: AgeExplorerPageProps) {
  const activeStageId: AgeStageId = VALID_IDS.includes(initialStageId as AgeStageId)
    ? (initialStageId as AgeStageId)
    : '0-1';

  const [activeSubId, setActiveSubId] = useState<string>('0-6m');
  const [mobilePillar, setMobilePillar] = useState<'mind' | 'behaviour' | 'health'>('mind');

  const stage = AGE_STAGES.find((s) => s.id === activeStageId) ?? AGE_STAGES[0];
  const activeSubStage =
    stage.subStages && stage.subStages.length > 0
      ? stage.subStages.find((sub) => sub.id === activeSubId) ?? stage.subStages[0]
      : undefined;

  const displayedMind = activeSubStage
    ? [...activeSubStage.safeAndLoved, ...activeSubStage.mindAndEmotion]
    : stage.mindAndEmotion;
  const displayedActivities = activeSubStage ? activeSubStage.activities : stage.activities;
  const displayedToys = activeSubStage ? activeSubStage.toys : stage.toys;

  return (
    <div>
      <SectionHeader
        eyebrow="Bản đồ phát triển trẻ thơ"
        title="Hiểu con theo từng giai đoạn 0 – 8 tuổi"
        description="Khi hiểu rõ điều gì là bình thường ở mỗi lứa tuổi, cha mẹ sẽ bớt lo âu, không kỳ vọng quá cao và biết cách đồng hành vui vẻ cùng con."
      />

      {/* 5 Age Stage Pills */}
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {AGE_STAGES.map((s) => {
          const isActive = s.id === stage.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                onNavigate(`#/ages/${s.id}`);
              }}
              className={`min-h-[46px] shrink-0 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all ${
                isActive
                  ? 'bg-[#0077C8] text-white shadow-sm'
                  : 'border border-[#E6E0D4] bg-white text-slate-700 hover:bg-[#F3EFE6]'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Optional sub-stage toggle for 0–1 (0–6m & 6–12m from Mind book) */}
      {stage.subStages && stage.subStages.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF]/60 p-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4338CA]">
            <Baby className="h-4 w-4" />
            Chi tiết năm đầu đời (theo sách Trí tuệ):
          </span>
          {stage.subStages.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setActiveSubId(sub.id)}
              className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                activeSubStage?.id === sub.id
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-white text-[#4338CA] hover:bg-indigo-50'
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      {/* Banner: What is normal at this age? */}
      <div className="mb-6 rounded-3xl border border-[#BAE0FA] bg-gradient-to-r from-[#EBF5FC] to-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0077C8]" />
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[#0077C8] uppercase">
              Điều gì là bình thường ở giai đoạn {activeSubStage ? activeSubStage.label : stage.label}?
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900">{stage.shortTagline}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-base">
              {stage.normalAtThisAge}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Pillar Switcher */}
      <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-2xl border border-[#E6E0D4] bg-white p-1.5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePillar('mind')}
          className={`min-h-[42px] rounded-xl px-2 py-2 text-xs font-bold ${
            mobilePillar === 'mind' ? 'bg-[#4F46E5] text-white' : 'text-slate-600'
          }`}
        >
          Trí tuệ
        </button>
        <button
          type="button"
          onClick={() => setMobilePillar('behaviour')}
          className={`min-h-[42px] rounded-xl px-2 py-2 text-xs font-bold ${
            mobilePillar === 'behaviour' ? 'bg-[#C2410C] text-white' : 'text-slate-600'
          }`}
        >
          Hành vi
        </button>
        <button
          type="button"
          onClick={() => setMobilePillar('health')}
          className={`min-h-[42px] rounded-xl px-2 py-2 text-xs font-bold ${
            mobilePillar === 'health' ? 'bg-[#0F766E] text-white' : 'text-slate-600'
          }`}
        >
          Sức khỏe
        </button>
      </div>

      {/* 3 Pillars Parallel Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Pillar 1: Mind & Emotion */}
        <section
          className={`rounded-3xl border border-[#C7D2FE] bg-white p-5 shadow-xs ${
            mobilePillar !== 'mind' ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-[#EEF2FF] pb-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
              <Brain className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Trí tuệ &amp; Cảm xúc</h3>
              <p className="text-xs font-medium text-[#4338CA]">
                {activeSubStage ? `Mốc ${activeSubStage.label}` : `Mốc ${stage.label}`}
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {displayedMind.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F46E5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pillar 2: Behaviour & Reasonable Expectations */}
        <section
          className={`rounded-3xl border border-[#FED7AA] bg-white p-5 shadow-xs ${
            mobilePillar !== 'behaviour' ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-[#FFF7ED] pb-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C]">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Hành vi &amp; Kỳ vọng hợp lý
              </h3>
              <p className="text-xs font-medium text-[#C2410C]">Không kỳ vọng quá cao</p>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#15803D] uppercase">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Trẻ bắt đầu làm được
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {stage.behaviourAndExpectations.canExpect.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFF7ED] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#C2410C] uppercase">
                <XCircle className="h-3.5 w-3.5" />
                Chưa nên kỳ vọng quá mức
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                {stage.behaviourAndExpectations.doNotExpectYet.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-extrabold tracking-wide text-slate-600 uppercase">
                Gợi ý đồng hành cho cha mẹ
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {stage.behaviourAndExpectations.parentTips.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077C8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Pillar 3: Health & Safety */}
        <section
          className={`rounded-3xl border border-[#99F6E4] bg-white p-5 shadow-xs ${
            mobilePillar !== 'health' ? 'hidden lg:block' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 border-b border-[#F0FDFA] pb-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
              <ShieldPlus className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Sức khỏe &amp; An toàn</h3>
              <p className="text-xs font-medium text-[#0F766E]">Chăm sóc &amp; phòng ngừa</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {stage.healthAndSafety.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Activities & Safe Homemade Toys */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF5FC] text-[#0077C8]">
              <Gamepad2 className="h-5 w-5" />
            </span>
            <h3 className="text-base font-extrabold text-slate-900">
              Hoạt động gắn kết cùng con ({activeSubStage ? activeSubStage.label : stage.label})
            </h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {displayedActivities.map((act, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F4] p-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0077C8] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#C2410C]">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Đồ chơi an toàn &amp; tự làm từ vật dụng sẵn có
              </h3>
              <p className="text-xs text-slate-500">
                Không cần đồ chơi đắt tiền — thời gian chơi cùng cha mẹ mới là món quà lớn nhất
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
            {displayedToys.map((toy, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F4] p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]" />
                <span>{toy}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
