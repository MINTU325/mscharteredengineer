import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Mic,
  MicOff,
  RefreshCw,
  Send,
  ShieldAlert,
  Square,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { QUICK_PROMPTS, runClientFallback } from './assistantFallback';
import VoiceWaveCanvas from './VoiceWaveCanvas';

const INITIAL_GREETINGS = {
  'en-IN':
    'How may I help you? Speak or type your requirement for Valuations, Chartered Engineer DGFT/Customs, PESO Licenses, CEIG Electrical, or AI Business Automation.',
  'hi-IN':
    'Namaste! Aapko kis service ki zaroorat hai? Aap bolkar ya likhkar pooch sakte hain — Valuation, Chartered Engineer, PESO License, CEIG ya AI Business Automation.'
};

const FEMALE_VOICE_HINTS = [
  'neerja',
  'heera',
  'swara',
  'kalpana',
  'aditi',
  'raveena',
  'kavya',
  'shruti',
  'ananya',
  'priya',
  'veena',
  'lekha',
  'female',
  'woman',
  'girl',
  'google हिन्दी',
  'zira',
  'aria',
  'jenny',
  'samantha',
  'sonia',
  'libby',
  'hazel',
  'susan',
  'karen',
  'emma',
  'ava'
];

const MALE_VOICE_HINTS = [
  'ravi',
  'prabhat',
  'hemant',
  'madhur',
  'david',
  'mark',
  'george',
  'daniel',
  'alex',
  'andrew',
  'brian',
  'ryan',
  'male',
  'guy'
];

function pickPreferredFemaleVoice(voices, targetLang) {
  if (!Array.isArray(voices) || voices.length === 0) return null;
  const reqLang = String(targetLang || 'en-IN').toLowerCase();
  const langPrefix = reqLang.slice(0, 2);

  let bestVoice = null;
  let bestScore = -9999;

  for (const voice of voices) {
    const name = String(voice.name || '').toLowerCase();
    const vLang = String(voice.lang || '').toLowerCase();

    let score = 0;
    if (vLang === reqLang) score += 45;
    else if (vLang.startsWith(langPrefix)) score += 25;
    else if (vLang.startsWith('en')) score += 10;

    const isFemale = FEMALE_VOICE_HINTS.some((kw) => name.includes(kw));
    const isMale =
      !isFemale &&
      (MALE_VOICE_HINTS.some((kw) => kw !== 'male' && name.includes(kw)) || /\bmale\b/.test(name));

    if (isFemale) score += 120;
    if (isMale) score -= 120;
    if (name.includes('natural') || name.includes('online') || name.includes('google')) {
      score += 15;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestVoice;
}

export default function KsVoiceAssistant({
  onNavigate,
  onOpenQuote,
  showFloatingButton = true,
  defaultOpen = false
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [lang, setLang] = useState('en-IN');
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [micPermission, setMicPermission] = useState('unknown'); // 'granted' | 'prompt' | 'denied' | 'unsupported' | 'unknown'
  const [showPermPopup, setShowPermPopup] = useState(false);
  const [permDismissed, setPermDismissed] = useState(false);
  const [micError, setMicError] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: INITIAL_GREETINGS['en-IN'],
      actions: []
    }
  ]);

  const recognitionRef = useRef(null);
  const scrollRef = useRef(null);
  const voicesRef = useRef([]);
  const mediaStreamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);

  const speechRecognitionCtor =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, interimTranscript, isOpen]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const syncVoices = () => {
        voicesRef.current = window.speechSynthesis.getVoices() || [];
      };
      syncVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
      };
    }
  }, []);

  const teardownAudioMonitor = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {}
      });
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {}
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      teardownAudioMonitor();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Inspect browser microphone permission whenever AI Assistant opens
  const checkMicrophonePermission = async (forcePromptIfNeeded = false) => {
    if (typeof window === 'undefined') return 'unsupported';

    if (!window.isSecureContext && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      setMicPermission('unsupported');
      if (!permDismissed || forcePromptIfNeeded) setShowPermPopup(true);
      return 'unsupported';
    }

    if (!navigator.permissions || !navigator.permissions.query) {
      setMicPermission('prompt');
      if (!permDismissed || forcePromptIfNeeded) setShowPermPopup(true);
      return 'prompt';
    }

    try {
      const status = await navigator.permissions.query({ name: 'microphone' });
      setMicPermission(status.state);

      if (status.state === 'granted') {
        setShowPermPopup(false);
        setMicError('');
      } else if (!permDismissed || forcePromptIfNeeded) {
        setShowPermPopup(true);
      }

      status.onchange = () => {
        setMicPermission(status.state);
        if (status.state === 'granted') {
          setShowPermPopup(false);
          setMicError('');
        }
      };
      return status.state;
    } catch {
      setMicPermission('prompt');
      if (!permDismissed || forcePromptIfNeeded) setShowPermPopup(true);
      return 'prompt';
    }
  };

  useEffect(() => {
    if (isOpen) {
      checkMicrophonePermission(false);
    }
  }, [isOpen]);

  const stopVoicePlayback = () => {
    setIsSpeaking(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakText = (text, targetLang = lang) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      utterance.rate = 1.0;

      const availableVoices = window.speechSynthesis.getVoices();
      const voices = availableVoices.length ? availableVoices : voicesRef.current;
      const femaleVoice = pickPreferredFemaleVoice(voices, targetLang);

      if (femaleVoice) {
        utterance.voice = femaleVoice;
        const lowerName = String(femaleVoice.name || '').toLowerCase();
        const confirmedFemale = FEMALE_VOICE_HINTS.some((kw) => lowerName.includes(kw));
        utterance.pitch = confirmedFemale ? 1.06 : 1.24;
      } else {
        utterance.pitch = 1.18;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }
  };

  const toggleOpen = () => {
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    if (nextOpen && messages.length === 1 && voiceEnabled) {
      speakText(INITIAL_GREETINGS[lang], lang);
    }
    if (!nextOpen) {
      stopVoicePlayback();
      teardownAudioMonitor();
      if (isListening && recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      setIsListening(false);
    }
  };

  const switchLang = (nextLang) => {
    setLang(nextLang);
    stopVoicePlayback();
    setMessages((prev) =>
      prev.map((m, i) => (i === 0 ? { ...m, text: INITIAL_GREETINGS[nextLang] } : m))
    );
  };

  const requestMicrophoneAccess = async (autoListenAfter = false) => {
    setMicError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicPermission('unsupported');
      setShowPermPopup(true);
      setMicError('Microphone API unavailable here. Please use HTTPS on Chrome/Edge or type below.');
      return false;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMicPermission('granted');
      setShowPermPopup(false);
      setPermDismissed(false);
      if (autoListenAfter) {
        beginSpeechSession();
      }
      return true;
    } catch (err) {
      const name = err && err.name;
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
        setMicPermission('denied');
        setShowPermPopup(true);
      } else {
        setMicError('No microphone detected or device busy. You can still type below.');
      }
      return false;
    }
  };

  const attachLiveWaveMonitor = async () => {
    teardownAudioMonitor();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.78;
        src.connect(analyser);
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
      }
    } catch {}
  };

  const sendQuery = async (rawQuery) => {
    const query = String(rawQuery || '').trim();
    if (!query || isLoading) return;

    setMicError('');
    setInputText('');
    setInterimTranscript('');

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query
    };

    const historySnapshot = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    let data = null;
    try {
      const resp = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          lang,
          history: historySnapshot
        })
      });
      if (resp.ok) {
        const parsed = await resp.json();
        if (parsed && parsed.reply) {
          data = parsed;
        }
      }
    } catch {}

    if (!data) {
      data = runClientFallback(query, lang);
    }

    const assistantMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: data.reply,
      lang: data.lang || lang,
      actions: Array.isArray(data.actions) ? data.actions : []
    };

    setMessages((prev) => [...prev, assistantMsg]);
    setIsLoading(false);
    speakText(data.reply, data.lang || lang);
  };

  const beginSpeechSession = async () => {
    if (!speechRecognitionCtor) {
      setMicError('Speech recognition requires Chrome or Edge over HTTPS. Please type below.');
      return;
    }

    stopVoicePlayback();
    await attachLiveWaveMonitor();

    const recognition = new speechRecognitionCtor();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    let finalTranscript = '';

    recognition.onstart = () => {
      setIsListening(true);
      setInterimTranscript('');
      setMicError('');
    };

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += piece + ' ';
        } else {
          interim += piece;
        }
      }
      setInterimTranscript((finalTranscript + interim).trim());
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      teardownAudioMonitor();
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setMicPermission('denied');
        setShowPermPopup(true);
      } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
        setMicError('Could not hear clearly. Please try again or type below.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      teardownAudioMonitor();
      const spoken = finalTranscript.trim();
      setInterimTranscript('');
      if (spoken) {
        sendQuery(spoken);
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setIsListening(false);
      teardownAudioMonitor();
      setMicError('Unable to start microphone right now.');
    }
  };

  const startOrStopListening = async () => {
    setMicError('');

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
      teardownAudioMonitor();
      return;
    }

    if (micPermission !== 'granted') {
      const ok = await requestMicrophoneAccess(false);
      if (!ok) return;
    }

    beginSpeechSession();
  };

  const handleActionClick = (action) => {
    if (!action) return;
    if (action.type === 'navigate' && action.route && onNavigate) {
      setIsOpen(false);
      stopVoicePlayback();
      onNavigate(action.route);
    } else if (action.type === 'quote' && onOpenQuote) {
      setIsOpen(false);
      stopVoicePlayback();
      onOpenQuote(action.service || 'KS AI Assistant Consultation', { category: 'AI Assistant' });
    }
  };

  const waveMode = isListening ? 'listening' : isSpeaking ? 'speaking' : 'idle';

  return (
    <>
      <style>{`
        .ks-ai-fab {
          position: fixed;
          bottom: 94px;
          right: 24px;
          z-index: 1550;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          height: 46px;
          padding: 0 16px 0 12px;
          background: #0b1324;
          color: #f8fafc;
          border: 1px solid rgba(245, 158, 11, 0.45);
          border-radius: 9999px;
          box-shadow: 0 10px 28px rgba(2, 12, 32, 0.36);
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .ks-ai-fab:hover {
          transform: translateY(-2px);
          border-color: #f59e0b;
          box-shadow: 0 14px 32px rgba(2, 12, 32, 0.46);
        }

        .ks-ai-fab-icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f59e0b;
          color: #0b1324;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ks-ai-panel {
          position: fixed;
          bottom: 92px;
          right: 24px;
          z-index: 1600;
          width: 400px;
          max-width: calc(100vw - 24px);
          height: 580px;
          max-height: calc(100vh - 112px);
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 14px;
          box-shadow: 0 24px 64px rgba(2, 12, 32, 0.36);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
        }

        .ks-ai-hdr {
          background: #0b1324;
          color: #f8fafc;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ks-ai-hdr-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ks-ai-hdr-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(245, 158, 11, 0.16);
          border: 1px solid rgba(245, 158, 11, 0.42);
          color: #fbbf24;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ks-ai-hdr-title {
          font-size: 14px;
          font-weight: 600;
          margin: 0;
          color: #ffffff;
        }

        .ks-ai-hdr-sub {
          font-size: 11px;
          color: #94a3b8;
          display: block;
          margin-top: 2px;
        }

        .ks-ai-hdr-controls {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .ks-ai-ctrl-btn {
          height: 28px;
          min-width: 28px;
          padding: 0 7px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ks-ai-ctrl-btn:hover {
          background: rgba(255, 255, 255, 0.16);
        }

        .ks-ai-ctrl-btn.is-on {
          border-color: rgba(245, 158, 11, 0.6);
          color: #fcd34d;
        }

        /* Live Flowing Audio Wave Stage */
        .ks-ai-wave-stage {
          position: relative;
          background: #0b1324;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
          padding: 6px 14px 8px;
        }

        .ks-ai-wave-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 11.5px;
          color: #cbd5e1;
          margin-bottom: 2px;
        }

        .ks-ai-wave-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 500;
        }

        .ks-ai-wave-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #38bdf8;
        }

        .ks-ai-wave-dot.is-listening {
          background: #ef4444;
        }

        .ks-ai-wave-dot.is-speaking {
          background: #f59e0b;
        }

        .ks-ai-wave-stop {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 8px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
        }

        /* Inside-Panel Mic Permission Prompt Card */
        .ks-ai-perm-overlay {
          position: absolute;
          inset: 57px 0 0 0;
          z-index: 20;
          background: rgba(11, 19, 36, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .ks-ai-perm-card {
          width: 100%;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-top: 3px solid #f59e0b;
          border-radius: 12px;
          padding: 20px;
          box-shadow: 0 20px 44px rgba(2, 12, 32, 0.35);
          color: #0f172a;
        }

        .ks-ai-perm-title {
          margin: 0 0 8px 0;
          font-size: 16px;
          font-weight: 700;
          color: #0b1324;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ks-ai-perm-desc {
          margin: 0 0 16px 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: #475569;
        }

        .ks-ai-perm-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ks-ai-perm-primary {
          height: 40px;
          padding: 0 16px;
          border-radius: 8px;
          border: none;
          background: #0b1324;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .ks-ai-perm-secondary {
          height: 36px;
          padding: 0 12px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
        }

        .ks-ai-msgs {
          flex: 1;
          overflow-y: auto;
          padding: 14px 16px;
          background: #f8fafc;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ks-ai-bubble-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-width: 90%;
        }

        .ks-ai-bubble-wrap.is-user {
          align-self: flex-end;
          align-items: flex-end;
        }

        .ks-ai-bubble-wrap.is-assistant {
          align-self: flex-start;
          align-items: flex-start;
        }

        .ks-ai-bubble {
          padding: 10px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          line-height: 1.55;
        }

        .is-user .ks-ai-bubble {
          background: #0b1324;
          color: #ffffff;
          border-bottom-right-radius: 4px;
        }

        .is-assistant .ks-ai-bubble {
          background: #ffffff;
          color: #1e293b;
          border: 1px solid #e2e8f0;
          border-bottom-left-radius: 4px;
        }

        .ks-ai-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .ks-ai-act-btn {
          height: 30px;
          padding: 0 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          text-decoration: none;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
        }

        .ks-ai-act-btn--primary {
          background: #f59e0b;
          border-color: #f59e0b;
          color: #0b1324;
        }

        .ks-ai-act-btn--wa {
          border-color: #16a34a;
          color: #15803d;
        }

        .ks-ai-chips {
          padding: 8px 16px 10px;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
          display: flex;
          gap: 6px;
          overflow-x: auto;
          scrollbar-width: none;
        }

        .ks-ai-chip {
          white-space: nowrap;
          height: 28px;
          padding: 0 10px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
        }

        .ks-ai-chip:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }

        .ks-ai-inputbar {
          padding: 12px;
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ks-ai-mic-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          color: #0f172a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ks-ai-mic-btn.is-listening {
          background: #dc2626;
          border-color: #dc2626;
          color: #ffffff;
        }

        .ks-ai-text-input {
          flex: 1;
          height: 40px;
          padding: 0 12px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          font-size: 13.5px;
          color: #0f172a;
          outline: none;
        }

        .ks-ai-text-input:focus {
          border-color: #0284c7;
        }

        .ks-ai-send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: none;
          background: #0b1324;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }

        .ks-ai-send-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        @media (max-width: 480px) {
          .ks-ai-fab {
            bottom: 92px;
            right: 16px;
            height: 44px;
            padding: 0 14px 0 10px;
          }
          .ks-ai-panel {
            right: 12px;
            bottom: 88px;
            width: calc(100vw - 24px);
            height: min(540px, calc(100vh - 108px));
          }
        }
      `}</style>

      {showFloatingButton && (
        <button
          type="button"
          onClick={toggleOpen}
          className="ks-ai-fab"
          aria-label={isOpen ? 'Close KS AI Voice & Text Assistant' : 'Open KS AI Voice & Text Assistant'}
          title="Ask KS AI (Voice & Text)"
        >
          <span className="ks-ai-fab-icon">
            {isOpen ? <X size={15} strokeWidth={2} /> : <Mic size={15} strokeWidth={2} />}
          </span>
          <span>{isOpen ? 'Close AI' : 'Ask KS AI'}</span>
        </button>
      )}

      {isOpen && (
        <section
          className="ks-ai-panel"
          role="dialog"
          aria-label="KS Chartered Engineers AI Voice & Text Assistant"
        >
          <header className="ks-ai-hdr">
            <div className="ks-ai-hdr-left">
              <span className="ks-ai-hdr-badge">
                <Mic size={16} strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="ks-ai-hdr-title">KS AI Assistant</h3>
                <span className="ks-ai-hdr-sub">
                  {micPermission === 'granted' ? 'Voice & Text • Mic Ready' : 'Voice & Text • Website Grounded'}
                </span>
              </div>
            </div>

            <div className="ks-ai-hdr-controls">
              <button
                type="button"
                onClick={() => switchLang(lang === 'en-IN' ? 'hi-IN' : 'en-IN')}
                className="ks-ai-ctrl-btn is-on"
                title="Switch Voice & Reply Language (English / Hindi)"
              >
                {lang === 'en-IN' ? 'EN' : 'HI'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const next = !voiceEnabled;
                  setVoiceEnabled(next);
                  if (!next) stopVoicePlayback();
                }}
                className={`ks-ai-ctrl-btn ${voiceEnabled ? 'is-on' : ''}`}
                title={voiceEnabled ? 'Mute Voice Replies' : 'Enable Voice Replies'}
                aria-label={voiceEnabled ? 'Mute Voice Replies' : 'Enable Voice Replies'}
              >
                {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>

              <button
                type="button"
                onClick={toggleOpen}
                className="ks-ai-ctrl-btn"
                aria-label="Close AI Assistant"
              >
                <X size={14} />
              </button>
            </div>
          </header>

          {/* Live Harmonic Voice Wave Visualizer Strip */}
          <div className="ks-ai-wave-stage">
            <div className="ks-ai-wave-status">
              <span className="ks-ai-wave-pill">
                <span
                  className={`ks-ai-wave-dot ${
                    isListening ? 'is-listening' : isSpeaking ? 'is-speaking' : ''
                  }`}
                />
                <span>
                  {isListening
                    ? 'Listening to your voice...'
                    : isSpeaking
                    ? 'KS AI speaking...'
                    : micPermission === 'granted'
                    ? 'Mic ready — tap mic to speak'
                    : 'Allow mic to speak or type below'}
                </span>
              </span>

              {(isListening || isSpeaking) ? (
                <button
                  type="button"
                  onClick={() => {
                    if (isListening) startOrStopListening();
                    if (isSpeaking) stopVoicePlayback();
                  }}
                  className="ks-ai-wave-stop"
                >
                  <Square size={10} fill="currentColor" />
                  <span>Stop</span>
                </button>
              ) : (
                micPermission !== 'granted' && (
                  <button
                    type="button"
                    onClick={() => setShowPermPopup(true)}
                    className="ks-ai-wave-stop"
                  >
                    <Mic size={11} />
                    <span>Enable Mic</span>
                  </button>
                )
              )}
            </div>

            <VoiceWaveCanvas mode={waveMode} analyserRef={analyserRef} height={54} />
          </div>

          {/* Conditional Mic Permission Popup (ONLY shown if mic permission is NOT granted) */}
          {showPermPopup && micPermission !== 'granted' && (
            <div className="ks-ai-perm-overlay" role="dialog" aria-label="Microphone Permission">
              <div className="ks-ai-perm-card">
                <h4 className="ks-ai-perm-title">
                  {micPermission === 'denied' || micPermission === 'unsupported' ? (
                    <ShieldAlert size={18} color="#d97706" />
                  ) : (
                    <Mic size={18} color="#0284c7" />
                  )}
                  <span>
                    {micPermission === 'denied'
                      ? 'Allow Microphone in Browser Settings'
                      : micPermission === 'unsupported'
                      ? 'HTTPS Required for Voice Input'
                      : 'Allow Voice Access for KS AI'}
                  </span>
                </h4>

                <p className="ks-ai-perm-desc">
                  {micPermission === 'denied'
                    ? 'Your browser or site header currently blocks the microphone. Click the lock/settings icon in your browser address bar, set Microphone to Allow, and tap Check Again.'
                    : micPermission === 'unsupported'
                    ? 'Voice input works over HTTPS or localhost in Chrome/Edge. You can still use text chat and female voice replies below.'
                    : 'Allow microphone permission so you can speak naturally in English or Hindi/Hinglish and get live voice replies from KS Chartered Engineers.'}
                </p>

                <div className="ks-ai-perm-actions">
                  {micPermission !== 'unsupported' && (
                    <button
                      type="button"
                      onClick={() =>
                        micPermission === 'denied'
                          ? requestMicrophoneAccess(false)
                          : requestMicrophoneAccess(true)
                      }
                      className="ks-ai-perm-primary"
                    >
                      {micPermission === 'denied' ? (
                        <>
                          <RefreshCw size={15} />
                          <span>Check Permission Again</span>
                        </>
                      ) : (
                        <>
                          <Mic size={15} />
                          <span>Allow Microphone &amp; Speak</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setPermDismissed(true);
                      setShowPermPopup(false);
                    }}
                    className="ks-ai-perm-secondary"
                  >
                    Continue with Text Chat
                  </button>
                </div>
              </div>
            </div>
          )}

          <div ref={scrollRef} className="ks-ai-msgs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ks-ai-bubble-wrap ${msg.role === 'user' ? 'is-user' : 'is-assistant'}`}
              >
                <div className="ks-ai-bubble">
                  {msg.text}
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => speakText(msg.text, msg.lang || lang)}
                      title="Listen aloud"
                      aria-label="Listen aloud"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginLeft: '8px',
                        background: 'none',
                        border: 'none',
                        color: '#0284c7',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        padding: 0
                      }}
                    >
                      <Volume2 size={12} />
                      <span>Listen</span>
                    </button>
                  )}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="ks-ai-actions">
                    {msg.actions.map((act, idx) => {
                      if (act.type === 'whatsapp') {
                        return (
                          <a
                            key={idx}
                            href={act.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ks-ai-act-btn ks-ai-act-btn--wa"
                          >
                            <MessageSquare size={12} />
                            <span>{act.label}</span>
                            <ExternalLink size={11} />
                          </a>
                        );
                      }
                      if (act.type === 'quote') {
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleActionClick(act)}
                            className="ks-ai-act-btn ks-ai-act-btn--primary"
                          >
                            <span>{act.label}</span>
                            <ArrowRight size={12} />
                          </button>
                        );
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="ks-ai-act-btn"
                        >
                          <span>{act.label}</span>
                          <ArrowRight size={12} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {isListening && (
              <div className="ks-ai-bubble-wrap is-user">
                <div className="ks-ai-bubble" style={{ background: '#991b1b' }}>
                  {interimTranscript ? `Listening: "${interimTranscript}"` : 'Listening... Speak your need now'}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="ks-ai-bubble-wrap is-assistant">
                <div className="ks-ai-bubble" style={{ color: '#64748b' }}>
                  Checking KS Chartered Engineers knowledge base...
                </div>
              </div>
            )}

            {micError && (
              <div style={{ fontSize: '12px', color: '#b91c1c', padding: '4px 6px' }}>{micError}</div>
            )}
          </div>

          <div className="ks-ai-chips" aria-label="Quick prompts">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.label}
                type="button"
                onClick={() => sendQuery(qp.query)}
                className="ks-ai-chip"
              >
                {qp.label}
              </button>
            ))}
          </div>

          <form
            className="ks-ai-inputbar"
            onSubmit={(e) => {
              e.preventDefault();
              sendQuery(inputText);
            }}
          >
            <button
              type="button"
              onClick={startOrStopListening}
              className={`ks-ai-mic-btn ${isListening ? 'is-listening' : ''}`}
              title={isListening ? 'Stop Listening' : `Speak in ${lang === 'hi-IN' ? 'Hindi/Hinglish' : 'English'}`}
              aria-label={isListening ? 'Stop Listening' : 'Start Voice Input'}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                lang === 'hi-IN' ? 'Apni need bolein ya likhein...' : 'Speak or type: How may I help you?'
              }
              className="ks-ai-text-input"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="ks-ai-send-btn"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
