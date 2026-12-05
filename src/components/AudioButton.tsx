import { useEffect, useState } from 'react';
import { Volume2, Snail, Mic, Sparkles } from 'lucide-react';
import {
  getAudioSourceKind,
  getRecordingsForWord,
  playPronunciation,
  subscribeAudioCatalog,
} from '../services/audio';
import { useTheme } from '../context/ThemeContext';

interface AudioButtonProps {
  wordId?: string;
  wordText: string;
  phonetic?: string;
  showSlow?: boolean;
  compact?: boolean;
  className?: string;
}

export default function AudioButton({
  wordId,
  wordText,
  showSlow = false,
  compact = false,
  className = '',
}: AudioButtonProps) {
  const { audioEnabled, fallbackTts } = useTheme();
  const [, setTick] = useState(0);
  const [playingMode, setPlayingMode] = useState<'normal' | 'slow' | null>(null);

  useEffect(() => {
    return subscribeAudioCatalog(() => setTick((t) => t + 1));
  }, []);

  if (!audioEnabled) return null;

  const sourceKind = getAudioSourceKind(wordId);
  const recordings = getRecordingsForWord(wordId);
  const primaryClip = recordings[0];
  const hasRealFile = sourceKind === 'native' || sourceKind === 'ai';

  const handlePlay = (slow: boolean) => {
    const mode = playPronunciation({
      wordId,
      fallbackText: wordText,
      slow,
      allowFallbackTts: fallbackTts,
      onStart: () => setPlayingMode(slow ? 'slow' : 'normal'),
      onEnd: () => setPlayingMode(null),
      onError: () => setPlayingMode(null),
    });

    if (mode === 'none') {
      setPlayingMode(null);
    }
  };

  if (!hasRealFile && !fallbackTts) {
    if (compact) {
      return (
        <span
          className={`inline-flex items-center gap-1 rounded-full border border-parchment-200 dark:border-lapis-800 bg-parchment-100/70 dark:bg-lapis-900/70 px-2.5 py-1 text-xs font-medium text-ink-500 dark:text-parchment-300 ${className}`}
          title="Audio pronunciation coming soon — read the syllable guide"
        >
          <Mic className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          <span>Audio soon</span>
        </span>
      );
    }

    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-full border border-parchment-200 dark:border-lapis-800 bg-parchment-100/70 dark:bg-lapis-900/60 px-3 py-1.5 text-xs font-medium text-ink-600 dark:text-parchment-300 ${className}`}
        title="Record authentic Sureth pronunciation in Voice Studio"
      >
        <Mic className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" aria-hidden="true" />
        <span>Audio pending</span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 flex-wrap ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePlay(false);
        }}
        aria-label={`Listen to ${wordText}${
          sourceKind === 'native'
            ? ` (native ${primaryClip.dialect} speaker)`
            : sourceKind === 'ai'
              ? ' (AI-generated pronunciation)'
              : ''
        }`}
        title={
          sourceKind === 'native'
            ? `Native speaker: ${primaryClip.speakerName} (${primaryClip.dialect})`
            : sourceKind === 'ai'
              ? 'AI-generated Sureth pronunciation (record a native version in Voice Studio to upgrade!)'
              : 'Experimental browser speech preview'
        }
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold transition-all active:scale-95 ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-sm'
        } ${
          playingMode === 'normal'
            ? 'bg-lapis-600 text-white shadow-md ring-2 ring-gold-400/60'
            : sourceKind === 'native'
              ? 'bg-tigris-50 text-tigris-700 hover:bg-tigris-100 border border-tigris-500/40 dark:bg-tigris-600/20 dark:text-tigris-300 dark:border-tigris-500/40'
              : 'bg-lapis-50 text-lapis-700 hover:bg-lapis-100 border border-lapis-200 dark:bg-lapis-800 dark:text-lapis-200 dark:border-lapis-700 dark:hover:bg-lapis-700'
        }`}
      >
        <Volume2
          className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${
            playingMode === 'normal' ? 'animate-pulse' : ''
          }`}
          aria-hidden="true"
        />
        <span>Listen</span>
        {sourceKind === 'ai' && (
          <span
            className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/75 dark:bg-lapis-950/60 text-lapis-700 dark:text-gold-300"
            title="AI-generated voice"
          >
            <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
            AI
          </span>
        )}
      </button>

      {showSlow && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePlay(true);
          }}
          aria-label={`Listen slowly to ${wordText}`}
          title="Play at 0.75x slower speed"
          className={`inline-flex items-center gap-1 rounded-full font-semibold transition-all active:scale-95 ${
            compact ? 'px-2 py-1.5 text-xs' : 'px-3 py-2 text-sm'
          } ${
            playingMode === 'slow'
              ? 'bg-gold-500 text-ink-900 shadow-md'
              : 'bg-parchment-100 text-ink-700 hover:bg-parchment-200 border border-parchment-200 dark:bg-lapis-900 dark:text-parchment-200 dark:border-lapis-800 dark:hover:bg-lapis-800'
          }`}
        >
          <Snail className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Slow</span>
        </button>
      )}
    </div>
  );
}
