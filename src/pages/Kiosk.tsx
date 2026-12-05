import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Mic,
  Square,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  User,
  Sun,
  Moon,
  Volume2,
  GraduationCap,
  Share2,
  ThumbsUp,
  Flag,
  MapPin,
  HelpCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ELICITATION_PACKS,
  type ElicitationPack,
  type ElicitationPrompt,
} from '../data/elicitationPacks';
import {
  fetchCommunityPreservationStats,
  fetchCommunityVerificationFeed,
  fetchDialectComparisonRecordings,
  fetchRecordedPromptsForSpeaker,
  flushPendingCloudUploads,
  loadSavedSpeakerProfile,
  saveKioskRecording,
  saveSpeakerProfile,
  voteOnRecording,
  type CommunityFeedRecording,
  type CommunityPreservationStats,
  type SpeakerLocalizationProfile,
} from '../services/kioskStorage';
import { isSupabaseConfigured } from '../services/supabase';
import { useTheme } from '../context/ThemeContext';

import SocialShareModal from '../components/SocialShareModal';
import PreservationSplashModal from '../components/PreservationSplashModal';

type KioskView = 'record' | 'verify' | 'dialects';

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
  'Manghesh',
  'Ankawa',
  'Other',
];

function playSoftChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    // audio autoplay fallback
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

  // Active View: Record (Default Kiosk) | Verify (Community Feed) | Dialects (Living Atlas)
  const [view, setView] = useState<KioskView>('record');

  // Speaker Profile (Dialect Passport)
  const [speaker, setSpeaker] = useState<SpeakerLocalizationProfile | null>(() =>
    loadSavedSpeakerProfile()
  );
  const [showPassport, setShowPassport] = useState<boolean>(() => !loadSavedSpeakerProfile());

  // Project Goals Splash Screen State
  const [showGoalsSplash, setShowGoalsSplash] = useState<boolean>(() => {
    try {
      return !localStorage.getItem('chaldean-preservation-splash-seen');
    } catch {
      return true;
    }
  });

  const handleDismissGoals = () => {
    setShowGoalsSplash(false);
    try {
      localStorage.setItem('chaldean-preservation-splash-seen', 'true');
    } catch {
      // ignore
    }
  };

  // Passport Form Draft State
  const [draftName, setDraftName] = useState(speaker?.speakerName || 'Man');
  const [isAnonymous, setIsAnonymous] = useState(speaker?.speakerName.startsWith('Anonymous') || false);
  const [draftRole, setDraftRole] = useState(speaker?.roleLabel || 'Man');
  const [draftDialect, setDraftDialect] = useState(speaker?.dialect || 'Tel Keppe');
  const [draftAge, setDraftAge] = useState<SpeakerLocalizationProfile['ageGroup']>(
    speaker?.ageGroup || '50_69'
  );
  const [draftFluency, setDraftFluency] = useState<SpeakerLocalizationProfile['fluency']>(
    speaker?.fluency || 'native'
  );
  const [draftConsent, setDraftConsent] = useState(speaker?.consentGranted ?? true);
  const [showAdvancedPassport, setShowAdvancedPassport] = useState(false);
  const [draftVillage, setDraftVillage] = useState(speaker?.villageOrigin || '');
  const [draftGrewUp, setDraftGrewUp] = useState(speaker?.grewUpWhere || '');

  // Elicitation Packs State
  const [activePackId, setActivePackId] = useState<string>('pack-greetings');
  const [promptIdx, setPromptIdx] = useState<number>(0);
  const [packFinished, setPackFinished] = useState(false);
  const [showPackPicker, setShowPackPicker] = useState(false);

  // Optional manual spelling note per take (collapsed by default so elders just speak!)
  const [optionalSpelling, setOptionalSpelling] = useState('');
  const [showSpellingInput, setShowSpellingInput] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);

  // Cloud Counters & Recorded Sets
  const [recordedPromptIds, setRecordedPromptIds] = useState<Set<string>>(new Set());
  const [cloudCount, setCloudCount] = useState(0);
  const [pendingUploads, setPendingUploads] = useState(0);
  const [syncingPending, setSyncingPending] = useState(false);
  const [communityStats, setCommunityStats] = useState<CommunityPreservationStats>({
    totalRecordings: 0,
    totalVoices: 0,
    villagesCount: 0,
  });

  // Share Dialog State
  const [showShareModal, setShowShareModal] = useState(false);

  // Recorder State
  const [isRecording, setIsRecording] = useState(false);
  const [tapModeActive, setTapModeActive] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [voiceLevel, setVoiceLevel] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [lastTake, setLastTake] = useState<{
    url: string;
    synced: boolean;
    label: string;
  } | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  // Community Feed State (Verify & Atlas)
  const [feedItems, setFeedItems] = useState<CommunityFeedRecording[]>([]);
  const [feedLoading, setFeedLoading] = useState(false);
  const [votedIds, setVotedIds] = useState<Set<string>>(new Set());
  const [atlasPromptId, setAtlasPromptId] = useState<string>('greet-hello-male');
  const [atlasRecordings, setAtlasRecordings] = useState<CommunityFeedRecording[]>([]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const pressStartRef = useRef<number>(0);
  const recordStartRef = useRef<number>(0);
  const analyserRafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const activePack = useMemo(
    () => ELICITATION_PACKS.find((p) => p.id === activePackId) || ELICITATION_PACKS[0],
    [activePackId]
  );
  const currentPrompt: ElicitationPrompt = activePack.prompts[promptIdx] || activePack.prompts[0];

  const refreshState = useCallback(async (spkKey: string) => {
    const [rec, stats] = await Promise.all([
      fetchRecordedPromptsForSpeaker(spkKey),
      fetchCommunityPreservationStats(),
    ]);
    setRecordedPromptIds(rec.promptIds);
    setCloudCount(rec.cloudCount);
    setPendingUploads(rec.pendingCount);
    setCommunityStats(stats);
  }, []);

  useEffect(() => {
    fetchCommunityPreservationStats().then(setCommunityStats);
  }, []);

  useEffect(() => {
    if (!speaker) return;
    refreshState(speaker.speakerKey);
  }, [speaker, refreshState]);

  // Clean up recording object URLs
  useEffect(() => {
    return () => {
      if (lastTake?.url) URL.revokeObjectURL(lastTake.url);
    };
  }, [lastTake]);

  // Load Verify Feed when switching to Verify tab
  useEffect(() => {
    if (view === 'verify') {
      setFeedLoading(true);
      fetchCommunityVerificationFeed(40).then((items) => {
        setFeedItems(items);
        setFeedLoading(false);
      });
    } else if (view === 'dialects') {
      fetchDialectComparisonRecordings(atlasPromptId).then(setAtlasRecordings);
    }
  }, [view, atlasPromptId]);

  const cleanupAudio = () => {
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

      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recordStartRef.current = Date.now();
      setElapsedMs(0);

      timerRef.current = window.setInterval(() => {
        setElapsedMs(Date.now() - recordStartRef.current);
      }, 100);

      const snapPrompt = { ...currentPrompt };
      const snapPack = { ...activePack };
      const snapSpelling = optionalSpelling.trim();

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        const durationMs = Math.max(300, Date.now() - recordStartRef.current);
        cleanupAudio();

        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size < 400) {
          setMicError('Recording was too short—hold or tap the mic while speaking!');
          return;
        }

        const previewObjUrl = URL.createObjectURL(blob);
        setUploading(true);

        const res = await saveKioskRecording(
          {
            deck: snapPack.id === 'pack-idioms' ? 'idiom' : 'sentence',
            promptId: snapPrompt.id,
            packId: snapPack.id,
            speakerKey: speaker.speakerKey,
            speakerName: speaker.speakerName,
            dialect: speaker.dialect,
            surethText: snapSpelling || snapPrompt.englishPrompt,
            englishText: snapPrompt.englishPrompt,
            addresseeContext: snapPrompt.contextTag,
            speakerNote: snapSpelling ? `Spelling noted by speaker: ${snapSpelling}` : undefined,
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
            synced: res.synced,
            label: snapPrompt.englishPrompt,
          };
        });

        setRecordedPromptIds((prev) => new Set(prev).add(snapPrompt.id));
        if (res.synced) setCloudCount((c) => c + 1);
        else setPendingUploads((p) => p + 1);

        setOptionalSpelling('');
        setShowSpellingInput(false);

        // Auto-advance inside the 10-card pack
        if (autoAdvance) {
          window.setTimeout(() => {
            if (promptIdx < activePack.prompts.length - 1) {
              setPromptIdx((i) => i + 1);
            } else {
              setPackFinished(true);
            }
          }, 850);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      cleanupAudio();
      setMicError('Please allow microphone access in your browser settings and try again.');
    }
  }, [
    speaker,
    isRecording,
    uploading,
    currentPrompt,
    activePack,
    optionalSpelling,
    autoAdvance,
    promptIdx,
  ]);

  const handleMicDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (uploading) return;
    if (isRecording) {
      stopRecordingAndUpload();
      return;
    }
    pressStartRef.current = Date.now();
    startRecording();
  };

  const handleMicUp = (e: React.PointerEvent) => {
    e.preventDefault();
    if (!isRecording) return;
    const heldMs = Date.now() - pressStartRef.current;
    if (heldMs >= 450) {
      stopRecordingAndUpload();
    } else {
      setTapModeActive(true);
    }
  };

  const handleSavePassport = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = isAnonymous
      ? `Anonymous (${draftDialect})`
      : draftName.trim() || 'Man';

    const profile: SpeakerLocalizationProfile = {
      speakerKey: slugKey(finalName),
      speakerName: finalName,
      roleLabel: draftRole,
      dialect: draftDialect,
      villageOrigin: draftVillage.trim() || draftDialect,
      grewUpWhere: draftGrewUp.trim(),
      loanwordStyle: 'natural_mix',
      prefersScript: false,
      pronunciationNotes: '',
      ageGroup: draftAge,
      fluency: draftFluency,
      consentGranted: draftConsent,
    };

    await saveSpeakerProfile(profile);
    setSpeaker(profile);
    setShowPassport(false);
  };

  const handleVote = async (recordingId: string, voteType: 'up' | 'flag', suggestedText?: string) => {
    setVotedIds((prev) => new Set(prev).add(recordingId));
    await voteOnRecording({
      recordingId,
      voteType,
      suggestedSureth: suggestedText,
      reviewerDialect: speaker?.dialect,
    });
    setFeedItems((prev) =>
      prev.map((item) =>
        item.id === recordingId
          ? {
              ...item,
              upvotes: voteType === 'up' ? item.upvotes + 1 : item.upvotes,
              flags: voteType === 'flag' ? item.flags + 1 : item.flags,
            }
          : item
      )
    );
  };

  const handleManualFlush = async () => {
    if (!speaker || syncingPending) return;
    setSyncingPending(true);
    await flushPendingCloudUploads();
    await refreshState(speaker.speakerKey);
    setSyncingPending(false);
  };

  const switchPack = (pack: ElicitationPack) => {
    setActivePackId(pack.id);
    setPromptIdx(0);
    setPackFinished(false);
    setShowPackPicker(false);
    setOptionalSpelling('');
    setShowSpellingInput(false);
  };

  const isRecordedCurrent = recordedPromptIds.has(currentPrompt.id);
  const recordedInPackCount = activePack.prompts.filter((p) => recordedPromptIds.has(p.id)).length;
  const secondsText = (elapsedMs / 1000).toFixed(1);

  // ===========================================================================
  // SCREEN 1: DIALECT PASSPORT & OPEN PRESERVATION CONSENT MODAL
  // ===========================================================================
  if (showPassport || !speaker) {
    return (
      <div className="min-h-[100dvh] bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 flex flex-col justify-between p-4 sm:p-6 select-none">
        <header className="flex items-center justify-between max-w-lg w-full mx-auto pt-safe">
          <div className="flex items-center gap-2.5">
            <img src="/assyrian-star.svg" alt="" className="w-8 h-8" />
            <span className="font-display text-lg font-bold text-lapis-700 dark:text-white">
              Chaldean World
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGoalsSplash(true)}
              aria-label="Learn about project goals"
              title="Learn about project goals"
              className="p-2 rounded-full bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 text-ink-600 dark:text-parchment-200 hover:text-lapis-600"
            >
              <HelpCircle className="w-4 h-4 text-gold-600 dark:text-gold-400" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800"
            >
              {resolvedTheme === 'dark' ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-lapis-600" />}
            </button>
          </div>
        </header>

        <main className="max-w-lg w-full mx-auto my-auto py-4">
          <form
            onSubmit={handleSavePassport}
            className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-card p-6 space-y-5"
          >
            <div className="text-center space-y-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                Preserve Our Spoken Heritage
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-lapis-700 dark:text-white">
                Dialect Passport
              </h1>
              <p className="text-sm text-ink-600 dark:text-parchment-200 leading-relaxed">
                Take 2 minutes to record everyday phrases in how <em>your family</em> speaks Sureth. No right or wrong—all village dialects belong here!
              </p>
            </div>

            {/* Quick Speaker Selector: Man / Woman */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Man', name: 'Man', role: 'Man', emoji: '👨' },
                { label: 'Woman', name: 'Woman', role: 'Woman', emoji: '👩' },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setIsAnonymous(false);
                    setDraftName(opt.name);
                    setDraftRole(opt.role);
                  }}
                  className={`py-3.5 px-3 rounded-2xl border-2 font-bold text-base text-center transition-all flex items-center justify-center gap-2 ${
                    !isAnonymous && draftName === opt.name
                      ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-white shadow-sm'
                      : 'border-parchment-200 dark:border-lapis-800 bg-parchment-50 dark:bg-lapis-950 text-ink-700 dark:text-parchment-200'
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">
                    {opt.emoji}
                  </span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            {/* Name / Anonymous */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="passport-name" className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  Speaker Name
                </label>
                <label className="text-xs font-bold text-lapis-600 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="accent-lapis-600 rounded"
                  />
                  Keep Anonymous
                </label>
              </div>
              <input
                id="passport-name"
                type="text"
                disabled={isAnonymous}
                value={isAnonymous ? `Anonymous (${draftDialect})` : draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="e.g., Yousif, Maryam, or leave as Man/Woman..."
                className="w-full px-4 py-3 rounded-2xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-base font-semibold outline-none focus:border-lapis-500 disabled:opacity-50 select-text"
              />
            </div>

            {/* Village / Dialect Dropdown */}
            <div>
              <label
                htmlFor="passport-dialect-select"
                className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 block mb-1.5"
              >
                Village / Dialect of Origin
              </label>
              <select
                id="passport-dialect-select"
                value={draftDialect}
                onChange={(e) => setDraftDialect(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl border-2 border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950 text-base font-bold text-ink-900 dark:text-white outline-none focus:border-lapis-500 cursor-pointer"
              >
                {VILLAGES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            {/* Age & Fluency */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label htmlFor="passport-age" className="font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 block mb-1">
                  Generation / Age
                </label>
                <select
                  id="passport-age"
                  value={draftAge}
                  onChange={(e) => setDraftAge(e.target.value as SpeakerLocalizationProfile['ageGroup'])}
                  className="w-full p-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 font-semibold"
                >
                  <option value="70_plus">70+ (Elder / Pioneer)</option>
                  <option value="50_69">50–69 (Fluent Parent)</option>
                  <option value="30_49">30–49 (Younger Gen)</option>
                  <option value="under_30">Under 30 (Youth)</option>
                </select>
              </div>

              <div>
                <label htmlFor="passport-fluency" className="font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 block mb-1">
                  Fluency
                </label>
                <select
                  id="passport-fluency"
                  value={draftFluency}
                  onChange={(e) => setDraftFluency(e.target.value as SpeakerLocalizationProfile['fluency'])}
                  className="w-full p-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 font-semibold"
                >
                  <option value="native">Native / Mother Tongue</option>
                  <option value="fluent">Fluent Everyday</option>
                  <option value="heritage">Heritage Learner</option>
                </select>
              </div>
            </div>

            {/* Advanced Origins Questionnaire Toggle */}
            <div className="border border-parchment-200 dark:border-lapis-800 rounded-2xl overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setShowAdvancedPassport((s) => !s)}
                className="w-full py-2.5 px-3 bg-parchment-50 dark:bg-lapis-950 font-bold text-left flex items-center justify-between text-lapis-700 dark:text-gold-300"
              >
                <span>+ Specific Village / Upbringing details (Optional)</span>
                <span>{showAdvancedPassport ? 'Hide' : 'Add'}</span>
              </button>

              {showAdvancedPassport && (
                <div className="p-3 space-y-2.5 bg-white dark:bg-lapis-900 border-t border-parchment-200 dark:border-lapis-800">
                  <div>
                    <label htmlFor="adv-village" className="font-bold text-ink-500 block mb-1">
                      Ancestral Family Village
                    </label>
                    <input
                      id="adv-village"
                      type="text"
                      value={draftVillage}
                      onChange={(e) => setDraftVillage(e.target.value)}
                      placeholder="e.g., Tel Keppe, Alqosh, Manghesh..."
                      className="w-full p-2 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950"
                    />
                  </div>
                  <div>
                    <label htmlFor="adv-grewup" className="font-bold text-ink-500 block mb-1">
                      Where did they grow up speaking Sureth?
                    </label>
                    <input
                      id="adv-grewup"
                      type="text"
                      value={draftGrewUp}
                      onChange={(e) => setDraftGrewUp(e.target.value)}
                      placeholder="e.g., Baghdad, Mosul, Nineveh Plains..."
                      className="w-full p-2 rounded-xl border border-parchment-300 dark:border-lapis-700 bg-parchment-50 dark:bg-lapis-950"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Ethical Consent */}
            <label className="flex items-start gap-3 rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-3.5 text-xs text-ink-700 dark:text-parchment-200 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={draftConsent}
                onChange={(e) => setDraftConsent(e.target.checked)}
                className="mt-0.5 accent-lapis-600 rounded"
              />
              <span>
                <strong>Open Language Preservation Consent:</strong> I agree to donate my recordings to Chaldean World to preserve our language, build open learning resources, and train community AI models.
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-lg shadow-md active:scale-95 transition-all"
            >
              Start Recording ({draftDialect}) →
            </button>
          </form>
        </main>

        {/* Project Goals Splash Modal */}
        <PreservationSplashModal
          isOpen={showGoalsSplash}
          onClose={handleDismissGoals}
          onStartRecording={() => {
            handleDismissGoals();
            if (!speaker) setShowPassport(true);
          }}
        />
      </div>
    );
  }

  // ===========================================================================
  // SCREEN 2: BITE-SIZED 10-CARD PACK COMPLETED CELEBRATION
  // ===========================================================================
  if (packFinished) {
    const nextPackIdx = ELICITATION_PACKS.findIndex((p) => p.id === activePack.id) + 1;
    const nextPack = ELICITATION_PACKS[nextPackIdx] || ELICITATION_PACKS[0];

    return (
      <div className="min-h-[100dvh] bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 flex flex-col justify-between p-4 sm:p-6 animate-fade-in select-none">
        <header className="flex items-center justify-between max-w-md w-full mx-auto pt-safe">
          <div className="flex items-center gap-2">
            <img src="/assyrian-star.svg" alt="" className="w-8 h-8" />
            <span className="font-display font-bold">Chaldean World</span>
          </div>
          <button
            type="button"
            onClick={() => setPackFinished(false)}
            className="text-xs font-bold text-ink-500 hover:text-ink-900 dark:hover:text-white"
          >
            Review Pack
          </button>
        </header>

        <main className="max-w-md w-full mx-auto my-auto text-center space-y-6 py-6">
          <div className="w-20 h-20 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-600 dark:text-gold-400 mx-auto flex items-center justify-center text-4xl shadow-glow">
            {activePack.emoji}
          </div>

          <div className="space-y-1.5">
            <h1 className="font-display text-3xl font-bold text-lapis-700 dark:text-white">
              Basima Raba, {speaker.speakerName}!
            </h1>
            <p className="text-base text-ink-600 dark:text-parchment-200">
              You just preserved <strong>10 phrases</strong> in authentic <strong>{speaker.dialect}</strong> Sureth!
            </p>
          </div>

          {/* Live Community Preservation Impact Card */}
          <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card text-left space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400">
              Community Preservation Counter
            </p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950 p-2.5">
                <p className="text-xl font-extrabold text-lapis-700 dark:text-white">
                  {communityStats.totalRecordings}
                </p>
                <p className="text-[10px] font-bold text-ink-500 dark:text-parchment-300 uppercase">
                  Clips Saved
                </p>
              </div>
              <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950 p-2.5">
                <p className="text-xl font-extrabold text-gold-600 dark:text-gold-400">
                  {communityStats.totalVoices}
                </p>
                <p className="text-[10px] font-bold text-ink-500 dark:text-parchment-300 uppercase">
                  Speakers
                </p>
              </div>
              <div className="rounded-2xl bg-parchment-50 dark:bg-lapis-950 p-2.5">
                <p className="text-xl font-extrabold text-tigris-700 dark:text-tigris-400">
                  {communityStats.villagesCount}
                </p>
                <p className="text-[10px] font-bold text-ink-500 dark:text-parchment-300 uppercase">
                  Villages
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {/* Quick 1-Tap Social Share Grid */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `Help preserve our Chaldean language! I just recorded 10 phrases in our ${speaker.dialect} dialect on Chaldean World. Record your family's voice here: https://chaldeanworld.com`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-2 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24a7.51 7.51 0 0 1-1.4-1.74c-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3" />
                </svg>
                <span>WhatsApp</span>
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  'https://chaldeanworld.com'
                )}&quote=${encodeURIComponent(
                  `Help preserve our Chaldean language! Record 10 everyday phrases in your village dialect on Chaldean World.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-2 rounded-2xl bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-xs flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook</span>
              </a>

              <button
                type="button"
                onClick={() => setShowShareModal(true)}
                className="py-3 px-2 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-xs flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform"
              >
                <Share2 className="w-5 h-5" />
                <span>All Options</span>
              </button>
            </div>

            {/* Next 10-Card Pack */}
            <button
              type="button"
              onClick={() => switchPack(nextPack)}
              className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-base shadow-md inline-flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <span>Record 10 More: {nextPack.title} ({nextPack.emoji})</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setPackFinished(false);
                setShowPackPicker(true);
              }}
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-ink-500 dark:text-parchment-300 hover:text-ink-900 dark:hover:text-white"
            >
              Choose a different 10-prompt pack
            </button>
          </div>
        </main>

        <footer className="max-w-md w-full mx-auto text-center text-xs text-ink-500 dark:text-parchment-300 pb-safe">
          Saved directly to Chaldean World Cloud for AI training.
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // SCREEN 3: PHONE-FIRST ELDER RECORDING KIOSK STAGE
  // ===========================================================================
  return (
    <div className="h-[100dvh] flex flex-col justify-between bg-parchment-50 text-ink-900 dark:bg-lapis-950 dark:text-parchment-50 select-none overflow-hidden overscroll-none">
      {/* 1. COMPACT TOP HEADER */}
      <header className="px-3 sm:px-4 py-2 pt-safe bg-white/95 dark:bg-lapis-950/95 border-b border-parchment-200 dark:border-lapis-800 shrink-0">
        <div className="max-w-md mx-auto flex items-center justify-between gap-2">
          {/* Speaker Passport Pill */}
          <button
            type="button"
            onClick={() => setShowPassport(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-lapis-50 dark:bg-lapis-900 border border-lapis-200 dark:border-lapis-700 text-xs font-bold text-lapis-700 dark:text-white truncate shrink-0"
            title="Edit Dialect Passport"
          >
            <User className="w-3.5 h-3.5 text-lapis-600 dark:text-gold-400 shrink-0" />
            <span className="truncate max-w-[110px] sm:max-w-none">
              {speaker.speakerName} · {speaker.dialect}
            </span>
          </button>

          {/* Cloud Sync Status Indicator */}
          {isSupabaseConfigured ? (
            pendingUploads > 0 ? (
              <button
                type="button"
                onClick={handleManualFlush}
                disabled={syncingPending}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 text-[11px] font-extrabold shrink-0"
                title="Tap to upload offline takes now"
              >
                {syncingPending ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Cloud className="w-3 h-3" />
                )}
                <span>Sync {pendingUploads}</span>
              </button>
            ) : (
              <span
                className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-400 text-[11px] font-extrabold shrink-0"
                title={`Saved to cloud (${cloudCount} takes)`}
              >
                <Cloud className="w-3 h-3" />
                <span className="hidden sm:inline">Cloud</span>
                <span>({cloudCount})</span>
              </span>
            )
          ) : (
            <span
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300 text-[11px] font-bold shrink-0"
              title="Saved on device"
            >
              <CloudOff className="w-3 h-3" />
              <span>({pendingUploads})</span>
            </span>
          )}

          {/* Mode Switcher Pills (Record / Verify / Atlas) */}
          <div className="inline-flex rounded-full bg-parchment-100 dark:bg-lapis-900 p-0.5 border border-parchment-200 dark:border-lapis-800 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setView('record')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                view === 'record'
                  ? 'bg-lapis-600 text-white shadow-sm'
                  : 'text-ink-600 dark:text-parchment-200'
              }`}
            >
              Record
            </button>
            <button
              type="button"
              onClick={() => setView('verify')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                view === 'verify'
                  ? 'bg-lapis-600 text-white shadow-sm'
                  : 'text-ink-600 dark:text-parchment-200'
              }`}
            >
              Verify
            </button>
            <button
              type="button"
              onClick={() => setView('dialects')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                view === 'dialects'
                  ? 'bg-lapis-600 text-white shadow-sm'
                  : 'text-ink-600 dark:text-parchment-200'
              }`}
            >
              Atlas
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGoalsSplash(true)}
            aria-label="Learn about project goals"
            title="Learn about project goals"
            className="p-1.5 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900 text-ink-600 dark:text-parchment-200 shrink-0"
          >
            <HelpCircle className="w-4 h-4 text-gold-600 dark:text-gold-400" />
          </button>

          <button
            type="button"
            onClick={() => setShowShareModal(true)}
            aria-label="Share Chaldean World with family"
            title="Share Chaldean World with family"
            className="p-1.5 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900 text-ink-600 dark:text-parchment-200 shrink-0"
          >
            <Share2 className="w-4 h-4 text-lapis-600 dark:text-gold-400" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900 shrink-0"
          >
            {resolvedTheme === 'dark' ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-lapis-600" />}
          </button>

          <Link
            to="/learn"
            title="Open Full Learner App"
            aria-label="Open Full Learner App"
            className="p-1.5 rounded-full hover:bg-parchment-100 dark:hover:bg-lapis-900 text-ink-600 dark:text-parchment-200 shrink-0"
          >
            <GraduationCap className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* VIEW: COMMUNITY VERIFY FEED */}
      {view === 'verify' && (
        <section className="flex-1 overflow-y-auto px-4 py-4 max-w-md w-full mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Community Listen &amp; Verify</h2>
            <span className="text-xs text-ink-500 dark:text-parchment-300">
              {feedItems.length} recent clips
            </span>
          </div>
          <p className="text-xs text-ink-600 dark:text-parchment-200">
            Listen on your phone and tap 👍 to confirm clear Sureth pronunciation or 🚩 to flag unclear clips.
          </p>

          {feedLoading ? (
            <div className="py-12 text-center text-ink-500 font-semibold animate-pulse-soft">
              Loading fresh community clips...
            </div>
          ) : feedItems.length === 0 ? (
            <div className="rounded-3xl bg-white dark:bg-lapis-900 border border-dashed border-parchment-300 dark:border-lapis-700 p-8 text-center text-sm text-ink-500">
              No clips uploaded yet—switch to <strong>Record</strong> and submit the first take!
            </div>
          ) : (
            feedItems.map((item) => {
              const voted = votedIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-4 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-lapis-50 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300">
                      {item.dialect || 'Tel Keppe'}
                    </span>
                    <span className="text-ink-500 dark:text-parchment-300 font-medium">
                      by {item.speaker_name}
                    </span>
                  </div>

                  <div>
                    <p className="font-bold text-base text-ink-900 dark:text-white">
                      &ldquo;{item.english_text}&rdquo;
                    </p>
                    {item.addressee_context && (
                      <span className="text-[11px] font-bold text-gold-700 dark:text-gold-400">
                        {item.addressee_context}
                      </span>
                    )}
                  </div>

                  <audio src={item.public_url} controls className="w-full h-9" />

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      disabled={voted}
                      onClick={() => handleVote(item.id, 'up')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        voted
                          ? 'bg-tigris-100 text-tigris-700 dark:bg-tigris-600/30 dark:text-tigris-300'
                          : 'bg-tigris-50 dark:bg-tigris-600/15 text-tigris-700 dark:text-tigris-300 hover:bg-tigris-100'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Clear &amp; Accurate ({item.upvotes})</span>
                    </button>

                    <button
                      type="button"
                      disabled={voted}
                      onClick={() => handleVote(item.id, 'flag')}
                      className="p-1.5 rounded-lg text-ink-500 hover:text-red-600 text-xs"
                      title="Flag clip"
                      aria-label="Flag recording"
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      )}

      {/* VIEW: LIVING DIALECT ATLAS */}
      {view === 'dialects' && (
        <section className="flex-1 overflow-y-auto px-4 py-4 max-w-md w-full mx-auto space-y-3">
          <div>
            <h2 className="font-display text-lg font-bold flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold-600" /> Living Dialect Atlas
            </h2>
            <p className="text-xs text-ink-600 dark:text-parchment-200 mt-0.5">
              Compare how different Chaldean villages pronounce the same phrase side-by-side.
            </p>
          </div>

          <div>
            <label htmlFor="atlas-phrase-select" className="block text-xs font-bold uppercase tracking-wider text-ink-500 mb-1">
              Select English Phrase
            </label>
            <select
              id="atlas-phrase-select"
              value={atlasPromptId}
              onChange={(e) => setAtlasPromptId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-lapis-900 border border-parchment-300 dark:border-lapis-700 text-sm font-semibold"
            >
              {ELICITATION_PACKS.flatMap((p) => p.prompts).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.englishPrompt} {p.contextTag ? `(${p.contextTag})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 pt-2">
            {atlasRecordings.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-lapis-900 border border-dashed border-parchment-300 dark:border-lapis-700 p-6 text-center text-sm text-ink-500">
                No takes recorded for this phrase yet—switch to <strong>Record</strong> and submit the first one!
              </div>
            ) : (
              atlasRecordings.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-3.5 shadow-sm space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs px-2.5 py-0.5 rounded-full bg-gold-100 dark:bg-gold-500/20 text-gold-700 dark:text-gold-300">
                      {rec.dialect}
                    </span>
                    <span className="text-xs text-ink-500 dark:text-parchment-300">
                      {rec.speaker_name}
                    </span>
                  </div>
                  <audio src={rec.public_url} controls className="w-full h-8" />
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* VIEW: MAIN PHONE RECORDING STAGE (DEFAULT) */}
      {view === 'record' && (
        <>
          {/* Pack Selector Button & Progress Tracker */}
          <div className="px-4 pt-2 max-w-md w-full mx-auto shrink-0">
            <button
              type="button"
              onClick={() => setShowPackPicker((p) => !p)}
              className="w-full py-2 px-3 rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 flex items-center justify-between text-xs font-bold shadow-sm"
            >
              <span className="inline-flex items-center gap-1.5 truncate">
                <span>{activePack.emoji}</span>
                <span className="truncate">{activePack.title}</span>
              </span>
              <span className="text-lapis-600 dark:text-gold-400 shrink-0">
                {promptIdx + 1} of 10 ({recordedInPackCount}/10 saved) ▾
              </span>
            </button>

            {/* Pack Picker Dropdown */}
            {showPackPicker && (
              <div className="mt-1 p-2 rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-xl space-y-1 z-30">
                {ELICITATION_PACKS.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => switchPack(pack)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors ${
                      activePack.id === pack.id
                        ? 'bg-lapis-600 text-white'
                        : 'hover:bg-parchment-50 dark:hover:bg-lapis-800'
                    }`}
                  >
                    <span>
                      {pack.emoji} {pack.title}
                    </span>
                    <span className="text-[11px] opacity-80">10 prompts</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. CENTER STAGE: STRICTLY ENGLISH PROMPT + CONTEXT PILL (NO PRE-WRITTEN SURETH) */}
          <main className="flex-1 px-4 py-2 max-w-md w-full mx-auto flex flex-col justify-center">
            <div className="rounded-3xl bg-white dark:bg-lapis-900 border-2 border-parchment-200 dark:border-lapis-800 p-6 sm:p-7 shadow-card flex flex-col justify-between min-h-[220px]">
              {/* Context Tag Header */}
              <div className="flex items-center justify-between gap-2">
                {currentPrompt.contextTag ? (
                  <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-100 dark:bg-gold-500/25 text-gold-700 dark:text-gold-300">
                    {currentPrompt.contextTag}
                  </span>
                ) : (
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-parchment-100 dark:bg-lapis-800 text-ink-500 dark:text-parchment-300">
                    Prompt {promptIdx + 1} of 10
                  </span>
                )}

                {isRecordedCurrent && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-400 text-xs font-extrabold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Saved
                  </span>
                )}
              </div>

              {/* Huge English Prompt (Elicitation) */}
              <div className="text-center py-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
                  How do you say in {speaker.dialect}?
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white leading-tight">
                  &ldquo;{currentPrompt.englishPrompt}&rdquo;
                </h1>
                {currentPrompt.helpTip && (
                  <p className="text-xs sm:text-sm text-ink-500 dark:text-parchment-300 max-w-xs mx-auto">
                    💡 {currentPrompt.helpTip}
                  </p>
                )}
              </div>

              {/* Optional Spelling (Collapsed by Default) */}
              <div className="pt-2 border-t border-parchment-100 dark:border-lapis-800 flex items-center justify-between text-xs font-semibold text-ink-500 dark:text-parchment-300">
                <button
                  type="button"
                  onClick={() => setShowSpellingInput((s) => !s)}
                  className="text-lapis-600 dark:text-gold-300 font-bold hover:underline"
                >
                  {showSpellingInput ? 'Hide spelling note' : '+ Add how you spell it (optional)'}
                </button>
                <label className="inline-flex items-center gap-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                    className="accent-lapis-600 rounded"
                  />
                  Auto-next
                </label>
              </div>

              {showSpellingInput && (
                <input
                  type="text"
                  value={optionalSpelling}
                  onChange={(e) => setOptionalSpelling(e.target.value)}
                  placeholder="Type your dialect phonetics (e.g., Ramsha Taba / Brikh Ramsha)..."
                  className="mt-2 w-full px-3 py-2 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-lapis-300 dark:border-lapis-700 text-sm font-semibold outline-none select-text"
                />
              )}
            </div>

            {/* Error or Last Take Notification */}
            {micError && (
              <div
                role="alert"
                className="mt-2 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-800 p-2.5 text-xs font-semibold text-red-700 dark:text-red-200 text-center"
              >
                {micError}
              </div>
            )}
          </main>

          {/* 3. BOTTOM THUMB ZONE (FIXED `100dvh` NO-SCROLL LAYOUT) */}
          <footer className="px-4 pb-4 pb-safe bg-white/95 dark:bg-lapis-950/95 border-t border-parchment-200 dark:border-lapis-800 shrink-0">
            <div className="max-w-md mx-auto space-y-2 pt-2">
              {/* Mic Status & Timer */}
              <div className="text-center h-6 flex items-center justify-center">
                {uploading ? (
                  <span className="text-xs font-extrabold text-lapis-600 dark:text-gold-300 inline-flex items-center gap-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading take...
                  </span>
                ) : isRecording ? (
                  <span className="text-sm font-extrabold text-red-600 dark:text-red-400 inline-flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 animate-pulse" />
                    <span>Listening ({secondsText}s) · {tapModeActive ? 'Tap mic to stop' : 'Release when done'}</span>
                  </span>
                ) : lastTake ? (
                  <button
                    type="button"
                    onClick={() => {
                      const a = new Audio(lastTake.url);
                      a.play().catch(() => {});
                    }}
                    className="text-xs font-bold text-tigris-700 dark:text-tigris-400 inline-flex items-center gap-1 hover:underline"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Saved! Tap to replay</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-ink-500 dark:text-parchment-300">
                    Hold while speaking · or tap once to start/stop
                  </span>
                )}
              </div>

              {/* Giant Mobile Controls */}
              <div className="flex items-center justify-between gap-4">
                {/* Back Button */}
                <button
                  type="button"
                  disabled={promptIdx === 0}
                  onClick={() => {
                    setPromptIdx((i) => Math.max(0, i - 1));
                    setOptionalSpelling('');
                  }}
                  aria-label="Previous prompt"
                  className="w-16 h-16 rounded-2xl bg-parchment-100 dark:bg-lapis-900 border-2 border-parchment-300 dark:border-lapis-700 hover:border-lapis-500 disabled:opacity-30 flex flex-col items-center justify-center active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                  <span className="text-[10px] font-bold">Back</span>
                </button>

                {/* Giant Reactive Mic Button */}
                <div className="relative flex items-center justify-center">
                  {isRecording && (
                    <span
                      aria-hidden="true"
                      className="absolute rounded-full bg-red-500/25 transition-transform duration-75 pointer-events-none"
                      style={{
                        width: '116px',
                        height: '116px',
                        transform: `scale(${1.05 + voiceLevel * 0.45})`,
                      }}
                    />
                  )}

                  <button
                    type="button"
                    disabled={uploading}
                    onPointerDown={handleMicDown}
                    onPointerUp={handleMicUp}
                    onContextMenu={(e) => e.preventDefault()}
                    aria-label={isRecording ? 'Stop recording' : 'Hold or tap to speak in Sureth'}
                    className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center text-white font-extrabold shadow-2xl transition-all touch-none active:scale-95 ${
                      isRecording
                        ? 'bg-red-600 ring-4 ring-red-400'
                        : uploading
                          ? 'bg-lapis-500 opacity-70'
                          : 'bg-gradient-to-br from-flame-500 to-flame-600 hover:from-flame-600 ring-4 ring-flame-400/25'
                    }`}
                  >
                    {uploading ? (
                      <Loader2 className="w-8 h-8 animate-spin" />
                    ) : isRecording ? (
                      <>
                        <Square className="w-7 h-7 fill-current mb-0.5" />
                        <span className="text-[11px] uppercase tracking-wider">Stop</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-9 h-9 mb-0.5" />
                        <span className="text-[11px] uppercase tracking-wider">Speak</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Skip / Next Button */}
                <button
                  type="button"
                  onClick={() => {
                    setOptionalSpelling('');
                    if (promptIdx < activePack.prompts.length - 1) {
                      setPromptIdx((i) => i + 1);
                    } else {
                      setPackFinished(true);
                    }
                  }}
                  aria-label="Next or skip prompt"
                  className="w-16 h-16 rounded-2xl bg-parchment-100 dark:bg-lapis-900 border-2 border-parchment-300 dark:border-lapis-700 hover:border-lapis-500 flex flex-col items-center justify-center active:scale-95 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                  <span className="text-[10px] font-bold">
                    {isRecordedCurrent ? 'Next' : 'Skip'}
                  </span>
                </button>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Project Mission & Goals Splash Modal */}
      <PreservationSplashModal
        isOpen={showGoalsSplash}
        onClose={handleDismissGoals}
        onStartRecording={() => {
          handleDismissGoals();
          if (!speaker) setShowPassport(true);
        }}
      />

      {/* Social & Direct Sharing Dialog */}
      <SocialShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title="Preserve Our Chaldean Language"
      />
    </div>
  );
}
