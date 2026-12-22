import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface StoryAudioButtonProps {
  title: string;
  paragraphs: string[];
  /** Mã bài học: nếu có file public/audio/story/<id>.mp3 (VieNeu-TTS) thì ưu tiên phát file. */
  lessonId?: string;
}

export function StoryAudioButton({ title, paragraphs, lessonId }: StoryAudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playTokenRef = useRef(0);
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stopAll = () => {
    playTokenRef.current += 1;
    if (audioRef.current) {
      const audio = audioRef.current;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audioRef.current = null;
    }
    if (supported) window.speechSynthesis.cancel();
  };

  useEffect(() => {
    return () => {
      stopAll();
      setIsSpeaking(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supported, title, lessonId]);

  const speakWithBrowser = (token: number) => {
    if (!supported || playTokenRef.current !== token) {
      if (playTokenRef.current === token) setIsSpeaking(false);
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

    utterance.onend = () => {
      if (playTokenRef.current === token) setIsSpeaking(false);
    };
    utterance.onerror = () => {
      if (playTokenRef.current === token) setIsSpeaking(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const handleToggle = () => {
    if (isSpeaking) {
      stopAll();
      setIsSpeaking(false);
      return;
    }

    stopAll();
    const token = playTokenRef.current;
    setIsSpeaking(true);

    if (lessonId) {
      const audio = new Audio(`${import.meta.env.BASE_URL}audio/story/${lessonId}.mp3`);
      audioRef.current = audio;
      let didFallback = false;

      const handleFallback = (err?: unknown) => {
        if (didFallback || playTokenRef.current !== token || audioRef.current !== audio) {
          return;
        }
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          (err as { name?: string }).name === 'AbortError'
        ) {
          return;
        }
        didFallback = true;
        audio.onended = null;
        audio.onerror = null;
        audioRef.current = null;
        speakWithBrowser(token);
      };

      audio.onended = () => {
        if (playTokenRef.current !== token || audioRef.current !== audio) return;
        audio.onended = null;
        audio.onerror = null;
        audioRef.current = null;
        setIsSpeaking(false);
      };
      audio.onerror = () => handleFallback();
      audio.play().catch((err: unknown) => handleFallback(err));
      return;
    }

    speakWithBrowser(token);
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
