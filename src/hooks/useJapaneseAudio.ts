import { useCallback, useEffect, useRef, useState } from 'react';

interface DialogueTurn {
  speaker: 'A' | 'B' | 'Narration';
  jp: string;
}

export function useJapaneseAudio() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [ttsAvailable, setTtsAvailable] = useState(true);
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setTtsAvailable(false);
      return;
    }
    const checkVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      // Even if getVoices is initially empty in some browsers, speechSynthesis may still work
      if (voices.length > 0) {
        const hasJa = voices.some((v) => v.lang.toLowerCase().startsWith('ja'));
        setTtsAvailable(hasJa || true);
      }
    };
    checkVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', checkVoices);
    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener?.('voiceschanged', checkVoices);
    };
  }, []);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveKey(null);
  }, []);

  const speak = useCallback(
    (text: string, key?: string, rate = 0.92) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setTtsAvailable(false);
        return false;
      }
      cancelledRef.current = false;
      window.speechSynthesis.cancel();

      const voices = window.speechSynthesis.getVoices();
      const jaVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ja'));

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      if (jaVoice) utter.voice = jaVoice;
      utter.rate = rate;
      utter.pitch = 1.0;

      utter.onstart = () => {
        setIsSpeaking(true);
        setActiveKey(key ?? text);
      };
      utter.onend = () => {
        setIsSpeaking(false);
        setActiveKey(null);
      };
      utter.onerror = () => {
        setIsSpeaking(false);
        setActiveKey(null);
      };

      window.speechSynthesis.speak(utter);
      return true;
    },
    []
  );

  const speakDialogue = useCallback(
    (turns: DialogueTurn[], key: string, onComplete?: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setTtsAvailable(false);
        onComplete?.();
        return false;
      }
      cancelledRef.current = false;
      window.speechSynthesis.cancel();

      const voices = window.speechSynthesis.getVoices();
      const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));

      setIsSpeaking(true);
      setActiveKey(key);

      let index = 0;

      const speakNext = () => {
        if (cancelledRef.current || index >= turns.length) {
          setIsSpeaking(false);
          setActiveKey(null);
          if (!cancelledRef.current) onComplete?.();
          return;
        }
        const turn = turns[index];
        const utter = new SpeechSynthesisUtterance(turn.jp);
        utter.lang = 'ja-JP';
        if (jaVoices.length > 0) {
          utter.voice =
            turn.speaker === 'B' && jaVoices.length > 1 ? jaVoices[1] : jaVoices[0];
        }
        utter.rate = 0.9;
        utter.pitch = turn.speaker === 'B' ? 1.12 : turn.speaker === 'A' ? 0.95 : 1.0;

        utter.onend = () => {
          index += 1;
          setTimeout(speakNext, 280);
        };
        utter.onerror = () => {
          setIsSpeaking(false);
          setActiveKey(null);
          onComplete?.();
        };

        window.speechSynthesis.speak(utter);
      };

      speakNext();
      return true;
    },
    []
  );

  return {
    speak,
    speakDialogue,
    stop,
    isSpeaking,
    activeKey,
    ttsAvailable,
  };
}
