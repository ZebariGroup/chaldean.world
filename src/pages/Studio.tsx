import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mic,
  Square,
  Play,
  Upload,
  CheckCircle2,
  RotateCcw,
  Search,
  Sparkles,
  AlertCircle,
  Cloud,
  Download,
  Cpu,
  BookOpen,
} from 'lucide-react';
import { dictionaryById, dictionaryData } from '../data/dictionary';
import { getPriorityRecordingWordIds } from '../data/units';
import { surethTrainingPrompts } from '../data/trainingPrompts';
import {
  getRecordedWordIds,
  getRecordingsForWord,
  saveNativeRecording,
  subscribeAudioCatalog,
} from '../services/audio';
import { useAuth } from '../context/AuthContext';
import { formatSyllables } from '../utils/phonetics';

const DIALECTS = [
  'Tel Keppe',
  'Alqosh',
  'Nineveh Plains',
  'Baghdad',
  'Zakho',
  'Batnaya',
  'General Sureth',
];

type StudioTab = 'words' | 'training';

export default function Studio() {
  const [searchParams] = useSearchParams();
  const { user, profile, isConfigured, openAuthModal } = useAuth();

  const [, setAudioTick] = useState(0);
  const [tab, setTab] = useState<StudioTab>('words');
  const [search, setSearch] = useState('');
  const [onlyUnrecorded, setOnlyUnrecorded] = useState(true);
  const [selectedWordId, setSelectedWordId] = useState<string>(
    () => searchParams.get('word') || getPriorityRecordingWordIds()[0]
  );
  const [selectedPromptId, setSelectedPromptId] = useState<string>(surethTrainingPrompts[0].id);

  // Speaker metadata
  const [speakerName, setSpeakerName] = useState(profile?.displayName || '');
  const [dialect, setDialect] = useState('Tel Keppe');
  const [gender, setGender] = useState<'male' | 'female' | 'unspecified'>('unspecified');

  // Recorder state
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  useEffect(() => {
    if (profile?.displayName && !speakerName) {
      setSpeakerName(profile.displayName);
    }
  }, [profile?.displayName, speakerName]);

  useEffect(() => {
    return subscribeAudioCatalog(() => setAudioTick((t) => t + 1));
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const recordedIds = getRecordedWordIds();
  const recordedSet = new Set(recordedIds);
  const priorityIds = useMemo(() => getPriorityRecordingWordIds(), []);

  const wordQueue = useMemo(() => {
    const q = search.trim().toLowerCase();
    return priorityIds
      .map((id) => dictionaryById[id])
      .filter(Boolean)
      .filter((w) => {
        if (onlyUnrecorded && recordedSet.has(w.id) && w.id !== selectedWordId) return false;
        if (!q) return true;
        return (
          w.word.toLowerCase().includes(q) ||
          w.translation.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q)
        );
      });
  }, [priorityIds, onlyUnrecorded, search, selectedWordId, recordedSet.size]);

  const currentWord = dictionaryById[selectedWordId] || wordQueue[0] || dictionaryData[0];
  const currentPrompt =
    surethTrainingPrompts.find((p) => p.id === selectedPromptId) || surethTrainingPrompts[0];

  const activeItem =
    tab === 'words'
      ? {
          id: currentWord.id,
          badge: currentWord.category,
          title: currentWord.word,
          phonetic: formatSyllables(currentWord.phonetic),
          script: currentWord.script,
          english: currentWord.translation,
        }
      : {
          id: currentPrompt.id,
          badge: currentPrompt.focus,
          title: currentPrompt.sureth,
          phonetic: currentPrompt.phonetic,
          script: currentPrompt.script,
          english: currentPrompt.english,
        };

  const canPublishToCloud =
    isConfigured &&
    Boolean(user) &&
    (profile?.role === 'admin' || profile?.role === 'contributor');

  const clearTake = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setRecordedBlob(null);
    setStatusMsg(null);
  };

  const startRecording = async () => {
    clearTake();
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatusMsg({
        kind: 'err',
        text: 'Microphone recording is not supported in this browser.',
      });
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
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        setRecordedBlob(blob);
        setPreviewUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setStatusMsg({
        kind: 'err',
        text: 'Could not access microphone. Please grant microphone permission and try again.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleSave = async () => {
    if (!recordedBlob) return;
    setSaving(true);
    setStatusMsg(null);

    const res = await saveNativeRecording({
      wordId: activeItem.id,
      blob: recordedBlob,
      speakerName: speakerName || 'Family Speaker',
      dialect,
      gender,
      userId: canPublishToCloud ? user?.id : undefined,
    });

    setSaving(false);

    if (!res.ok) {
      setStatusMsg({ kind: 'err', text: res.error || 'Could not save recording.' });
      return;
    }

    setStatusMsg({
      kind: 'ok',
      text:
        res.mode === 'cloud'
          ? `Published "${activeItem.title}" to Chaldean World!`
          : `Saved "${activeItem.title}" on this device! Ready to hear or export for F5-TTS training.`,
    });

    clearTake();

    if (tab === 'words') {
      const idx = wordQueue.findIndex((w) => w.id === currentWord.id);
      if (wordQueue[idx + 1]) setSelectedWordId(wordQueue[idx + 1].id);
    } else {
      const idx = surethTrainingPrompts.findIndex((p) => p.id === currentPrompt.id);
      if (surethTrainingPrompts[idx + 1]) setSelectedPromptId(surethTrainingPrompts[idx + 1].id);
    }
  };

  // Exports transcripts.csv + instructions ready for voice-lab/prepare_dataset.py
  const exportTranscriptManifest = () => {
    const lines = ['filename|transcript'];
    for (const id of recordedIds) {
      const recs = getRecordingsForWord(id);
      if (recs.length === 0) continue;
      const word = dictionaryById[id];
      const prompt = surethTrainingPrompts.find((p) => p.id === id);
      const text = word?.word || prompt?.sureth;
      if (!text) continue;
      lines.push(`${id}.webm|${text}`);
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transcripts.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const dictionaryRecordedCount = dictionaryData.filter((d) => recordedSet.has(d.id)).length;
  const trainingRecordedCount = surethTrainingPrompts.filter((p) => recordedSet.has(p.id)).length;
  const recordedPct = Math.round((dictionaryRecordedCount / dictionaryData.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gold-700 dark:text-gold-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Language Preservation &amp; Voice AI Lab
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Native Voice Recording Studio
          </h1>
          <p className="text-ink-500 dark:text-parchment-300 mt-1 max-w-2xl">
            Record real Sureth with your parents and elders—both for instant human playback across Chaldean World and to train your own custom Sureth AI voice.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 px-4 py-2.5 shadow-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300">
              Native Human Audio
            </p>
            <p className="text-base font-extrabold text-lapis-700 dark:text-gold-400">
              {dictionaryRecordedCount}/{dictionaryData.length} words ({recordedPct}%) · {trainingRecordedCount}/{surethTrainingPrompts.length} AI prompts
            </p>
          </div>
          {recordedIds.length > 0 && (
            <button
              type="button"
              onClick={exportTranscriptManifest}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-xs shadow-sm"
            >
              <Download className="w-4 h-4" />
              Export transcripts.csv
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => {
              clearTake();
              setTab('words');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'words'
                ? 'bg-lapis-600 text-white shadow-sm'
                : 'text-ink-600 dark:text-parchment-200 hover:text-ink-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>App Words ({dictionaryRecordedCount}/{dictionaryData.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              clearTake();
              setTab('training');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
              tab === 'training'
                ? 'bg-lapis-600 text-white shadow-sm'
                : 'text-ink-600 dark:text-parchment-200 hover:text-ink-900 dark:hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>AI Voice Training Sentences ({trainingRecordedCount}/{surethTrainingPrompts.length})</span>
          </button>
        </div>
      </div>

      {/* Mode Banner */}
      <div
        className={`rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3 text-sm ${
          canPublishToCloud
            ? 'bg-tigris-50 dark:bg-tigris-600/15 border-tigris-500/40 text-tigris-700 dark:text-tigris-200'
            : 'bg-gold-50 dark:bg-gold-500/10 border-gold-300 dark:border-gold-500/30 text-ink-800 dark:text-parchment-100'
        }`}
      >
        <div className="flex items-start gap-2.5">
          <Cloud className="w-5 h-5 shrink-0 mt-0.5 text-gold-600 dark:text-gold-400" />
          <div>
            {canPublishToCloud ? (
              <p>
                <strong>Cloud Publish Active ({profile?.role}):</strong> Recordings upload straight to Supabase Storage for all learners worldwide.
              </p>
            ) : !isConfigured ? (
              <p>
                <strong>Local Studio Mode:</strong> Tip for AI training—record one speaker per session in a quiet room (echo cancellation is turned off automatically for cleaner voice cloning). Connect Hosted Supabase (<code className="text-xs font-mono">SUPABASE_SETUP.md</code>) to publish globally, or use <code className="text-xs font-mono">voice-lab/</code> to train F5-TTS on your 24GB GPU!
              </p>
            ) : !user ? (
              <p>
                <strong>Local Studio Mode:</strong> Sign in with an Admin or Contributor account to publish recordings for everyone, or record locally right now.
              </p>
            ) : (
              <p>
                <strong>Local Studio Mode:</strong> Promote your account role to <code>admin</code> or <code>contributor</code> in Supabase to publish globally.
              </p>
            )}
          </div>
        </div>
        {isConfigured && !user && (
          <button
            type="button"
            onClick={() => openAuthModal('Sign in to publish native Sureth recordings to Chaldean World.')}
            className="px-4 py-2 rounded-xl bg-lapis-600 text-white font-bold text-xs shrink-0"
          >
            Sign In
          </button>
        )}
      </div>

      {/* Main Split: Recorder Stage + Queue */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Recorder Stage */}
        <section className="lg:col-span-7 rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-6 sm:p-8 shadow-card space-y-6">
          <div className="text-center rounded-2xl bg-parchment-50 dark:bg-lapis-950/70 border border-parchment-200 dark:border-lapis-800 p-6">
            <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-lapis-100 dark:bg-lapis-800 text-lapis-700 dark:text-gold-300">
              {activeItem.badge}
            </span>
            <h2
              className={`font-display font-bold mt-3 text-ink-900 dark:text-white ${
                tab === 'training' ? 'text-2xl sm:text-3xl leading-snug' : 'text-4xl sm:text-5xl'
              }`}
            >
              {activeItem.title}
            </h2>
            <p className="text-base sm:text-lg font-medium text-ink-500 dark:text-parchment-300 mt-2">
              {activeItem.phonetic}
            </p>
            {activeItem.script && (
              <p className="syriac-text text-2xl sm:text-3xl text-gold-700 dark:text-gold-300 mt-2" lang="syr">
                {activeItem.script}
              </p>
            )}
            <p className="text-base sm:text-lg font-bold text-lapis-700 dark:text-lapis-200 mt-4 pt-3 border-t border-parchment-200 dark:border-lapis-800">
              &ldquo;{activeItem.english}&rdquo;
            </p>
          </div>

          {/* Speaker Details */}
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="speaker-name" className="block text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-1">
                Speaker Name
              </label>
              <input
                id="speaker-name"
                type="text"
                value={speakerName}
                onChange={(e) => setSpeakerName(e.target.value)}
                placeholder="e.g., Baba / Yima"
                className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-medium outline-none focus:border-lapis-500"
              />
            </div>

            <div>
              <label htmlFor="speaker-dialect" className="block text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-1">
                Dialect / Village
              </label>
              <select
                id="speaker-dialect"
                value={dialect}
                onChange={(e) => setDialect(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-medium outline-none focus:border-lapis-500"
              >
                {DIALECTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="speaker-voice" className="block text-xs font-bold uppercase tracking-wider text-ink-500 dark:text-parchment-300 mb-1">
                Voice
              </label>
              <select
                id="speaker-voice"
                value={gender}
                onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'unspecified')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-300 dark:border-lapis-700 text-sm font-medium outline-none focus:border-lapis-500"
              >
                <option value="unspecified">Unspecified</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          {/* Record / Preview Controls */}
          <div className="flex flex-col items-center gap-4 pt-2">
            {!isRecording ? (
              <button
                type="button"
                onClick={startRecording}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-flame-500 hover:bg-flame-600 text-white font-bold text-base shadow-lg transition-all active:scale-95"
              >
                <Mic className="w-5 h-5" />
                <span>{recordedBlob ? 'Record New Take' : tab === 'training' ? 'Tap to Record Sentence' : 'Tap to Record Word'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecording}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-base shadow-lg animate-pulse"
              >
                <Square className="w-5 h-5 fill-current" />
                <span>Recording... Tap to Stop</span>
              </button>
            )}

            {previewUrl && (
              <div className="w-full rounded-2xl bg-lapis-50 dark:bg-lapis-950 border border-lapis-200 dark:border-lapis-700 p-4 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-lapis-700 dark:text-gold-300 flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5" /> Preview Your Take
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={previewUrl}
                      download={`${activeItem.id}.webm`}
                      className="text-xs font-bold text-lapis-600 dark:text-gold-300 hover:underline inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" /> Save Clip File
                    </a>
                    <button
                      type="button"
                      onClick={clearTake}
                      className="text-xs font-semibold text-ink-500 hover:text-red-600 inline-flex items-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Discard
                    </button>
                  </div>
                </div>

                <audio src={previewUrl} controls className="w-full h-10" />

                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="w-full py-3.5 px-5 rounded-xl bg-tigris-600 hover:bg-tigris-700 disabled:opacity-50 text-white font-bold inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <Upload className="w-4 h-4" />
                  <span>
                    {saving
                      ? 'Saving...'
                      : canPublishToCloud
                        ? 'Publish & Next →'
                        : 'Save & Next →'}
                  </span>
                </button>
              </div>
            )}

            {statusMsg && (
              <div
                role="status"
                className={`w-full rounded-xl p-3.5 text-sm font-semibold flex items-start gap-2 ${
                  statusMsg.kind === 'ok'
                    ? 'bg-tigris-50 dark:bg-tigris-600/20 text-tigris-700 dark:text-tigris-200 border border-tigris-500/40'
                    : 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-200 border border-red-400/50'
                }`}
              >
                {statusMsg.kind === 'ok' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{statusMsg.text}</span>
              </div>
            )}
          </div>
        </section>

        {/* Queue Sidebar */}
        <aside className="lg:col-span-5 rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 p-5 shadow-card space-y-4">
          {tab === 'words' ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold">Lesson Priority Queue</h2>
                <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyUnrecorded}
                    onChange={(e) => setOnlyUnrecorded(e.target.checked)}
                    className="rounded accent-lapis-600"
                  />
                  Unrecorded only
                </label>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-ink-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Jump to a word..."
                  aria-label="Search recording queue"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-parchment-50 dark:bg-lapis-950 border border-parchment-200 dark:border-lapis-800 text-sm outline-none focus:border-lapis-500"
                />
              </div>

              <div className="max-h-[460px] overflow-y-auto space-y-1.5 pr-1">
                {wordQueue.slice(0, 80).map((word) => {
                  const active = word.id === currentWord.id;
                  const hasRec = recordedSet.has(word.id);
                  return (
                    <button
                      key={word.id}
                      type="button"
                      onClick={() => {
                        clearTake();
                        setSelectedWordId(word.id);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                        active
                          ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800'
                          : 'border-transparent hover:bg-parchment-50 dark:hover:bg-lapis-950'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm truncate">{word.word}</p>
                        <p className="text-xs text-ink-500 dark:text-parchment-300 truncate">
                          {word.translation}
                        </p>
                      </div>
                      {hasRec ? (
                        <CheckCircle2 className="w-4 h-4 text-tigris-600 dark:text-tigris-400 shrink-0" />
                      ) : (
                        <Mic className="w-4 h-4 text-ink-500/50 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-lg font-bold">Phonetically Balanced Prompts</h2>
                <p className="text-xs text-ink-500 dark:text-parchment-300 mt-0.5">
                  Have one parent read these naturally to teach F5-TTS real Sureth cadence &amp; consonants.
                </p>
              </div>
              <div className="max-h-[480px] overflow-y-auto space-y-1.5 pr-1">
                {surethTrainingPrompts.map((prompt, idx) => {
                  const active = prompt.id === currentPrompt.id;
                  const hasRec = recordedSet.has(prompt.id);
                  return (
                    <button
                      key={prompt.id}
                      type="button"
                      onClick={() => {
                        clearTake();
                        setSelectedPromptId(prompt.id);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                        active
                          ? 'border-lapis-600 dark:border-gold-400 bg-lapis-50 dark:bg-lapis-800'
                          : 'border-transparent hover:bg-parchment-50 dark:hover:bg-lapis-950'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-sm truncate">
                          {idx + 1}. {prompt.sureth}
                        </p>
                        <p className="text-xs text-ink-500 dark:text-parchment-300 truncate">
                          {prompt.english}
                        </p>
                      </div>
                      {hasRec ? (
                        <CheckCircle2 className="w-4 h-4 text-tigris-600 dark:text-tigris-400 shrink-0" />
                      ) : (
                        <Mic className="w-4 h-4 text-ink-500/50 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
