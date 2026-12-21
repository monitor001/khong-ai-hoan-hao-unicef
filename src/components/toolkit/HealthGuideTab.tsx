import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Cross,
  Eye,
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  ABUSE_SIGNS_BY_TYPE,
  BEFORE_DOCTOR_TIPS,
  CHILD_PROTECTION_GUIDE,
  DOMESTIC_VIOLENCE_AND_REPORTING,
  EARLY_ILLNESS_GUIDE,
  FIRST_AID_KIT_GUIDE,
  HEALTH_CONDITIONS,
  MEDICAL_DISCLAIMER,
  WARNING_SIGNS,
} from '../../data/healthToolkit';

export function HealthGuideTab() {
  const [openConditionId, setOpenConditionId] = useState<string>(
    HEALTH_CONDITIONS[0]?.id ?? ''
  );

  return (
    <div className="space-y-8">
      {/* Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#BAE0FA] bg-[#EBF5FC] p-4 sm:p-5">
        <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#0077C8]" />
        <div className="text-sm leading-relaxed text-slate-700">
          <p className="font-bold text-slate-900">Lưu ý tham khảo y khoa</p>
          <p className="mt-1">{MEDICAL_DISCLAIMER}</p>
        </div>
      </div>

      {/* Red Flag Warning Signs */}
      <section className="rounded-3xl border border-[#FECACA] bg-[#FEF2F2] p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] text-white">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-[#991B1B] sm:text-xl">
                Dấu hiệu cảnh báo cần đưa trẻ đi khám ngay
              </h2>
              <p className="text-sm text-[#7F1D1D]/90">
                Nếu con có bất kỳ dấu hiệu nào dưới đây, đừng chần chừ — hãy liên hệ bác sĩ hoặc
                đến cơ sở y tế gần nhất.
              </p>
            </div>
          </div>
          <a
            href="tel:115"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#B91C1C]"
          >
            <PhoneCall className="h-4 w-4" />
            Gọi Cấp cứu 115
          </a>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {WARNING_SIGNS.map((sign) => (
            <div
              key={sign.id}
              className="rounded-2xl border border-[#FECACA] bg-white/95 p-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">{sign.title}</h3>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    sign.urgency === 'immediate'
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#FEF3C7] text-[#B45309]'
                  }`}
                >
                  {sign.urgency === 'immediate' ? 'Khẩn cấp' : 'Đi khám sớm'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {sign.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Early Recognition of a Sick Child (10 signs + 5 steps, Pages 22-23) */}
      <section className="rounded-3xl border border-[#FDE68A] bg-gradient-to-b from-[#FFFBEB]/80 to-white p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706] text-white">
            <Thermometer className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-extrabold tracking-wider text-[#B45309] uppercase">
              {EARLY_ILLNESS_GUIDE.sourceRef}
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">
              10 dấu hiệu nhận biết sớm trẻ bị ốm &amp; 5 bước chăm sóc ban đầu
            </h2>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#FDE68A] bg-white p-4 lg:col-span-7">
            <p className="text-xs font-extrabold tracking-wide text-[#B45309] uppercase">
              10 dấu hiệu cảnh báo sớm (kể cả hạ thân nhiệt &amp; chướng bụng)
            </p>
            <ul className="mt-2.5 grid gap-2 text-sm text-slate-800 sm:grid-cols-2">
              {EARLY_ILLNESS_GUIDE.tenSigns.map((sign, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-extrabold text-amber-800">
                    {idx + 1}
                  </span>
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4]/70 p-4 lg:col-span-5">
            <p className="text-xs font-extrabold tracking-wide text-[#15803D] uppercase">
              5 bước chăm sóc chung ban đầu tại nhà
            </p>
            <ol className="mt-2.5 space-y-2 text-sm text-slate-800">
              {EARLY_ILLNESS_GUIDE.fiveCareSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] p-3.5 text-sm leading-relaxed text-slate-800">
          <strong className="font-extrabold text-[#C2410C]">Lưu ý đồ uống: </strong>
          {EARLY_ILLNESS_GUIDE.drinkDistinction}
        </div>
      </section>

      {/* 5 Common Conditions Accordion */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            Tra cứu nhanh 5 vấn đề sức khỏe phổ biến ở trẻ nhỏ
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Tổng hợp trực quan từ sách <strong>Sức khỏe – Không Ai Hoàn Hảo</strong>. Bấm vào
            từng mục để xem cách chăm sóc an toàn tại nhà.
          </p>
        </div>

        <div className="space-y-3">
          {HEALTH_CONDITIONS.map((cond) => {
            const isOpen = openConditionId === cond.id;
            return (
              <div
                key={cond.id}
                className="overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenConditionId(isOpen ? '' : cond.id)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF8F4]"
                  aria-expanded={isOpen}
                >
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{cond.name}</h3>
                    <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{cond.shortDesc}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180 text-[#0F766E]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#E8E3DA] bg-[#FDFCFA] p-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-white p-4">
                        <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                          Dấu hiệu nhận biết
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                          {cond.signs.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077C8]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#15803D] uppercase">
                          <CheckCircle2 className="h-4 w-4" />
                          Chăm sóc an toàn tại nhà
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                          {cond.homeCare.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#C2410C] uppercase">
                          <XCircle className="h-4 w-4" />
                          Điều cần tránh
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                          {cond.avoidList.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#DC2626] uppercase">
                          <ShieldAlert className="h-4 w-4" />
                          Khi nào cần gặp bác sĩ ngay
                        </p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-800">
                          {cond.whenToSeeDoctor.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Before visiting the doctor + Family First Aid Kit */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E8E3DA] bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-[#0F766E]" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Chuẩn bị gì trước khi đưa con đi khám?
            </h2>
          </div>
          <div className="mt-4 grid gap-2.5">
            {BEFORE_DOCTOR_TIPS.map((tip, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-xl bg-[#FAF8F4] p-3 text-sm text-slate-700"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA]/70 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-start gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <Cross className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-extrabold tracking-wider text-[#0F766E] uppercase">
                {FIRST_AID_KIT_GUIDE.pageRef}
              </p>
              <h2 className="text-lg font-extrabold text-slate-900">
                Túi Sơ cứu gia đình &amp; Số khẩn cấp
              </h2>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-slate-800">
            {FIRST_AID_KIT_GUIDE.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {FIRST_AID_KIT_GUIDE.emergencyNumbers.map((em) => (
              <a
                key={em.number}
                href={`tel:${em.number}`}
                className="flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-[#CCFBF1]/40"
              >
                <span className="rounded-lg bg-[#DC2626] px-2 py-0.5 text-xs font-extrabold text-white">
                  {em.number}
                </span>
                <span className="leading-tight">{em.label}</span>
              </a>
            ))}
          </div>

          <p className="mt-3 rounded-xl bg-white/90 p-3 text-xs leading-relaxed text-slate-700 ring-1 ring-[#99F6E4]">
            {FIRST_AID_KIT_GUIDE.storageReminder}
          </p>
        </section>
      </div>

      {/* Child Protection & 111 */}
      <section className="rounded-3xl border border-[#BAE0FA] bg-gradient-to-br from-[#EBF5FC] via-white to-[#F0FDFA] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0077C8] text-white">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                {CHILD_PROTECTION_GUIDE.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{CHILD_PROTECTION_GUIDE.subtitle}</p>
            </div>
          </div>
          <a
            href="tel:111"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#B91C1C]"
          >
            <PhoneCall className="h-4 w-4" />
            {CHILD_PROTECTION_GUIDE.hotline}
          </a>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {CHILD_PROTECTION_GUIDE.ruleSteps.map((r, i) => (
            <div key={i} className="rounded-2xl border border-[#BAE0FA] bg-white p-4">
              <p className="text-xs font-bold text-[#0077C8]">BƯỚC {i + 1}</p>
              <h3 className="mt-0.5 text-base font-extrabold text-slate-900">{r.step}</h3>
              <p className="mt-1 text-sm text-slate-600">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#E6E0D4] bg-[#FAF8F4] p-4 text-sm text-slate-700">
          <strong className="font-bold text-slate-900">Phân biệt “Bí mật” và “Bất ngờ”: </strong>
          {CHILD_PROTECTION_GUIDE.secretVsSurprise}
        </div>

        <div className="mt-4">
          <p className="text-xs font-bold tracking-wider text-slate-700 uppercase">
            Khi trẻ chia sẻ về bạo lực hoặc xâm hại, cha mẹ hãy:
          </p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {CHILD_PROTECTION_GUIDE.listeningTips.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-xl bg-white/90 p-3 text-sm text-slate-700 ring-1 ring-slate-200/70"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4 Types of Child Abuse Early Warning Signs (Pages 46-50) */}
        <div className="mt-6 border-t border-[#BAE0FA]/80 pt-5">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-[#0077C8]" />
            <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
              Bảng dấu hiệu nhận biết sớm 4 hình thức xâm hại trẻ em (Trang 46–50)
            </h3>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {ABUSE_SIGNS_BY_TYPE.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#BAE0FA]/80 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-extrabold text-[#0077C8]">
                    {group.typeLabel}
                  </h4>
                  <span className="rounded-full bg-[#EBF5FC] px-2.5 py-0.5 text-[11px] font-bold text-[#0077C8]">
                    {group.pageRef}
                  </span>
                </div>
                {group.legalOrCoreNote && (
                  <p className="mt-2 rounded-xl bg-[#FEF2F2] p-2.5 text-xs font-semibold text-[#991B1B]">
                    {group.legalOrCoreNote}
                  </p>
                )}
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {group.signs.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0077C8]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Domestic Violence & Mandatory 6 Reporting Channels (Pages 44-45, 51-52) */}
        <div className="mt-6 rounded-2xl border border-[#FECACA] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-[#991B1B]">
              <HeartHandshake className="h-5 w-5 text-[#DC2626]" />
              Bạo lực gia đình, Nghĩa vụ báo cáo bắt buộc &amp; 6 đầu mối hỗ trợ
            </h3>
            <span className="text-xs font-bold text-slate-500">
              {DOMESTIC_VIOLENCE_AND_REPORTING.pageRef}
            </span>
          </div>

          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold text-slate-700 uppercase">
                Nhận diện bạo lực gia đình &amp; Tìm hỗ trợ an toàn
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {DOMESTIC_VIOLENCE_AND_REPORTING.violenceForms.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {DOMESTIC_VIOLENCE_AND_REPORTING.victimSupportSteps.map((st, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#FEF2F2]/60 p-3.5">
              <p className="text-xs font-extrabold text-[#991B1B] uppercase">
                Nghĩa vụ báo cáo bắt buộc &amp; 6 đầu mối tiếp nhận
              </p>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-800 sm:text-sm">
                {DOMESTIC_VIOLENCE_AND_REPORTING.mandatoryReporters}
              </p>
              <ol className="mt-2.5 grid gap-1.5 text-xs font-semibold text-slate-800 sm:text-sm">
                {DOMESTIC_VIOLENCE_AND_REPORTING.sixReportingChannels.map((ch, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-[11px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-3 rounded-lg bg-white p-2.5 text-xs text-slate-700 ring-1 ring-[#FECACA]">
                {DOMESTIC_VIOLENCE_AND_REPORTING.recoveryNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
