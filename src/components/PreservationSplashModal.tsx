import { useEffect } from 'react';
import { X, Sparkles, MapPin, Mic, Cpu, MessageSquareQuote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PreservationSplashModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartRecording: () => void;
}

export default function PreservationSplashModal({
  isOpen,
  onClose,
  onStartRecording,
}: PreservationSplashModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/70 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="splash-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92dvh] rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-2xl overflow-y-auto flex flex-col select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Header */}
        <div className="relative bg-gradient-to-br from-lapis-700 via-lapis-600 to-lapis-800 text-white p-6 sm:p-7 heritage-pattern shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project mission dialog"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 p-2 flex items-center justify-center shrink-0">
              <img src="/assyrian-star.svg" alt="" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold-300 block">
                Chaldean World Preservation
              </span>
              <h2 id="splash-modal-title" className="font-display text-2xl font-bold leading-tight">
                Our Language. Our Voices.
              </h2>
            </div>
          </div>

          <p className="text-sm text-lapis-100/95 leading-relaxed">
            Spoken Chaldean (Sureth) has survived for millennia across the Nineveh Plains. With our diaspora spread across the globe, our living village accents risk fading away unless we record and preserve them now.
          </p>
        </div>

        {/* Core Pillars / Goals */}
        <div className="p-6 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-lapis-600 dark:text-gold-400">
            Why Your Voice Matters
          </div>

          <div className="space-y-3">
            {[
              {
                icon: MapPin,
                title: 'Every Village Dialect Belongs',
                desc: 'Tel Keppe, Alqosh, Batnaya, Tisqopa, Karamlesh, Qaraqosh, Baghdad, Zakho—there is no single "correct" dialect. We want to record how YOUR family actually speaks at home.',
                color: 'bg-gold-50 text-gold-700 dark:bg-gold-500/20 dark:text-gold-300',
              },
              {
                icon: Mic,
                title: 'Takes Just 2 Minutes on Your Phone',
                desc: 'No tests, no homework, and no typing required. Just look at simple English ideas and speak naturally into the mic for 10 quick phrases.',
                color: 'bg-tigris-50 text-tigris-700 dark:bg-tigris-600/20 dark:text-tigris-300',
              },
              {
                icon: Cpu,
                title: "Training the First Sureth Voice AI",
                desc: 'Your recordings help train the world’s first open-source Chaldean AI voice model—so future generations and language learners can hear real, native pronunciations forever.',
                color: 'bg-lapis-50 text-lapis-700 dark:bg-lapis-800 dark:text-lapis-200',
              },
              {
                icon: MessageSquareQuote,
                title: 'Preserving Old Sayings & Lore (Mathle)',
                desc: 'Our elders know sayings, proverbs, and memories that don’t translate directly to English. We are giving them a dedicated space to record those gems.',
                color: 'bg-flame-50 text-flame-600 dark:bg-flame-500/20 dark:text-flame-400',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${pillar.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-ink-900 dark:text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-ink-500 dark:text-parchment-300 mt-0.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Area */}
          <div className="pt-4 border-t border-parchment-200 dark:border-lapis-800 space-y-2.5">
            <button
              type="button"
              onClick={onStartRecording}
              className="w-full py-4 px-6 rounded-2xl bg-lapis-600 hover:bg-lapis-700 text-white font-bold text-base shadow-md inline-flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <span>Join the Preservation Project</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-ink-500 dark:text-parchment-300">
                100% free &amp; community-owned
              </span>
              <Link
                to="/learn"
                onClick={onClose}
                className="font-bold text-lapis-600 dark:text-gold-400 hover:underline inline-flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Browse Learner App
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
