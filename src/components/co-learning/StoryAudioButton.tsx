import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StoryAudioButtonProps {
  title: string;
  paragraphs: string[];
}

export function StoryAudioButton({ title, paragraphs }: StoryAudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported, title]);

  if (!supported) return null;

  const handleToggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const fullText = `${title}. ${paragraphs.join(' ')}`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) {
      utterance.voice = viVoice;
    }

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-xs transition-all active:scale-95 ${
        isSpeaking
          ? 'bg-rose-600 text-white hover:bg-rose-700'
          : 'bg-[#0077C8] text-white hover:bg-[#0063A8]'
      }`}
    >
      {isSpeaking ? (
        <>
          <VolumeX className="h-4 w-4" />
          Dừng đọc truyện
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4" />
          Đọc to cho bé nghe
        </>
      )}
    </button>
  );
}
