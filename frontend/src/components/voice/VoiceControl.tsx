import React, { useEffect, useRef, useState } from 'react';

type CommandHandler = (command: string) => void;

export default function VoiceControl({ onCommand }: { onCommand?: CommandHandler }) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const r = new SpeechRecognition();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 1;

    r.onresult = (event: any) => {
      const text = event.results[0][0].transcript.trim();
      if (onCommand) onCommand(text);
    };

    r.onerror = (e: any) => {
      console.warn('Voice recognition error', e);
      setListening(false);
    };

    r.onend = () => {
      setListening(false);
    };

    recognitionRef.current = r;

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [onCommand]);

  const toggleListening = () => {
    const r = recognitionRef.current;
    if (!r) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }
    if (listening) {
      r.stop();
      setListening(false);
    } else {
      try {
        r.start();
        setListening(true);
      } catch (e) {
        console.warn('Failed to start recognition', e);
      }
    }
  };

  return (
    <button className={`auth-link-button`} onClick={toggleListening} title="Voice command: click to start/stop">
      {listening ? '🎙️ Listening...' : '🎤 Voice'}
    </button>
  );
}
