import { ExternalLink, Heart, PhoneCall, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-14 border-t border-[#E6E0D4] bg-[#F3EFE6]/70 pb-24 pt-10 lg:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Attribution */}
          <div>
            <p className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <Heart className="h-4 w-4 text-[#0077C8]" />
              Không Ai Hoàn Hảo
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Cổng học liệu giáo dục cộng đồng miễn phí, phi lợi nhuận, tổng hợp và chuyển thể
              tương tác dựa trên tinh thần bộ tài liệu{' '}
              <strong className="font-semibold text-slate-800">
                “Không Ai Hoàn Hảo” (Nobody’s Perfect)
              </strong>{' '}
              — Chương trình Làm cha mẹ vì sự phát triển toàn diện của trẻ thơ Việt Nam
              (UNICEF Việt Nam, Bộ LĐ-TB&amp;XH &amp; Tổ chức Y tế Công cộng Canada, ấn bản 2019).
            </p>
          </div>

          {/* Official PDF links */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
              Tài liệu gốc miễn phí (UNICEF)
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.unicef.org/vietnam/media/3241/file"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0077C8] hover:underline"
                >
                  Sách gốc: Trí tuệ (PDF – UNICEF Việt Nam)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.unicef.org/vietnam/media/3221/file"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0077C8] hover:underline"
                >
                  Sách gốc: Hành vi / Behaviour (PDF – UNICEF)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.unicef.org/vietnam/media/3231/file"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#0077C8] hover:underline"
                >
                  Sách gốc: Sức khỏe (PDF – UNICEF Việt Nam)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('#/tracker')}
                  className="text-xs font-semibold text-slate-600 underline decoration-slate-400 underline-offset-2 hover:text-slate-900"
                >
                  Quản lý dữ liệu lưu cục bộ trên thiết bị này →
                </button>
              </li>
            </ul>
          </div>

          {/* Disclaimer & Hotlines */}
          <div>
            <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
              Lưu ý y khoa &amp; Hỗ trợ khẩn cấp
            </h3>
            <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-slate-600">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
              Nội dung trên website chỉ nhằm mục đích giáo dục và tham khảo kỹ năng làm cha mẹ,
              không thay thế chẩn đoán hay chỉ định y khoa. Dữ liệu học tập chỉ lưu cục bộ trên
              trình duyệt của bạn.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="tel:111"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#DC2626] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#B91C1C]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Tổng đài Bảo vệ Trẻ em: 111
              </a>
              <a
                href="tel:115"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-bold text-[#DC2626] hover:bg-[#FEE2E2]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Cấp cứu Y tế: 115
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E6E0D4] pt-5 text-center text-xs text-slate-500">
          Dự án giáo dục cộng đồng phi lợi nhuận • Tôn trọng bản quyền gốc © 2019 Public Health
          Agency of Canada &amp; UNICEF Việt Nam • Cung cấp miễn phí cho mọi gia đình.
        </div>
      </div>
    </footer>
  );
}
