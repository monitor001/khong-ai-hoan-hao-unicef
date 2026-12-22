import {
  Check,
  ExternalLink,
  FileText,
  Heart,
  Lock,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { BOOKS } from '../data/books';
import { DAILY_HABITS } from '../data/habitsAndQuotes';
import { getTodayKey } from '../hooks/useParentProgress';
import type { JournalMood, UserProgressState } from '../types';
import { BookBadge } from '../components/ui/BookBadge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { SectionHeader } from '../components/ui/SectionHeader';

interface TrackerPageProps {
  progress: UserProgressState;
  onToggleHabit: (habitId: string, dateKey: string) => void;
  onAddJournal: (mood: JournalMood, note: string) => void;
  onDeleteJournal: (entryId: string) => void;
  onResetAll: () => void;
}

const MOODS: { id: JournalMood; label: string; badgeClass: string }[] = [
  { id: 'warm', label: 'Ấm áp', badgeClass: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'proud', label: 'Tự hào', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' },
  {
    id: 'calm',
    label: 'Bình tĩnh vượt qua',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    id: 'tired',
    label: 'Hơi mệt, cần nghỉ ngơi',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
];

export function TrackerPage({
  progress,
  onToggleHabit,
  onAddJournal,
  onDeleteJournal,
  onResetAll,
}: TrackerPageProps) {
  const todayKey = getTodayKey();
  const checkedToday = progress.dailyHabitsByDate[todayKey] ?? [];

  const [mood, setMood] = useState<JournalMood>('warm');
  const [note, setNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const activeDaysCount = Object.values(progress.dailyHabitsByDate).filter(
    (list) => list.length > 0
  ).length;

  const handleSubmitJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onAddJournal(mood, note);
    setNote('');
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Chăm sóc cha mẹ & Đồng hành mỗi ngày"
        title="Nhật ký & Thói quen Làm cha mẹ Tích cực"
        description="Không cần làm hoàn hảo tất cả mọi điều mỗi ngày — chỉ cần tích được 1–2 ô nhỏ hôm nay và ghi lại một khoảnh khắc ấm áp, bạn đã làm rất tuyệt rồi!"
      />

      {/* Privacy Notice */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-[#E6E0D4] bg-white px-4 py-3 text-xs font-medium text-slate-600 sm:text-sm">
        <Lock className="h-4 w-4 shrink-0 text-[#0F766E]" />
        <span>
          <strong>Riêng tư tuyệt đối:</strong> Toàn bộ tiến độ, thói quen và nhật ký của bạn chỉ
          lưu cục bộ trên trình duyệt thiết bị này, không yêu cầu đăng nhập và không gửi dữ liệu
          ra ngoài.
        </span>
      </div>

      {/* 1. Daily Habits */}
      <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 shadow-xs sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
              Bảng kiểm 12 thói quen tích cực hôm nay ({todayKey})
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Bạn đã duy trì thực hành tích cực trong <strong>{activeDaysCount} ngày</strong>.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <ProgressBar
            value={checkedToday.length}
            max={DAILY_HABITS.length}
            tone="success"
            label="Thói quen nhỏ đã thực hiện hôm nay"
          />
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {DAILY_HABITS.map((habit) => {
            const done = checkedToday.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => onToggleHabit(habit.id, todayKey)}
                className={`flex min-h-[64px] items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  done
                    ? 'border-[#86EFAC] bg-[#F0FDF4]'
                    : 'border-[#E8E3DA] bg-[#FAF8F4]/60 hover:bg-[#FAF8F4]'
                }`}
                role="checkbox"
                aria-checked={done}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    done
                      ? 'border-[#15803D] bg-[#15803D] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-sm font-bold ${
                        done ? 'text-[#15803D] line-through decoration-emerald-600/40' : 'text-slate-900'
                      }`}
                    >
                      {habit.label}
                    </span>
                    <BookBadge bookId={habit.bookId} />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{habit.tip}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Small Proud Moments Journal */}
      <section className="rounded-3xl border border-[#E8E3DA] bg-white p-5 shadow-xs sm:p-7">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 sm:text-xl">
          <Sparkles className="h-5 w-5 text-[#C2410C]" />
          Nhật ký “Khoảnh khắc nhỏ tự hào”
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Ghi lại 1–2 câu về một khoảnh khắc nhỏ bạn mỉm cười cùng con, hoặc một lần bạn giữ được
          bình tĩnh hôm nay.
        </p>

        <form onSubmit={handleSubmitJournal} className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={`min-h-[44px] rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  mood === m.id
                    ? 'border-[#0077C8] bg-[#EBF5FC] text-[#0077C8] ring-2 ring-[#0077C8]/20'
                    : 'border-[#E6E0D4] bg-[#FAF8F4] text-slate-600 hover:bg-[#F3EFE6]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="VD: Hôm nay con ăn vạ nhưng mình đã hít thở sâu 10 giây rồi ôm con thay vì quát..."
              className="flex-1 rounded-2xl border border-[#E6E0D4] bg-[#FAF8F4] p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0077C8] focus:bg-white focus:ring-2 focus:ring-[#0077C8]/20 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!note.trim()}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-2xl bg-[#0077C8] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0063A8] disabled:cursor-not-allowed disabled:opacity-40 sm:self-end"
            >
              <Plus className="h-4 w-4" />
              Lưu khoảnh khắc
            </button>
          </div>
        </form>

        {/* Journal Timeline */}
        <div className="mt-6 space-y-3">
          {progress.journalEntries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FAF8F4]/60 p-6 text-center">
              <Heart className="mx-auto h-8 w-8 text-rose-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">
                Chưa có dòng nhật ký nào
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Hãy ghi lại điều đầu tiên khiến bạn thấy ấm lòng cùng con hôm nay nhé!
              </p>
            </div>
          ) : (
            progress.journalEntries.map((entry) => {
              const moodMeta = MOODS.find((m) => m.id === entry.mood) ?? MOODS[0];
              return (
                <div
                  key={entry.id}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[#E8E3DA] bg-[#FAF8F4]/70 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">{entry.date}</span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${moodMeta.badgeClass}`}
                      >
                        {moodMeta.label}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-800">{entry.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteJournal(entry.id)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600"
                    aria-label="Xóa dòng nhật ký"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* 3. Official Free UNICEF PDF Library */}
      <section className="rounded-3xl border border-[#BAE0FA] bg-[#EBF5FC]/50 p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 h-6 w-6 shrink-0 text-[#0077C8]" />
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Tải trọn bộ 3 cuốn sách PDF gốc miễn phí từ UNICEF Việt Nam
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Theo điều khoản bản quyền của UNICEF Việt Nam &amp; Tổ chức Y tế Công cộng Canada
              (© 2019), tài liệu gốc luôn được cung cấp hoàn toàn miễn phí cho phụ huynh.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {BOOKS.map((book) => (
            <a
              key={book.id}
              href={book.officialPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-between rounded-2xl border border-[#BAE0FA] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#0077C8]"
            >
              <div>
                <BookBadge bookId={book.id} />
                <h3 className="mt-2.5 text-base font-extrabold text-slate-900">
                  Sách {book.title} ({book.englishTitle})
                </h3>
                <p className="mt-1 text-xs text-slate-600">{book.sourceNote}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0077C8]">
                Mở bản PDF gốc ({book.pagesCount} trang)
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 4. Local Data Management */}
      <section className="rounded-2xl border border-[#E6E0D4] bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Quản lý dữ liệu trên thiết bị này</h3>
            <p className="text-xs text-slate-500">
              Bạn có thể xóa toàn bộ tiến độ bài học, checklist và nhật ký đã lưu cục bộ bất cứ lúc
              nào.
            </p>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Đặt lại dữ liệu cục bộ
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
              >
                Xác nhận xóa hết
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
