import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mic,
  Square,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  User,
  Sun,
  Moon,
  BookOpen,
  MessageSquareQuote,
  ScrollText,
  SlidersHorizontal,
  PlusCircle,
  Volume2,
  GraduationCap,
} from 'lucide-react';
import { dictionaryById } from '../data/dictionary';
import { getPriorityRecordingWordIds } from '../data/units';
import {
  surethTrainingPrompts,
  idiomAndHeritagePrompts,
} from '../data/trainingPrompts';
import {
  fetchRecordedPromptsForSpeaker,
  flushPendingCloudUploads,
  loadSavedSpeakerProfile,
  saveKioskRecording,
  saveSpeakerProfile,
  type SpeakerLocalizationProfile,
} from '../services/kioskStorage';
import { isSupabaseConfigured } from '../services/supabase';
import { useTheme } from '../context/ThemeContext';
import { formatSyllables } from '../utils/phonetics';

type KioskDeck = 'words' | 'sentences' | 'idioms';
type IdiomSubMode = 'custom' | 'prompts';

const VILLAGES = [
  'Tel Keppe',
  'Alqosh',
  'Batnaya',
  'Tisqopa (Telskuf)',
  'Karamlesh',
  'Qaraqosh (Baghdede)',
  'Baghdad',
  'Zakho',
  'Dohok',
  'Mosul',
  'Other',
];

function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.26);
    });
  } catch {
    // ignore audio autoplay restrictions
  }
}

function slugKey(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'speaker'
  );
}

export default function Kiosk() {
  const { resolvedTheme, toggleTheme } = useTheme();

  // Speaker & Localization Questionnaire state
  const [speaker, setSpeaker] = useState<SpeakerLocalizationProfile | null>(
    () => loadSavedSpeakerProfile()
  );
  const [showSetup, setShowSetup] = useState<boolean>(() => !loadSavedSpeakerProfile());

  // Setup Form State
  const [draftName, setDraftName] = useState(speaker?.speakerName || 'Baba');
  const [draftRole, setDraftRole] = useState(speaker?.roleLabel || 'Father (Baba)');
  const [draftDialect, setDraftDialect] = useState(speaker?.dialect || 'Tel Keppe');
  const [draftVillage, setDraftVillage] = useState(speaker?.villageOrigin || '');
  const [draftGrewUp, setDraftGrewUp] = useState(speaker?.grewUpWhere || '');
  const [draftLoanwords, setDraftLoanwords] = useState<SpeakerLocalizationProfile['loanwordStyle']>(
    speaker?.loanwordStyle || 'natural_mix'
  );
  const [draftPrefersScript, setDraftPrefersScript] = useState(speaker?.prefersScript ?? false);
  const [draftNotes, setDraftNotes] = useState(speaker?.pronunciationNotes || '');
  const [showExtraQuestions, setShowExtraQuestions] = useState(false);

  // Kiosk Decks & Navigation
  const [deck, setDeck] = useState<KioskDeck>('words');
  const [wordIdx, setWordIdx] = useState(0);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [idiomSubMode, setIdiomSubMode] = useState<IdiomSubMode>('custom');
  const [idiomPromptIdx, setIdiomPromptIdx] = useState(0);

  // Optional dialect override note per card (so transcript matches what parent actually said!)
  const [customTranscript, setCustomTranscript] = useState('');
  const [showDialectEdit, setShowDialectEdit] = useState(false);
  const [showScriptOnCard, setShowScriptOnCard] = useState(speaker?.prefersScript ?? false);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // Custom Idiom / Saying fields
  const [idiomTitle, setIdiomTitle] = useState('');
  const [idiomSureth, setIdiomSureth] = useState('');
  const [idiomLiteral, setIdiomLiteral] = useState('');
  const [idiomMeaning, setIdiomMeaning] = useState('');
  const [idiomWhen, setIdiomWhen] = useState('');

  // Cloud & Recorded Progress
  const [recordedSet, setRecordedSet] = useState<Set<string>>(new Set());
  const [cloudTotal, setCloudTotal] = useState(0);
  const [pendingUploads, setPendingUploads] = useState(0);
  const [syncingPending, setSyncingPending] = useState(false);

  // Live Recorder State
  const [isRecording, setIsRecording] = useState(false);
  const [tapModeActive, setTapModeActive] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [lastTake, setLastTake] = useState<{
    url: string;
    synced: boolean;
    label: string;
    error?: string;
  } | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const pressStartRef = useRef<number>(0);
  const recordStartRef = useRef<number>(0);
  const analyserRafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const orderedWords = useMemo(
    () => getPriorityRecordingWordIds().map((id) => dictionaryById[id]).filter(Boolean),
    []
  );

  // Refresh recorded count + flush any pending offline takes when speaker changes or network returns
  const refreshCloudState = useCallback(async (spkKey: string) => {
    const res = await fetchRecordedPromptsForSpeaker(spkKey);
    setRecordedSet(res.promptIds);
    setCloudTotal(res.cloudCount);
    setPendingUploads(res.pendingCount);
  }, []);

  useEffect(() => {
    if (!speaker) return;
    setShowScriptOnCard(speaker.prefersScript);
    refreshCloudState(speaker.speakerKey);

    // Jump to first unrecorded word automatically on open
    fetchRecordedPromptsForSpeaker(speaker.speakerKey).then(({ promptIds }) => {
      const firstUnrecorded = orderedWords.findIndex((w) => !promptIds.has(w.id));
      if (firstUnrecorded >= 0) setWordIdx(firstUnrecorded);
    });
  }, [speaker, orderedWords, refreshCloudState]);

  useEffect(() => {
    const handleOnline = async () => {
      if (!speaker) return;
      const res = await flushPendingCloudUploads();
      if (res.uploaded > 0) refreshCloudState(speaker.speakerKey);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [speaker, refreshCloudState]);

  useEffect(() => {
    return () => {
      if (lastTake?.url) URL.revokeObjectURL(lastTake.url);
    };
  }, [lastTake]);

  // Reset per-card helper states when switching cards
  const resetCardState = () => {
    setCustomTranscript('');
    setShowDialectEdit(false);
    setMicError(null);
  };

  const currentWord = orderedWords[wordIdx] || orderedWords[0];
  const currentSentence = surethTrainingPrompts[sentenceIdx] || surethTrainingPrompts[0];
  const currentIdiomPrompt = idiomAndHeritagePrompts[idiomPromptIdx] || idiomAndHeritagePrompts[0];

  const activeCard = useMemo(() => {
    if (deck === 'words') {
      return {
        deck: 'word' as const,
        promptId: currentWord.id,
        sureth: currentWord.word,
        phonetic: formatSyllables(currentWord.phonetic),
        script: currentWord.script,
        english: currentWord.translation,
        badge: currentWord.category,
        index: wordIdx,
        total: orderedWords.length,
      };
    }
    if (deck === 'sentences') {
      return {
        deck: 'sentence' as const,
        promptId: currentSentence.id,
        sureth: currentSentence.sureth,
        phonetic: currentSentence.phonetic,
        script: currentSentence.script,
        english: currentSentence.english,
        badge: currentSentence.focus,
        index: sentenceIdx,
        total: surethTrainingPrompts.length,
      };
    }
    if (idiomSubMode === 'prompts') {
      return {
        deck: currentIdiomPrompt.kind,
        promptId: currentIdiomPrompt.id,
        sureth: currentIdiomPrompt.title,
        phonetic: currentIdiomPrompt.hintSureth || '',
        script: '',
        english: currentIdiomPrompt.promptQuestion,
        badge: currentIdiomPrompt.kind === 'story' ? 'Oral Heritage Story' : 'Old Saying / Mathla',
        index: idiomPromptIdx,
        total: idiomAndHeritagePrompts.length,
      };
    }
    return {
      deck: 'idiom' as const,
      promptId: `custom-idiom-${Date.now()}`,
      sureth: idiomSureth || idiomTitle || 'Dad / Mom Custom Saying',
      phonetic: '',
      script: '',
      english: idiomMeaning || idiomLiteral || 'Recorded custom Sureth saying & explanation',
      badge: 'New Custom Saying',
      index: 0,
      total: 1,
    };
  }, [
    deck,
    currentWord,
    wordIdx,
    orderedWords.length,
    currentSentence,
    sentenceIdx,
    idiomSubMode,
    currentIdiomPrompt,
    idiomPromptIdx,
    idiomTitle,
    idiomSureth,
    idiomLiteral,
    idiomMeaning,
  ]);

  const goNext = useCallback(() => {
    resetCardState();
    if (deck === 'words') {
      setWordIdx((i) => Math.min(orderedWords.length - 1, i + 1));
    } else if (deck === 'sentences') {
      setSentenceIdx((i) => Math.min(surethTrainingPrompts.length - 1, i + 1));
    } else if (idiomSubMode === 'prompts') {
      setIdiomPromptIdx((i) => Math.min(idiomAndHeritagePrompts.length - 1, i + 1));
    }
  }, [deck, orderedWords.length, idiomSubMode]);

  const goPrev = useCallback(() => {
    resetCardState();
    if (deck === 'words') {
      setWordIdx((i) => Math.max(0, i - 1));
    } else if (deck === 'sentences') {
      setSentenceIdx((i) => Math.max(0, i - 1));
    } else if (idiomSubMode === 'prompts') {
      setIdiomPromptIdx((i) => Math.max(0, i - 1));
    }
  }, [deck, idiomSubMode]);

  const cleanupAudioGraph = () => {
    if (analyserRafRef.current) {
      cancelAnimationFrame(analyserRafRef.current);
      analyserRafRef.current = null;
    }
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setVoiceLevel(0);
  };

  const stopRecordingAndUpload = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setTapModeActive(false);
  }, []);

  const startRecording = useCallback(async () => {
    if (!speaker || isRecording || uploading) return;
    setMicError(null);

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Microphone is not supported on this browser. Try Safari on iPhone or Chrome on Android.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          channelCount: 1,
        },
      });
      streamRef.current = stream;

      // Live volume meter so elders clearly see their voice being heard!
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tickMeter = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) {
            const norm = (data[i] - 128) / 128;
            sum += norm * norm;
          }
          const rms = Math.sqrt(sum / data.length);
          setVoiceLevel(Math.min(1, rms * 5.5));
          analyserRafRef.current = requestAnimationFrame(tickMeter);
        };
        tickMeter();
      } catch {
        // meter optional
      }

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recordStartRef.current = Date.now();
      setElapsedMs(0);

      timerRef.current = window.setInterval(() => {
        setElapsedMs(Date.now() - recordStartRef.current);
      }, 100);

      // Snapshot active card metadata at recording start
      const snapCard = { ...activeCard };
      const snapCustomText = customTranscript.trim();
      const snapIdiom = {
        title: idiomTitle.trim() || (idiomSubMode === 'prompts' ? currentIdiomPrompt.title : 'Family Saying'),
        sureth: idiomSureth.trim(),
        literal: idiomLiteral.trim(),
        meaning: idiomMeaning.trim(),
        when: idiomWhen.trim(),
      };

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        const durationMs = Math.max(300, Date.now() - recordStartRef.current);
        cleanupAudioGraph();

        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size < 400) {
          setMicError('Recording was too short—hold the button a little longer while speaking!');
          return;
        }

        const previewObjUrl = URL.createObjectURL(blob);
        setUploading(true);

        const isCustomIdiom = deck === 'idioms' && idiomSubMode === 'custom';
        const finalSureth = snapCustomText || (isCustomIdiom ? snapIdiom.sureth || snapIdiom.title : snapCard.sureth);

        const saveRes = await saveKioskRecording(
          {
            deck: snapCard.deck,
            promptId: isCustomIdiom ? `custom-idiom-${Date.now()}` : snapCard.promptId,
            speakerKey: speaker.speakerKey,
            speakerName: speaker.speakerName,
            dialect: speaker.dialect,
            surethText: finalSureth,
            phoneticText: snapCard.phonetic,
            englishText: snapCard.english,
            speakerNote: snapCustomText ? `Dialect variant noted: ${snapCustomText}` : undefined,
            idiomTitle: deck === 'idioms' ? snapIdiom.title : undefined,
            literalEnglish: deck === 'idioms' ? snapIdiom.literal : undefined,
            realMeaning: deck === 'idioms' ? snapIdiom.meaning : undefined,
            whenUsed: deck === 'idioms' ? snapIdiom.when : undefined,
            durationMs,
            mimeType: blob.type || 'audio/webm',
          },
          blob
        );

        setUploading(false);
        playSoftChime();

        setLastTake((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            url: previewObjUrl,
            synced: saveRes.synced,
            label: finalSureth,
            error: saveRes.error,
          };
        });

        setRecordedSet((prev) => new Set(prev).add(snapCard.promptId));
        if (saveRes.synced) {
          setCloudTotal((c) => c + 1);
        } else {
          setPendingUploads((p) => p + 1);
        }

        if (isCustomIdiom) {
          setIdiomTitle('');
          setIdiomSureth('');
          setIdiomLiteral('');
          setIdiomMeaning('');
          setIdiomWhen('');
        } else if (autoAdvance && (deck === 'words' || deck === 'sentences')) {
          window.setTimeout(() => {
            goNext();
          }, 950);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      cleanupAudioGraph();
      setMicError('Please allow microphone access when your phone asks, then press the mic again.');
    }
  }, [
    speaker,
    isRecording,
    uploading,
    activeCard,
    customTranscript,
    idiomTitle,
    idiomSureth,
    idiomLiteral,
    idiomMeaning,
    idiomWhen,
    deck,
    idiomSubMode,
    currentIdiomPrompt.title,
    autoAdvance,
    goNext,
  ]);

  // Dual-mode gesture: Hold >= 450ms -> Hold-to-Talk; Quick tap < 450ms -> Tap-to-Start / Tap-to-Stop!
  const handleMicPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (uploading) return;
    if (isRecording) {
      stopRecordingAndUpload();
      return;
    }
    pressStartRef.current = Date.now();
    startRecording();
  };

  const handleMicPointerUp = (e: React.PointerEvent) => {
    e.preventDefault();
    if (!isRecording) return;
    const heldMs = Date.now() - pressStartRef.current;
    if (heldMs >= 450) {
      stopRecordingAndUpload();
    } else {
      setTapModeActive(true);
    }
  };

  const handleFinishSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = draftName.trim() || 'Baba';
    const profile: SpeakerLocalizationProfile = {
      speakerKey: slugKey(cleanedName),
      speakerName: cleanedName,
      roleLabel: draftRole,
      dialect: draftDialect,
      villageOrigin: draftVillage.trim() || draftDialect,
      grewUpWhere: draftGrewUp.trim(),
      loanwordStyle: draftLoanwords,
      prefersScript: draftPrefersScript,
      pronunciationNotes: draftNotes.trim(),
    };
    await saveSpeakerProfile(profile);
    setSpeaker(profile);
    setShowSetup(false);
  };

  const handleManualFlush = async () => {
    if (!speaker || syncingPending) return;
    setSyncingPending(true);
    await flushPendingCloudUploads();
    await refreshCloudState(speaker.speakerKey);
    setSyncingPending(false);
  };

  // ===========================================================================
  // SCREEN 1: Quick Speaker Setup & Localization Questionnaire
  // ===========================================================================
  if (showSetup || !speaker) {
    return (
      <div className="min-h-[100dvh] bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 flex flex-col">
        <header className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-2xl w-full mx-auto">
          <div className="flex items-center gap-2.5">
            <img src="/assyrian-star.svg" alt="" className="w-9 h-9" />
            <div>
              <span className="font-display text-lg font-bold text-lapis-700 dark:text-white block leading-tight">
                Chaldean World
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                Voice Preservation Mode
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/learn"
              className="text-xs font-bold px-3 py-2 rounded-full bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 text-ink-600 dark:text-parchment-200 hover:border-lapis-400"
            >
              Learner App →
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark mode"
              className="p-2.5 rounded-full bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-5 h-5 text-gold-400" />
              ) : (
                <Moon className="w-5 h-5 text-lapis-600" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 pb-10">
          <form
            onSubmit={handleFinishSetup}
            className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-card p-6 sm:p-8 space-y-6"
          >
            <div className="text-center space-y-2">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-lapis-700 dark:text-white">
                Shlama! Who is speaking today?
              </h1>
              <p className="text-base text-ink-600 dark:text-parchment-200">
                Every recording is saved safely to the cloud to preserve your voice and train Chaldean World&apos;s Sureth AI.
              </p>
            </div>

            {/* Huge 1-Tap Parent Presets */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Baba', role: 'Father (Baba)', emoji: '👨' },
                { name: 'Yima', role: 'Mother (Yima)', emoji: '👩' },
                { name: '', role: 'Family Elder', emoji: '✨' },
              ].map((preset) => {
                const selected =
                  preset.name ? draftName === preset.name : draftName !== 'Baba' && draftName !== 'Yima';
                return (
                  <button
                    key={preset.role}
                    type="button"
                    onClick={() => {
                      setDraftName(preset.name || '');
                      setDraftRole(preset.role);
                    }}
                    className={`p-4 rounded-2xl border-2 text-center transition-all ${
                      selected
                        ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 shadow-sm'
                        : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50 dark:bg-lapis-950'
                    }`}
                  >
                    <span className="text-3xl block mb-1">{preset.emoji}</span>
                    <span className="font-bold text-base block">
                      {preset.name || 'Other'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="kiosk-speaker-name" className="block text-sm font-bold mb-1.5">
                Speaker Name
              </label>
              <input
                id="kiosk-speaker-name"
                type="text"
                required
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="e.g., Baba, Yima, Sawa Hanna..."
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-lg font-semibold outline-none focus:border-lapis-500"
              />
            </div>

            {/* Village / Dialect Picker */}
            <div className="space-y-2">
              <label className="block text-sm font-bold">
                Which village or city is your Sureth dialect from?
              </label>
              <div className="flex flex-wrap gap-2">
                {VILLAGES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setDraftDialect(v)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                      draftDialect === v
                        ? 'border-lapis-600 bg-lapis-600 text-white'
                        : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50 dark:bg-lapis-950 text-ink-700 dark:text-parchment-200'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Script Preference */}
            <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-200 dark:border-lapis-800 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-base">Show East Syriac Script (ܣܘܪܝܬ)?</p>
                <p className="text-sm text-ink-500 dark:text-parchment-300">
                  Turn ON if {draftName || 'the speaker'} likes reading Syriac letters alongside English phonetics.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={draftPrefersScript}
                onClick={() => setDraftPrefersScript((s) => !s)}
                className={`relative w-14 h-8 rounded-full transition-colors shrink-0 ${
                  draftPrefersScript ? 'bg-lapis-600 dark:bg-gold-500' : 'bg-parchment-300 dark:bg-lapis-700'
                }`}
              >
                <span
                  className={`block w-6 h-6 rounded-full bg-white shadow transform transition-transform ${
                    draftPrefersScript ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Optional Localization Questionnaire (Expandable so elders aren't slowed down) */}
            <div className="rounded-2xl border border-parchment-200 dark:border-lapis-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowExtraQuestions((x) => !x)}
                className="w-full px-4 py-3.5 bg-parchment-50 dark:bg-lapis-950 flex items-center justify-between text-sm font-bold text-lapis-700 dark:text-gold-300"
              >
                <span className="inline-flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Dialect &amp; Localization Questionnaire (Optional · Helps AI Accuracy)
                </span>
                <span>{showExtraQuestions ? 'Hide' : 'Open'}</span>
              </button>

              {showExtraQuestions && (
                <div className="p-4 space-y-4 bg-white dark:bg-lapis-900 border-t border-parchment-200 dark:border-lapis-800">
                  <div>
                    <label htmlFor="q-grewup" className="block text-sm font-bold mb-1">
                      Where did you grow up speaking Sureth?
                    </label>
                    <input
                      id="q-grewup"
                      type="text"
                      value={draftGrewUp}
                      onChange={(e) => setDraftGrewUp(e.target.value)}
                      placeholder="e.g., Born in Tel Keppe, lived in Baghdad, moved to Detroit/San Diego"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="q-village" className="block text-sm font-bold mb-1">
                      Family ancestral village (if different)
                    </label>
                    <input
                      id="q-village"
                      type="text"
                      value={draftVillage}
                      onChange={(e) => setDraftVillage(e.target.value)}
                      placeholder="e.g., Tel Keppe / Alqosh / Manghesh"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-bold mb-1.5">
                      Everyday speaking style
                    </span>
                    <div className="grid sm:grid-cols-3 gap-2">
                      {[
                        { id: 'pure_village' as const, label: 'Traditional village Sureth' },
                        { id: 'natural_mix' as const, label: 'Natural everyday mix' },
                        { id: 'diaspora_mix' as const, label: 'Modern diaspora mix' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDraftLoanwords(opt.id)}
                          className={`p-2.5 rounded-xl border-2 text-xs font-bold ${
                            draftLoanwords === opt.id
                              ? 'border-lapis-600 bg-lapis-50 dark:bg-lapis-800'
                              : 'border-parchment-200 dark:border-lapis-800'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="q-notes" className="block text-sm font-bold mb-1">
                      Special dialect or pronunciation notes for the AI
                    </label>
                    <textarea
                      id="q-notes"
                      rows={2}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="e.g., Soft 'th' sounds, specific Tel Keppe endings, favorite phrases..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4.5 py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-xl shadow-lg transition-all active:scale-[0.99]"
            >
              Start Recording as {draftName || 'Speaker'} →
            </button>
          </form>
        </main>
      </div>
    );
  }

  // ===========================================================================
  // SCREEN 2: Full-Screen Mobile Elder Recording Kiosk
  // ===========================================================================
  const isAlreadyRecorded = recordedSet.has(activeCard.promptId);
  const secondsText = (elapsedMs / 1000).toFixed(1);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 select-none">
      {/* Ultra-Clean Top Bar */}
      <header className="sticky top-0 z-20 bg-white/95 dark:bg-lapis-950/95 backdrop-blur-md border-b border-parchment-200 dark:border-lapis-800 px-3 sm:px-6 py-2.5 pt-safe">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          {/* Speaker Switcher Pill */}
          <button
            type="button"
            onClick={() => setShowSetup(true)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-lapis-50 dark:bg-lapis-900 border border-lapis-200 dark:border-lapis-700 text-sm font-bold text-lapis-700 dark:text-white"
            title="Switch speaker or edit dialect questionnaire"
          >
            <User className="w-4 h-4 text-lapis-600 dark:text-gold-400" />
            <span className="truncate max-w-[130px] sm:max-w-none">
              {speaker.speakerName} · {speaker.dialect}
            </span>
          </button>

          {/* Cloud Status + Utilities */}
          <div className="flex items-center gap-1.5">
            {isSupabaseConfigured ? (
              pendingUploads > 0 ? (
                <button
                  type="button"
                  onClick={handleManualFlush}
                  disabled={syncingPending}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 text-xs font-extrabold"
                >
                  {syncingPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Cloud className="w-3.5 h-3.5" />
                  )}
                  <span>Sync {pendingUploads}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-400 text-xs font-extrabold">
                  <Cloud className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Cloud Ready</span>
                  <span>({cloudTotal})</span>
                </span>
              )
            ) : (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 text-xs font-bold"
                title="Connect Supabase in .env.local to sync phone recordings directly to your cloud bucket"
              >
                <CloudOff className="w-3.5 h-3.5" />
                <span>Local ({pendingUploads})</span>
              </span>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-4 h-4 text-gold-400" />
              ) : (
                <Moon className="w-4 h-4 text-lapis-600" />
              )}
            </button>

            <Link
              to="/learn"
              title="Open Learner App"
              className="p-2 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900 text-ink-600 dark:text-parchment-200"
              aria-label="Open Learner App"
            >
              <GraduationCap className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Deck Switcher Tabs */}
      <div className="max-w-2xl w-full mx-auto px-3 sm:px-6 pt-3">
        <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-sm">
          {[
            { id: 'words' as const, label: 'Words', icon: BookOpen },
            { id: 'sentences' as const, label: 'Sentences', icon: ScrollText },
            { id: 'idioms' as const, label: 'Sayings', icon: MessageSquareQuote },
          ].map((t) => {
            const Icon = t.icon;
            const active = deck === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  resetCardState();
                  setDeck(t.id);
                }}
                className={`py-3 px-2 rounded-xl text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-1.5 transition-all ${
                  active
                    ? 'bg-lapis-600 text-white shadow-sm'
                    : 'text-ink-600 dark:text-parchment-200 hover:bg-parchment-50 dark:hover:bg-lapis-800'
                }`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Prompt Stage */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-3 sm:px-6 py-4 flex flex-col justify-between gap-4">
        {deck === 'idioms' ? (
          /* ===================== SAYINGS, IDIOMS & ORAL HERITAGE ===================== */
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIdiomSubMode('custom')}
                className={`py-2.5 px-3 rounded-xl font-bold text-sm border-2 inline-flex items-center justify-center gap-1.5 ${
                  idiomSubMode === 'custom'
                    ? 'border-gold-500 bg-gold-50 dark:bg-gold-500/15 text-gold-700 dark:text-gold-300'
                    : 'border-parchment-200 dark:border-lapis-800 bg-white dark:bg-lapis-900'
                }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Dad/Mom Saying</span>
              </button>
              <button
                type="button"
                onClick={() => setIdiomSubMode('prompts')}
                className={`py-2.5 px-3 rounded-xl font-bold text-sm border-2 inline-flex items-center justify-center gap-1.5 ${
                  idiomSubMode === 'prompts'
                    ? 'border-gold-500 bg-gold-50 dark:bg-gold-500/15 text-gold-700 dark:text-gold-300'
                    : 'border-parchment-200 dark:border-lapis-800 bg-white dark:bg-lapis-900'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Memory Prompts ({idiomAndHeritagePrompts.length})</span>
              </button>
            </div>

            {idiomSubMode === 'custom' ? (
              <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-gold-300 dark:border-gold-500/40 p-5 sm:p-6 shadow-card space-y-3.5 select-text">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                    Old Sayings · Mathle (ܡܬܠܐ) · Figures of Speech
                  </span>
                  <h1 className="font-display text-2xl font-bold mt-0.5">
                    Capture a Chaldean Saying
                  </h1>
                  <p className="text-sm text-ink-500 dark:text-parchment-300 mt-0.5">
                    Just hold/tap the mic below and let {speaker.speakerName} say the expression in Sureth AND explain what it means! Optional notes below help localize the AI.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={idiomTitle}
                    onChange={(e) => setIdiomTitle(e.target.value)}
                    placeholder="Short label (e.g., Saying about patience)"
                    className="px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                  />
                  <input
                    type="text"
                    value={idiomSureth}
                    onChange={(e) => setIdiomSureth(e.target.value)}
                    placeholder="Sureth words (optional phonetics)"
                    className="px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                  />
                </div>

                <input
                  type="text"
                  value={idiomLiteral}
                  onChange={(e) => setIdiomLiteral(e.target.value)}
                  placeholder="Literal English (e.g., 'The fox couldn't reach the grapes')"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                />

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={idiomMeaning}
                    onChange={(e) => setIdiomMeaning(e.target.value)}
                    placeholder="What it REALLY means"
                    className="px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                  />
                  <input
                    type="text"
                    value={idiomWhen}
                    onChange={(e) => setIdiomWhen(e.target.value)}
                    placeholder="When do elders say this?"
                    className="px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm outline-none focus:border-lapis-500"
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 p-6 sm:p-8 shadow-card space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
                    {activeCard.badge} · {idiomPromptIdx + 1}/{idiomAndHeritagePrompts.length}
                  </span>
                  {isAlreadyRecorded && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-tigris-700 dark:text-tigris-400">
                      <CheckCircle2 className="w-4 h-4" /> Recorded
                    </span>
                  )}
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-bold text-lapis-700 dark:text-white">
                  {currentIdiomPrompt.title}
                </h1>
                <p className="text-lg sm:text-xl font-medium text-ink-800 dark:text-parchment-100 leading-relaxed">
                  {currentIdiomPrompt.promptQuestion}
                </p>
                {currentIdiomPrompt.hintSureth && (
                  <p className="text-sm text-ink-500 dark:text-parchment-300 bg-parchment-50 dark:bg-lapis-950 rounded-xl p-3">
                    💡 {currentIdiomPrompt.hintSureth}
                  </p>
                )}
                {currentIdiomPrompt.hintMeaning && (
                  <p className="text-sm font-semibold text-lapis-700 dark:text-gold-300">
                    {currentIdiomPrompt.hintMeaning}
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          /* ===================== GIANT ELDER WORD / SENTENCE CARD ===================== */
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 p-6 sm:p-9 shadow-card flex flex-col justify-between min-h-[290px] sm:min-h-[340px]">
            {/* Card Meta Row */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300">
                {activeCard.badge} · {activeCard.index + 1} / {activeCard.total}
              </span>

              <div className="flex items-center gap-2">
                {isAlreadyRecorded && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-400 text-xs font-extrabold">
                    <CheckCircle2 className="w-4 h-4" /> Saved
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowScriptOnCard((s) => !s)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                    showScriptOnCard
                      ? 'bg-gold-100 text-gold-700 border-gold-300 dark:bg-gold-500/20 dark:text-gold-300'
                      : 'border-parchment-200 dark:border-lapis-700 text-ink-500 dark:text-parchment-300'
                  }`}
                >
                  <span className="syriac-text text-sm" lang="syr">ܣܘܪܝܬ</span>
                </button>
              </div>
            </div>

            {/* Huge Legible Prompt */}
            <div className="text-center py-4 space-y-2.5">
              <p className="text-lg sm:text-xl font-bold text-ink-500 dark:text-parchment-300">
                &ldquo;{activeCard.english}&rdquo;
              </p>

              <h1
                className={`font-display font-bold text-ink-900 dark:text-white leading-tight break-words ${
                  deck === 'words'
                    ? 'text-4xl sm:text-6xl'
                    : 'text-2xl sm:text-4xl'
                }`}
              >
                {customTranscript || activeCard.sureth}
              </h1>

              {activeCard.phonetic && !customTranscript && (
                <p className="text-xl sm:text-2xl font-medium text-lapis-600 dark:text-lapis-300">
                  {activeCard.phonetic}
                </p>
              )}

              {showScriptOnCard && activeCard.script && (
                <p
                  className="syriac-text text-3xl sm:text-5xl text-gold-700 dark:text-gold-300 pt-1"
                  lang="syr"
                >
                  {activeCard.script}
                </p>
              )}
            </div>

            {/* Optional Local Dialect Correction Toggle */}
            <div className="pt-3 border-t border-parchment-100 dark:border-lapis-800 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-500 dark:text-parchment-300">
                <button
                  type="button"
                  onClick={() => setShowDialectEdit((e) => !e)}
                  className="text-lapis-600 dark:text-gold-300 hover:underline font-bold"
                >
                  {showDialectEdit
                    ? 'Close dialect note'
                    : `Say it differently in ${speaker.dialect}? Edit spelling`}
                </button>

                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                    className="accent-lapis-600 rounded"
                  />
                  Auto-next
                </label>
              </div>

              {showDialectEdit && (
                <input
                  type="text"
                  value={customTranscript}
                  onChange={(e) => setCustomTranscript(e.target.value)}
                  placeholder={`Type how ${speaker.speakerName} actually says it in ${speaker.dialect}...`}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-lapis-300 dark:border-lapis-700 text-sm font-semibold outline-none select-text"
                />
              )}
            </div>
          </div>
        )}

        {/* Last Recording Playback & Cloud Confirmation */}
        {(lastTake || micError) && (
          <div className="space-y-2">
            {micError && (
              <div
                role="alert"
                className="rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-200 text-center"
              >
                {micError}
              </div>
            )}

            {lastTake && (
              <div className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 px-4 py-3 flex items-center justify-between gap-3 shadow-sm">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 text-tigris-700 dark:text-tigris-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {lastTake.synced
                        ? 'Uploaded to Cloud!'
                        : isSupabaseConfigured
                          ? 'Saved on Phone (will sync when online)'
                          : 'Saved on Device (connect Supabase for cloud)'}
                    </span>
                  </p>
                  <p className="text-xs text-ink-500 dark:text-parchment-300 truncate mt-0.5">
                    {lastTake.label}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const a = new Audio(lastTake.url);
                    a.play().catch(() => {});
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300 text-xs font-bold shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Replay
                </button>
              </div>
            )}
          </div>
        )}

        {/* ===================== GIANT ELDER MIC DOCK ===================== */}
        <div className="pb-4 pb-safe">
          <div className="text-center mb-3">
            {uploading ? (
              <p className="text-sm font-extrabold text-lapis-600 dark:text-gold-300 inline-flex items-center gap-1.5">
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving to Cloud...
              </p>
            ) : isRecording ? (
              <p className="text-base font-extrabold text-red-600 dark:text-red-400 inline-flex items-center gap-2">
                <Volume2 className="w-5 h-5 animate-pulse" />
                <span>
                  Listening ({secondsText}s) — {tapModeActive ? 'Tap mic when done' : 'Release when done'}
                </span>
              </p>
            ) : (
              <p className="text-sm sm:text-base font-bold text-ink-600 dark:text-parchment-200">
                Hold mic while speaking — or tap once to start &amp; tap to stop
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
            {/* Giant Back Button */}
            <button
              type="button"
              disabled={deck === 'idioms' && idiomSubMode === 'custom'}
              onClick={goPrev}
              aria-label="Previous card"
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-white dark:bg-lapis-900 border-2 border-parchment-300 dark:border-lapis-700 hover:border-lapis-500 disabled:opacity-30 flex flex-col items-center justify-center shadow-sm active:scale-95 transition-all"
            >
              <ChevronLeft className="w-7 h-7" />
              <span className="text-[11px] font-bold">Back</span>
            </button>

            {/* Giant Reactive Mic Button */}
            <div className="relative flex items-center justify-center">
              {/* Live Voice Ring */}
              {isRecording && (
                <span
                  aria-hidden="true"
                  className="absolute rounded-full bg-red-500/25 transition-transform duration-75 pointer-events-none"
                  style={{
                    width: '124px',
                    height: '124px',
                    transform: `scale(${1.08 + voiceLevel * 0.45})`,
                  }}
                />
              )}

              <button
                type="button"
                disabled={uploading}
                onPointerDown={handleMicPointerDown}
                onPointerUp={handleMicPointerUp}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={isRecording ? 'Stop recording' : 'Hold or tap to record voice'}
                className={`relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center text-white font-extrabold shadow-2xl transition-all touch-none ${
                  isRecording
                    ? 'bg-red-600 scale-105 ring-4 ring-red-300 dark:ring-red-500/50'
                    : uploading
                      ? 'bg-lapis-500 opacity-75'
                      : 'bg-gradient-to-br from-flame-500 to-flame-600 hover:from-flame-600 hover:to-flame-600 active:scale-95 ring-4 ring-flame-400/25'
                }`}
              >
                {uploading ? (
                  <Loader2 className="w-10 h-10 animate-spin" />
                ) : isRecording ? (
                  <>
                    <Square className="w-9 h-9 fill-current mb-1" />
                    <span className="text-xs uppercase tracking-wider">Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-11 h-11 mb-1" />
                    <span className="text-xs uppercase tracking-wider">Speak</span>
                  </>
                )}
              </button>
            </div>

            {/* Giant Next / Skip Button */}
            <button
              type="button"
              disabled={deck === 'idioms' && idiomSubMode === 'custom'}
              onClick={goNext}
              aria-label="Next card"
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-white dark:bg-lapis-900 border-2 border-parchment-300 dark:border-lapis-700 hover:border-lapis-500 disabled:opacity-30 flex flex-col items-center justify-center shadow-sm active:scale-95 transition-all"
            >
              <ChevronRight className="w-7 h-7" />
              <span className="text-[11px] font-bold">
                {isAlreadyRecorded ? 'Next' : 'Skip'}
              </span>
            </button>
          </div>

          {isAlreadyRecorded && !isRecording && deck !== 'idioms' && (
            <p className="text-center text-xs text-ink-500 dark:text-parchment-300 mt-3 inline-flex items-center justify-center gap-1 w-full">
              <RotateCcw className="w-3.5 h-3.5" />
              Press Speak again anytime to record a second take
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
